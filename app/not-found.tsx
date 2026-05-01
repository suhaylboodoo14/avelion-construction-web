import Link from 'next/link';
import { generatePageMetadata } from "@/lib/metadata";

export const metadata = generatePageMetadata(
  "Page Not Found",
  "The requested page could not be found. Please return to the Avelion Construction Supply Ltd homepage.",
  "/404",
  "website",
  { noIndex: true }
);

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-graphite px-6 py-24 text-center sm:py-32 lg:px-8">
      {/* Decorative CSS shapes (white/10) */}
      <div className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden opacity-10 pointer-events-none" aria-hidden="true">
        <div className="absolute -left-1/4 top-1/4 h-[50vw] w-[50vw] rounded-full border-[40px] border-white blur-3xl mix-blend-overlay"></div>
        <div className="absolute -right-1/4 bottom-1/4 h-[60vw] w-[60vw] rounded-full border-[60px] border-white blur-3xl mix-blend-overlay"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-2xl">
        <p className="font-body text-sm font-semibold tracking-wide text-copper uppercase">404 Error</p>
        <h1 className="mt-4 font-display text-5xl font-semibold tracking-tight text-white sm:text-7xl">
          Page not found
        </h1>
        <p className="mt-6 font-body text-lg leading-8 text-white/70">
          We couldn&apos;t find the page you&apos;re looking for. It may have been moved or removed.
        </p>
        
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <Link
            href="/"
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center rounded bg-copper px-8 font-body text-sm font-semibold text-graphite transition-colors duration-200 hover:bg-copper-400 active:bg-copper-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 focus-visible:ring-offset-graphite"
          >
            Return to Homepage
          </Link>
          <Link
            href="/products"
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center rounded border border-white/20 bg-white/5 px-8 font-body text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/10 hover:border-copper/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 focus-visible:ring-offset-graphite"
          >
            Browse Products
          </Link>
          <Link
            href="/get-a-quote"
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center font-body text-sm font-semibold text-copper transition-colors duration-200 hover:text-copper-400 focus-visible:outline-none focus-visible:underline"
          >
            Submit an RFQ <span aria-hidden="true" className="ml-1">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
