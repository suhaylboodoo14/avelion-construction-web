import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/metadata";
import { organizationSchema } from "@/lib/schema";
import HeroSection from "@/components/home/HeroSection";
import TrustStrip from "@/components/home/TrustStrip";
import WhyAvelion from "@/components/home/WhyAvelion";
import HowItWorks from "@/components/home/HowItWorks";
import CategoriesGrid from "@/components/home/CategoriesGrid";
import CorridorsSection from "@/components/home/CorridorsSection";
import CertificationsStrip from "@/components/home/CertificationsStrip";
import ProcurementScenarios from "@/components/home/ProcurementScenarios";
import FinalCTABanner from "@/components/home/FinalCTABanner";

export const metadata: Metadata = generatePageMetadata(
  "Avelion Construction Supply — Principal Trading Company",
  "International construction materials trading company based in Mauritius. 15 product categories, 46 factory partners, one invoice. We trade as principal.",
  "/"
);

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()) }}
      />
      <HeroSection />
      <TrustStrip />
      <WhyAvelion />
      <HowItWorks />
      <CategoriesGrid />
      <CorridorsSection />
      <CertificationsStrip />
      <ProcurementScenarios />
      <FinalCTABanner />
    </>
  );
}
