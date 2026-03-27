import { NextRequest, NextResponse } from "next/server";
import { rfqSchema } from "@/lib/validations/rfq";
import { createClient } from "@supabase/supabase-js";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function generateSubmissionId(): string {
  return `RFQ-${Date.now()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
}

// ─── Formspree ────────────────────────────────────────────────────────────────

async function submitToFormspree(data: Record<string, unknown>): Promise<void> {
  const endpoint = process.env.FORMSPREE_ENDPOINT;
  if (!endpoint) {
    console.warn("[RFQ] FORMSPREE_ENDPOINT not set — skipping Formspree submission");
    return;
  }
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Formspree error ${res.status}: ${body}`);
  }
}

// ─── HubSpot ──────────────────────────────────────────────────────────────────

async function submitToHubSpot(
  data: Record<string, unknown>,
  submissionId: string
): Promise<void> {
  const apiKey = process.env.HUBSPOT_API_KEY;
  if (!apiKey) {
    console.warn("[RFQ] HUBSPOT_API_KEY not set — skipping HubSpot submission");
    return;
  }

  const baseUrl = "https://api.hubapi.com";
  const headers = {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
  };

  // 1. Upsert contact
  const contactPayload = {
    properties: {
      email: data.email,
      firstname: (data.fullName as string).split(" ")[0] ?? "",
      lastname: (data.fullName as string).split(" ").slice(1).join(" ") ?? "",
      company: data.company,
      phone: data.whatsapp ?? "",
      country: data.country,
      jobtitle: data.role,
    },
  };

  let contactId: string | undefined;
  try {
    const contactRes = await fetch(`${baseUrl}/crm/v3/objects/contacts`, {
      method: "POST",
      headers,
      body: JSON.stringify(contactPayload),
    });
    if (contactRes.ok) {
      const contactData = await contactRes.json();
      contactId = contactData.id;
    } else if (contactRes.status === 409) {
      // Contact already exists — search for it
      const searchRes = await fetch(`${baseUrl}/crm/v3/objects/contacts/search`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          filterGroups: [
            { filters: [{ propertyName: "email", operator: "EQ", value: data.email }] },
          ],
        }),
      });
      if (searchRes.ok) {
        const searchData = await searchRes.json();
        contactId = searchData.results?.[0]?.id;
      }
    }
  } catch (err) {
    console.warn("[RFQ] HubSpot contact creation failed:", err);
  }

  // 2. Create deal
  const dealName = `[${submissionId}] ${data.company} — ${(data.categories as string[]).join(", ")}`;
  const dealPayload = {
    properties: {
      dealname: dealName,
      pipeline: "default",
      dealstage: "appointmentscheduled",
      amount: "",
      closedate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      description: [
        `Submission ID: ${submissionId}`,
        `Categories: ${(data.categories as string[]).join(", ")}`,
        `Quantity: ${data.quantity} ${data.quantityUnit}`,
        `Destination: ${data.destinationPort}`,
        `Incoterm: ${data.incoterm}`,
        `Payment: ${data.paymentPreference}`,
        `Timeline: ${data.projectTimeline}`,
        `Certifications: ${(data.certifications as string[]).join(", ") || "None specified"}`,
        `Notes: ${data.notes || "None"}`,
      ].join("\n"),
    },
    associations: contactId
      ? [
          {
            to: { id: contactId },
            types: [{ associationCategory: "HUBSPOT_DEFINED", associationTypeId: 3 }],
          },
        ]
      : [],
  };

  try {
    await fetch(`${baseUrl}/crm/v3/objects/deals`, {
      method: "POST",
      headers,
      body: JSON.stringify(dealPayload),
    });
  } catch (err) {
    console.warn("[RFQ] HubSpot deal creation failed:", err);
  }
}

// ─── Supabase ─────────────────────────────────────────────────────────────────

async function insertToSupabase(
  data: Record<string, unknown>,
  submissionId: string
): Promise<void> {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    console.warn("[RFQ] Supabase env vars not set — skipping Supabase insertion");
    return;
  }

  const supabase = createClient(supabaseUrl, supabaseKey);

  const { error } = await supabase.from("rfq_submissions").insert({
    submission_id: submissionId,
    full_name: data.fullName,
    company: data.company,
    email: data.email,
    whatsapp: data.whatsapp ?? null,
    country: data.country,
    role: data.role,
    categories: data.categories,
    quantity: data.quantity,
    quantity_unit: data.quantityUnit,
    destination_port: data.destinationPort,
    certifications: data.certifications ?? [],
    incoterm: data.incoterm,
    payment_preference: data.paymentPreference,
    project_timeline: data.projectTimeline,
    notes: data.notes ?? null,
    boq_file_name: data.boqFileName ?? null,
    created_at: new Date().toISOString(),
  });

  if (error) {
    // Log but don't fail the request — Formspree is the fallback
    console.error("[RFQ] Supabase insert error:", error.message);
  }
}

// ─── Route handler ────────────────────────────────────────────────────────────

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Server-side Zod validation
    const parsed = rfqSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, errors: parsed.error.flatten().fieldErrors },
        { status: 422 }
      );
    }

    const data = parsed.data as Record<string, unknown>;
    const submissionId = generateSubmissionId();

    // Run all three integrations concurrently — Formspree failure is fatal,
    // HubSpot and Supabase failures are logged but non-blocking.
    const formspreePayload = { ...data, submissionId, _subject: `RFQ from ${data.company}` };

    const [formspreeResult] = await Promise.allSettled([
      submitToFormspree(formspreePayload),
      submitToHubSpot(data, submissionId),
      insertToSupabase(data, submissionId),
    ]);

    // If Formspree fails and it's configured, treat as error
    if (
      formspreeResult.status === "rejected" &&
      process.env.FORMSPREE_ENDPOINT
    ) {
      console.error("[RFQ] Formspree failed:", formspreeResult.reason);
      return NextResponse.json(
        { success: false, error: "Submission failed. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true, submissionId });
  } catch (err) {
    console.error("[RFQ] Unexpected error:", err);
    return NextResponse.json(
      { success: false, error: "An unexpected error occurred." },
      { status: 500 }
    );
  }
}
