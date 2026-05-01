"use client";

import { useState, useRef, useEffect, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { trackRFQStart, trackRFQStep, trackRFQSubmit } from "@/lib/analytics";
import { CATEGORIES } from "@/types/index";
import {
  step1Schema,
  step2Schema,
  step3Schema,
  ROLES,
  INCOTERMS,
  PAYMENT_OPTIONS,
  QUANTITY_UNITS,
  TIMELINE_OPTIONS,
  CERTIFICATION_OPTIONS,
  COUNTRIES,
  type Step1Data,
  type Step2Data,
  type Step3Data,
} from "@/lib/validations/rfq";

// ─── Types ────────────────────────────────────────────────────────────────────

type AllFormData = Step1Data & Step2Data & Step3Data;
type FieldErrors = Partial<Record<keyof AllFormData, string>>;

const EMPTY_FORM: AllFormData = {
  fullName: "",
  company: "",
  email: "",
  whatsapp: "",
  country: "",
  role: "Developer",
  categories: [],
  quantity: "",
  quantityUnit: "tonnes",
  destinationPort: "",
  certifications: [],
  incoterm: "FOB",
  paymentPreference: "LC at sight",
  projectTimeline: "8-16wk",
  notes: "",
  boqFileName: "",
};

// ─── Shared input classes ─────────────────────────────────────────────────────

const inputCls =
  "w-full rounded border border-graphite/20 bg-white px-4 py-3 font-body text-sm text-graphite placeholder:text-steel/50 transition-colors focus:border-copper focus:outline-none focus:ring-2 focus:ring-copper/20";
const labelCls = "mb-1.5 block font-body text-xs font-semibold uppercase tracking-widest text-graphite/60";
const errorCls = "mt-1.5 font-body text-xs text-red-600";

// ─── Step 1 ───────────────────────────────────────────────────────────────────

function Step1({ data, errors, onChange }: {
  data: Step1Data;
  errors: FieldErrors;
  onChange: (field: keyof Step1Data, value: string) => void;
}) {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className={labelCls}>
            Full name <span className="text-copper">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder="Dr. James Mwangi"
            value={data.fullName}
            onChange={(e) => onChange("fullName", e.target.value)}
            className={inputCls}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
          />
          {errors.fullName && (
            <p id="fullName-error" className={errorCls} role="alert">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="company" className={labelCls}>
            Company <span className="text-copper">*</span>
          </label>
          <input
            id="company"
            type="text"
            autoComplete="organization"
            placeholder="Mwangi Developers Ltd"
            value={data.company}
            onChange={(e) => onChange("company", e.target.value)}
            className={inputCls}
            aria-describedby={errors.company ? "company-error" : undefined}
          />
          {errors.company && (
            <p id="company-error" className={errorCls} role="alert">{errors.company}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="email" className={labelCls}>
          Email address <span className="text-copper">*</span>
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="james@mwangidevelopers.co.ke"
          value={data.email}
          onChange={(e) => onChange("email", e.target.value)}
          className={inputCls}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {errors.email && (
          <p id="email-error" className={errorCls} role="alert">{errors.email}</p>
        )}
      </div>

      <div>
        <label htmlFor="whatsapp" className={labelCls}>
          WhatsApp number{" "}
          <span className="font-normal normal-case tracking-normal text-steel/50">(optional)</span>
        </label>
        <input
          id="whatsapp"
          type="tel"
          autoComplete="tel"
          placeholder="+254 700 000 000"
          value={data.whatsapp ?? ""}
          onChange={(e) => onChange("whatsapp", e.target.value)}
          className={inputCls}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="country" className={labelCls}>
            Country <span className="text-copper">*</span>
          </label>
          <select
            id="country"
            value={data.country}
            onChange={(e) => onChange("country", e.target.value)}
            className={inputCls}
            aria-describedby={errors.country ? "country-error" : undefined}
          >
            <option value="" disabled>Select country…</option>
            {COUNTRIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          {errors.country && (
            <p id="country-error" className={errorCls} role="alert">{errors.country}</p>
          )}
        </div>

        <div>
          <label htmlFor="role" className={labelCls}>
            Your role <span className="text-copper">*</span>
          </label>
          <select
            id="role"
            value={data.role}
            onChange={(e) => onChange("role", e.target.value as Step1Data["role"])}
            className={inputCls}
          >
            {ROLES.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

// ─── Step 2 ───────────────────────────────────────────────────────────────────

function Step2({ data, errors, onChange, onMultiToggle }: {
  data: Step2Data;
  errors: FieldErrors;
  onChange: (field: keyof Step2Data, value: string) => void;
  onMultiToggle: (field: "categories" | "certifications", value: string) => void;
}) {
  return (
    <div className="flex flex-col gap-8">
      {/* Categories */}
      <fieldset>
        <legend className={labelCls}>
          Product categories <span className="text-copper">*</span>
        </legend>
        <p className="mb-3 font-body text-xs text-steel/60">Select all that apply to your project.</p>
        {errors.categories && (
          <p className={`mb-3 ${errorCls}`} role="alert">{errors.categories}</p>
        )}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {CATEGORIES.map((cat) => {
            const checked = data.categories.includes(cat.slug);
            return (
              <label
                key={cat.slug}
                className={`flex cursor-pointer items-start gap-3 rounded border p-3 transition-colors ${
                  checked
                    ? "border-copper bg-copper/5"
                    : "border-graphite/10 hover:border-copper/40"
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onMultiToggle("categories", cat.slug)}
                  className="mt-0.5 h-4 w-4 flex-shrink-0 accent-copper"
                />
                <div>
                  <span className="font-body text-sm font-medium text-graphite">{cat.name}</span>
                  <span className="block font-body text-xs text-steel/60">{cat.tagline}</span>
                </div>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Quantity */}
      <div>
        <label htmlFor="quantity-amount" className={labelCls}>
          Quantity <span className="text-copper">*</span>
        </label>
        <div className="flex gap-2">
          <input
            id="quantity-amount"
            type="text"
            placeholder="e.g. 500"
            value={data.quantity}
            onChange={(e) => onChange("quantity", e.target.value)}
            className={`${inputCls} flex-1`}
            aria-describedby={errors.quantity ? "quantity-error" : undefined}
          />
          <select
            value={data.quantityUnit}
            onChange={(e) => onChange("quantityUnit", e.target.value as Step2Data["quantityUnit"])}
            className={`${inputCls} w-36`}
            aria-label="Quantity unit"
          >
            {QUANTITY_UNITS.map((u) => (
              <option key={u} value={u}>{u}</option>
            ))}
          </select>
        </div>
        {errors.quantity && (
          <p id="quantity-error" className={errorCls} role="alert">{errors.quantity}</p>
        )}
      </div>

      {/* Destination port */}
      <div>
        <label htmlFor="destinationPort" className={labelCls}>
          Destination port <span className="text-copper">*</span>
        </label>
        <input
          id="destinationPort"
          type="text"
          placeholder="e.g. Mombasa, Jebel Ali, Port Louis"
          value={data.destinationPort}
          onChange={(e) => onChange("destinationPort", e.target.value)}
          className={inputCls}
          aria-describedby={errors.destinationPort ? "port-error" : undefined}
        />
        {errors.destinationPort && (
          <p id="port-error" className={errorCls} role="alert">{errors.destinationPort}</p>
        )}
      </div>

      {/* Certifications */}
      <fieldset>
        <legend className={labelCls}>
          Required certifications{" "}
          <span className="font-normal normal-case tracking-normal text-steel/50">(optional)</span>
        </legend>
        <div className="flex flex-wrap gap-2 mt-2">
          {CERTIFICATION_OPTIONS.map((cert) => {
            const checked = (data.certifications ?? []).includes(cert.code);
            return (
              <label
                key={cert.code}
                className={`flex cursor-pointer items-center gap-2 rounded border px-3 py-2 transition-colors ${
                  checked
                    ? "border-copper bg-copper/5 text-graphite"
                    : "border-graphite/10 text-steel hover:border-copper/40"
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onMultiToggle("certifications", cert.code)}
                  className="h-3.5 w-3.5 accent-copper"
                />
                <span className="font-body text-sm">{cert.label}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Incoterm + Payment */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="incoterm" className={labelCls}>
            Preferred Incoterm <span className="text-copper">*</span>
          </label>
          <select
            id="incoterm"
            value={data.incoterm}
            onChange={(e) => onChange("incoterm", e.target.value as Step2Data["incoterm"])}
            className={inputCls}
          >
            {INCOTERMS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          <p className="mt-1.5 font-body text-[11px] text-steel/50">ICC Incoterms 2020</p>
        </div>

        <div>
          <label htmlFor="paymentPreference" className={labelCls}>
            Payment preference <span className="text-copper">*</span>
          </label>
          <select
            id="paymentPreference"
            value={data.paymentPreference}
            onChange={(e) => onChange("paymentPreference", e.target.value as Step2Data["paymentPreference"])}
            className={inputCls}
          >
            {PAYMENT_OPTIONS.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

// ─── Step 3 ───────────────────────────────────────────────────────────────────

function Step3({ data, errors, onChange, onFile }: {
  data: Step3Data;
  errors: FieldErrors;
  onChange: (field: keyof Step3Data, value: string) => void;
  onFile: (name: string) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);

  function handleFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      alert("File must be under 10 MB.");
      e.target.value = "";
      return;
    }
    onFile(file.name);
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Timeline */}
      <fieldset>
        <legend className={labelCls}>
          Project timeline <span className="text-copper">*</span>
        </legend>
        <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {TIMELINE_OPTIONS.map((option) => {
            const selected = data.projectTimeline === option.value;
            return (
              <label
                key={option.value}
                className={`flex cursor-pointer items-center gap-3 rounded border p-3 transition-colors ${
                  selected
                    ? "border-copper bg-copper/5"
                    : "border-graphite/10 hover:border-copper/40"
                }`}
              >
                <input
                  type="radio"
                  name="projectTimeline"
                  value={option.value}
                  checked={selected}
                  onChange={() => onChange("projectTimeline", option.value)}
                  className="h-4 w-4 accent-copper"
                />
                <span className="font-body text-sm text-graphite">{option.label}</span>
              </label>
            );
          })}
        </div>
        {errors.projectTimeline && (
          <p className={errorCls} role="alert">{errors.projectTimeline}</p>
        )}
      </fieldset>

      {/* Notes */}
      <div>
        <label htmlFor="notes" className={labelCls}>
          Additional notes{" "}
          <span className="font-normal normal-case tracking-normal text-steel/50">(optional)</span>
        </label>
        <textarea
          id="notes"
          rows={5}
          placeholder="Describe your project, special requirements, preferred brands, certifications, or any other details that will help us prepare an accurate quotation."
          value={data.notes ?? ""}
          onChange={(e) => onChange("notes", e.target.value)}
          className={`${inputCls} resize-none`}
          maxLength={2000}
        />
        <p className="mt-1 font-body text-[11px] text-steel/40 text-right">
          {(data.notes ?? "").length}/2000
        </p>
      </div>

      {/* File upload */}
      <div>
        <label className={labelCls}>
          BOQ / Specification file{" "}
          <span className="font-normal normal-case tracking-normal text-steel/50">(optional)</span>
        </label>
        <div
          onClick={() => fileRef.current?.click()}
          onKeyDown={(e) => e.key === "Enter" && fileRef.current?.click()}
          tabIndex={0}
          role="button"
          aria-label="Upload BOQ or specification file"
          className="mt-1 flex cursor-pointer flex-col items-center justify-center rounded border-2 border-dashed border-graphite/20 px-6 py-8 text-center transition-colors hover:border-copper/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
        >
          <svg className="mx-auto mb-3 h-8 w-8 text-graphite/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
          </svg>
          {data.boqFileName ? (
            <p className="font-body text-sm font-medium text-graphite">{data.boqFileName}</p>
          ) : (
            <>
              <p className="font-body text-sm text-steel/70">
                Click to upload BOQ or specification file
              </p>
              <p className="mt-1 font-body text-xs text-steel/40">
                PDF, XLSX, DOCX — max 10 MB
              </p>
            </>
          )}
        </div>
        <input
          ref={fileRef}
          type="file"
          accept=".pdf,.xlsx,.docx,application/pdf,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          onChange={handleFile}
          className="sr-only"
          tabIndex={-1}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

// ─── Progress bar ─────────────────────────────────────────────────────────────

const STEPS = [
  { number: 1, label: "Your details" },
  { number: 2, label: "Requirements" },
  { number: 3, label: "Project info" },
];

function ProgressBar({ currentStep }: { currentStep: number }) {
  const pct = ((currentStep - 1) / 2) * 100;
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-3">
        {STEPS.map((s) => (
          <div key={s.number} className="flex flex-col items-center gap-1">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full border-2 font-body text-xs font-bold transition-colors ${
                s.number < currentStep
                  ? "border-copper bg-copper text-graphite"
                  : s.number === currentStep
                  ? "border-copper bg-white text-copper"
                  : "border-graphite/20 bg-white text-graphite/30"
              }`}
              aria-current={s.number === currentStep ? "step" : undefined}
            >
              {s.number < currentStep ? (
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              ) : (
                s.number
              )}
            </div>
            <span className={`hidden font-body text-[10px] uppercase tracking-wider sm:block ${
              s.number === currentStep ? "text-graphite font-semibold" : "text-steel/40"
            }`}>
              {s.label}
            </span>
          </div>
        ))}
      </div>
      {/* Copper progress bar */}
      <div className="h-1 w-full overflow-hidden rounded-full bg-graphite/10">
        <div
          className="h-full rounded-full bg-copper transition-all duration-500"
          style={{ width: `${pct === 0 ? 16 : pct === 50 ? 58 : 100}%` }}
          role="progressbar"
          aria-valuenow={currentStep}
          aria-valuemin={1}
          aria-valuemax={3}
          aria-label={`Step ${currentStep} of 3`}
        />
      </div>
    </div>
  );
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────

function Sidebar({ currentStep, selectedCategories }: {
  currentStep: number;
  selectedCategories: string[];
}) {
  const selectedNames = CATEGORIES.filter((c) =>
    selectedCategories.includes(c.slug)
  ).map((c) => c.name);

  return (
    <aside className="flex flex-col gap-8 rounded-xl bg-graphite p-8 lg:sticky lg:top-24 lg:h-fit">
      {/* Logo / brand */}
      <div>
        <div className="mb-1 flex items-center gap-2">
          <span className="h-4 w-[3px] rounded-full bg-copper" aria-hidden="true" />
          <span className="font-display text-lg font-semibold text-white">Avelion</span>
        </div>
        <p className="font-body text-xs text-white/60">
          Principal Trading Company · Mauritius
        </p>
      </div>

      {/* Step list */}
      <div>
        <p className="mb-3 font-body text-[10px] font-semibold uppercase tracking-widest text-copper/60">
          Form progress
        </p>
        <ul className="flex flex-col gap-2" role="list">
          {STEPS.map((s) => (
            <li
              key={s.number}
              className={`flex items-center gap-3 font-body text-sm ${
                s.number < currentStep
                  ? "text-white/50 line-through decoration-copper/40"
                  : s.number === currentStep
                  ? "font-semibold text-white"
                  : "text-white/50"
              }`}
            >
              <span className={`flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                s.number < currentStep
                  ? "bg-copper text-graphite"
                  : s.number === currentStep
                  ? "border border-copper text-copper"
                  : "border border-white/20 text-white/50"
              }`}>
                {s.number < currentStep ? "✓" : s.number}
              </span>
              {s.label}
            </li>
          ))}
        </ul>
      </div>

      {/* Selected categories */}
      {selectedNames.length > 0 && (
        <div>
          <p className="mb-3 font-body text-[10px] font-semibold uppercase tracking-widest text-copper/60">
            Selected categories
          </p>
          <ul className="flex flex-wrap gap-1.5" role="list">
            {selectedNames.map((name) => (
              <li
                key={name}
                className="rounded border border-copper/20 px-2 py-0.5 font-body text-xs text-white/70"
              >
                {name}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Trust signals */}
      <div className="border-t border-white/10 pt-6">
        <ul className="flex flex-col gap-3" role="list">
          {[
            "Response within 24 hours",
            "Indicative quote in 5 business days",
            "One invoice, one relationship",
            "SGS · Bureau Veritas inspected",
          ].map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-0.5 flex-shrink-0 text-copper text-xs" aria-hidden="true">✓</span>
              <span className="font-body text-xs text-white/50">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="font-body text-xs text-white/60">
        All prices in USD · ICC Incoterms 2020
      </p>
    </aside>
  );
}

// ─── Main form component ──────────────────────────────────────────────────────

export default function RFQForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [data, setData] = useState<AllFormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Fire trackRFQStart once on mount — source derived from document.referrer
  useEffect(() => {
    const referrer = document.referrer;
    let source = "direct";
    if (referrer) {
      try {
        const url = new URL(referrer);
        // Internal referrer: use pathname as source (e.g. "/products/tiles-surfaces")
        if (url.hostname === window.location.hostname) {
          source = url.pathname;
        } else {
          source = url.hostname;
        }
      } catch {
        source = "direct";
      }
    }
    trackRFQStart(source);
  }, []);

  function updateField<K extends keyof AllFormData>(field: K, value: AllFormData[K]) {
    setData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => { const next = { ...prev }; delete next[field]; return next; });
    }
  }

  function toggleMulti(field: "categories" | "certifications", value: string) {
    setData((prev) => {
      const current = (prev[field] as string[]) ?? [];
      const next = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      return { ...prev, [field]: next };
    });
    if (errors[field]) {
      setErrors((prev) => { const next = { ...prev }; delete next[field]; return next; });
    }
  }

  function validateStep(stepNum: number): boolean {
    const result =
      stepNum === 1 ? step1Schema.safeParse(data)
      : stepNum === 2 ? step2Schema.safeParse(data)
      : step3Schema.safeParse(data);

    if (!result.success) {
      const flat = result.error.flatten().fieldErrors;
      const mapped: FieldErrors = {};
      for (const [k, v] of Object.entries(flat)) {
        if (Array.isArray(v) && v.length > 0) {
          mapped[k as keyof AllFormData] = v[0];
        }
      }
      setErrors(mapped);
      // Scroll to first error
      setTimeout(() => {
        const el = document.querySelector("[role='alert']");
        el?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 50);
      return false;
    }
    setErrors({});
    return true;
  }

  function handleNext() {
    if (validateStep(step)) {
      const nextStep = (step + 1) as 1 | 2 | 3;
      trackRFQStep(nextStep);
      setStep(nextStep);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function handleBack() {
    setStep((s) => s - 1);
    setErrors({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSubmit() {
    if (!validateStep(3)) return;
    setSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch("/api/rfq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        setSubmitError(json.error ?? "Submission failed. Please try again.");
        return;
      }

      // Fire conversion event before navigating
      trackRFQSubmit(
        data.categories,
        data.destinationPort || "unspecified"
      );

      router.push(`/thank-you?id=${json.submissionId}`);
    } catch {
      setSubmitError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-10">
      {/* Sidebar */}
      <div className="lg:col-span-1">
        <Sidebar currentStep={step} selectedCategories={data.categories} />
      </div>

      {/* Form area */}
      <div className="lg:col-span-2">
        <div className="rounded-xl border border-graphite/10 border-t-4 border-t-copper bg-white p-8 shadow-xl sm:p-10 lg:p-12">
          <ProgressBar currentStep={step} />

          {/* Step heading */}
          <div className="mb-8">
            <h2 className="font-display text-2xl font-bold text-graphite lg:text-3xl">
              {step === 1 && "Tell us about yourself"}
              {step === 2 && "What do you need?"}
              {step === 3 && "Project details"}
            </h2>
            <p className="mt-2 font-body text-sm text-steel">
              {step === 1 && "We'll use this to prepare a tailored quotation."}
              {step === 2 && "Select categories and specify your requirements."}
              {step === 3 && "Timeline and any additional context for your order."}
            </p>
          </div>

          {/* Step content */}
          {step === 1 && (
            <Step1
              data={data}
              errors={errors}
              onChange={(f, v) => updateField(f, v as AllFormData[typeof f])}
            />
          )}
          {step === 2 && (
            <Step2
              data={data}
              errors={errors}
              onChange={(f, v) => updateField(f, v as AllFormData[typeof f])}
              onMultiToggle={toggleMulti}
            />
          )}
          {step === 3 && (
            <Step3
              data={data}
              errors={errors}
              onChange={(f, v) => updateField(f, v as AllFormData[typeof f])}
              onFile={(name) => updateField("boqFileName", name)}
            />
          )}

          {/* Submit error */}
          {submitError && (
            <div
              className="mt-6 rounded border border-red-200 bg-red-50 px-4 py-3 font-body text-sm text-red-700"
              role="alert"
              aria-live="polite"
            >
              {submitError}
            </div>
          )}

          {/* Navigation buttons */}
          <div className="mt-10 flex items-center justify-between gap-4 border-t border-graphite/10 pt-6">
            {step > 1 ? (
              <button
                type="button"
                onClick={handleBack}
                disabled={submitting}
                className="inline-flex min-h-[44px] items-center gap-2 font-body text-sm font-semibold text-steel transition-colors hover:text-graphite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
                Back
              </button>
            ) : (
              <div />
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex min-h-[48px] items-center gap-2 rounded bg-copper px-8 font-body text-sm font-bold uppercase tracking-widest text-graphite transition-colors hover:bg-copper-400 active:bg-copper-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2"
              >
                Continue
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={submitting}
                className="inline-flex min-h-[48px] items-center gap-2 rounded bg-copper px-8 font-body text-sm font-bold uppercase tracking-widest text-graphite transition-colors hover:bg-copper-400 active:bg-copper-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={4} />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Submitting…
                  </>
                ) : (
                  <>
                    Submit RFQ
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
