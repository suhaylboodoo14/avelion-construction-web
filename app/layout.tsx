import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StickyMobileCTA from "@/components/ui/StickyMobileCTA";
import { GoogleAnalytics } from "@next/third-parties/google";
import Script from "next/script";

const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-display",
  // "optional" prevents font-swap from updating the LCP timestamp.
  // The browser renders text immediately with the size-adjusted fallback; on
  // subsequent (cached) visits the web font is used within the block period.
  // This is the correct strategy for a text-based LCP element.
  display: "optional",
  preload: true,
});

const bodyFont = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: {
    template: "%s | Avelion Construction Supply",
    default: "Avelion Construction Supply — Principal Trading Company",
  },
  description:
    "Avelion is an international construction materials trading company based in Mauritius. 15 categories, 46 factory partners, one invoice. We trade as principal.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.avelion.mu"
  ),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Avelion Construction Supply",
    title: "Avelion Construction Supply — Principal Trading Company",
    description:
      "International construction materials trading company. 15 categories, 46 factory partners, one invoice.",
    images: [
      {
        url: "/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "Avelion Construction Supply — Principal Trading Company",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Avelion Construction Supply",
    description:
      "International construction materials trading company based in Mauritius.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable}`}>
      {/* pb-16 reserves space for the mobile sticky CTA bar */}
      <body className="font-body antialiased lg:pb-0 pb-16">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <StickyMobileCTA />
        {/* Google Analytics 4 — fires after page is interactive */}
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
        )}
        {/* Microsoft Clarity — heatmaps and session recordings */}
        {process.env.NEXT_PUBLIC_CLARITY_ID && (
          <Script
            id="clarity-init"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${process.env.NEXT_PUBLIC_CLARITY_ID}");`,
            }}
          />
        )}
      </body>
    </html>
  );
}
