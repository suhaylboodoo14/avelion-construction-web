import type { Metadata } from "next";
import RFQForm from "./RFQForm";

export const metadata: Metadata = {
  title: "Get a Quote",
  description:
    "Submit your Request for Quotation. Avelion will send an indicative quotation within 5 business days. 15 categories, FOB to DDP, USD pricing.",
  robots: { index: true, follow: true },
};

export default function GetAQuotePage() {
  return (
    <div className="min-h-screen bg-ivory">
      {/* Page header */}
      <div className="bg-graphite">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-12 lg:py-24">
          <div className="h-[3px] w-12 rounded-full bg-copper mb-6" aria-hidden="true" />
          <h1 className="font-display text-4xl font-bold text-white lg:text-5xl">
            Request a Quotation
          </h1>
          <p className="mt-4 max-w-xl font-body text-base text-white/60">
            Complete the form below. Avelion will send an indicative quotation
            within 5 business days. All prices in USD. ICC Incoterms 2020.
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-12 lg:py-20">
        <RFQForm />
      </div>
    </div>
  );
}
