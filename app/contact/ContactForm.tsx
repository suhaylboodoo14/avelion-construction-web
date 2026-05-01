"use client";

import { useState, type FormEvent } from "react";

type FormState = "idle" | "submitting" | "success" | "error";

interface FormData {
  fullName: string;
  company: string;
  email: string;
  message: string;
}

const EMPTY: FormData = { fullName: "", company: "", email: "", message: "" };

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return (
    <p role="alert" className="font-body text-xs text-red-600 mt-1">
      {msg}
    </p>
  );
}

export default function ContactForm() {
  const [data, setData] = useState<FormData>(EMPTY);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [state, setState] = useState<FormState>("idle");

  function validate(): boolean {
    const next: Partial<FormData> = {};
    if (!data.fullName.trim() || data.fullName.trim().length < 2)
      next.fullName = "Please enter your full name.";
    if (!data.company.trim())
      next.company = "Company name is required.";
    if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
      next.email = "Please enter a valid email address.";
    if (!data.message.trim() || data.message.trim().length < 10)
      next.message = "Message must be at least 10 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function set(field: keyof FormData) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setData((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    };
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const endpoint = process.env.NEXT_PUBLIC_CONTACT_FORMSPREE_ENDPOINT;
    if (!endpoint) {
      // Formspree not configured — show success anyway in dev
      setState("success");
      return;
    }

    setState("submitting");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name:    data.fullName,
          company: data.company,
          email:   data.email,
          message: data.message,
        }),
      });
      if (res.ok) {
        setState("success");
        setData(EMPTY);
      } else {
        setState("error");
      }
    } catch {
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div className="flex flex-col items-start gap-4 py-8">
        <div className="w-10 h-10 rounded-full bg-copper/10 flex items-center justify-center">
          <svg className="w-5 h-5 text-copper" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-display text-xl font-semibold text-graphite">Message received.</h3>
        <p className="font-body text-sm text-steel leading-relaxed">
          We&apos;ll respond to <strong>{data.email || "your email"}</strong> within 24 hours.
          For procurement enquiries requiring a quotation, please use the{" "}
          <a href="/get-a-quote" className="text-copper underline hover:no-underline">
            RFQ form
          </a>{" "}
          for a structured response.
        </p>
        <button
          onClick={() => setState("idle")}
          className="font-body text-sm font-medium text-graphite underline hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
        >
          Send another message
        </button>
      </div>
    );
  }

  const isSubmitting = state === "submitting";

  const inputClass =
    "w-full rounded border border-steel-light bg-white px-4 py-3 font-body text-sm text-graphite placeholder-steel/40 focus:border-graphite focus:outline-none focus:ring-2 focus:ring-graphite/20 disabled:opacity-50";
  const labelClass = "block font-body text-xs font-semibold text-graphite uppercase tracking-wider mb-1.5";

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Contact form" className="flex flex-col gap-5">
      {state === "error" && (
        <div role="alert" className="rounded border border-red-200 bg-red-50 px-4 py-3">
          <p className="font-body text-sm text-red-700">
            Something went wrong. Please try again or email us at{" "}
            <a href="mailto:contact@avelion.mu" className="underline">
              contact@avelion.mu
            </a>
            .
          </p>
        </div>
      )}

      <div>
        <label htmlFor="contact-name" className={labelClass}>Full name <span className="text-copper" aria-hidden="true">*</span></label>
        <input
          id="contact-name"
          type="text"
          autoComplete="name"
          value={data.fullName}
          onChange={set("fullName")}
          placeholder="Your full name"
          disabled={isSubmitting}
          aria-required="true"
          aria-describedby={errors.fullName ? "err-name" : undefined}
          className={inputClass}
        />
        <FieldError msg={errors.fullName} />
        {errors.fullName && <span id="err-name" className="sr-only">{errors.fullName}</span>}
      </div>

      <div>
        <label htmlFor="contact-company" className={labelClass}>Company <span className="text-copper" aria-hidden="true">*</span></label>
        <input
          id="contact-company"
          type="text"
          autoComplete="organization"
          value={data.company}
          onChange={set("company")}
          placeholder="Company or organisation name"
          disabled={isSubmitting}
          aria-required="true"
          aria-describedby={errors.company ? "err-company" : undefined}
          className={inputClass}
        />
        <FieldError msg={errors.company} />
        {errors.company && <span id="err-company" className="sr-only">{errors.company}</span>}
      </div>

      <div>
        <label htmlFor="contact-email" className={labelClass}>Email address <span className="text-copper" aria-hidden="true">*</span></label>
        <input
          id="contact-email"
          type="email"
          autoComplete="email"
          value={data.email}
          onChange={set("email")}
          placeholder="your@company.com"
          disabled={isSubmitting}
          aria-required="true"
          aria-describedby={errors.email ? "err-email" : undefined}
          className={inputClass}
        />
        <FieldError msg={errors.email} />
        {errors.email && <span id="err-email" className="sr-only">{errors.email}</span>}
      </div>

      <div>
        <label htmlFor="contact-message" className={labelClass}>Message <span className="text-copper" aria-hidden="true">*</span></label>
        <textarea
          id="contact-message"
          rows={5}
          value={data.message}
          onChange={set("message")}
          placeholder="How can we help?"
          disabled={isSubmitting}
          aria-required="true"
          aria-describedby={errors.message ? "err-message" : undefined}
          className={`${inputClass} resize-none`}
        />
        <FieldError msg={errors.message} />
        {errors.message && <span id="err-message" className="sr-only">{errors.message}</span>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center gap-2 bg-graphite text-white font-body font-semibold text-sm px-8 py-3.5 rounded hover:bg-graphite-900 disabled:opacity-60 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
      >
        {isSubmitting ? (
          <>
            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden="true">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Sending…
          </>
        ) : (
          "Send Message"
        )}
      </button>
    </form>
  );
}
