'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Ensure error boundaries log safely to the console.
    console.error(error);
  }, [error]);

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-graphite px-6 py-24 text-center sm:py-32 lg:px-8">
      {/* Decorative CSS shapes (white/10) */}
      <div className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden opacity-10 pointer-events-none" aria-hidden="true">
        <div className="absolute -left-1/4 top-1/4 h-[50vw] w-[50vw] rounded-full border-[40px] border-white blur-3xl mix-blend-overlay"></div>
        <div className="absolute -right-1/4 bottom-1/4 h-[60vw] w-[60vw] rounded-full border-[60px] border-white blur-3xl mix-blend-overlay"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-2xl">
        <p className="font-body text-sm font-semibold tracking-wide text-copper uppercase">System Error</p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-white sm:text-6xl">
          Something went wrong
        </h1>
        <p className="mt-6 font-body text-lg leading-8 text-white/70">
          An unexpected error occurred while loading this page. Our technical team has been notified.
        </p>
        
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <button
            onClick={() => reset()}
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center rounded bg-copper px-8 font-body text-sm font-semibold text-graphite transition-colors duration-200 hover:bg-copper-400 active:bg-copper-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 focus-visible:ring-offset-graphite"
          >
            Try Again
          </button>
          <a
            href="/contact"
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center font-body text-sm font-semibold text-copper transition-colors duration-200 hover:text-copper-400 focus-visible:outline-none focus-visible:underline"
          >
            Contact Support <span aria-hidden="true" className="ml-1">→</span>
          </a>
        </div>
      </div>
    </div>
  );
}
