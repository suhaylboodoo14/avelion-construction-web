import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import TrustStrip from "@/components/home/TrustStrip";
import WhyAvelion from "@/components/home/WhyAvelion";
import HowItWorks from "@/components/home/HowItWorks";
import CategoriesGrid from "@/components/home/CategoriesGrid";
import CorridorsSection from "@/components/home/CorridorsSection";
import CertificationsStrip from "@/components/home/CertificationsStrip";
import ProcurementScenarios from "@/components/home/ProcurementScenarios";
import FinalCTABanner from "@/components/home/FinalCTABanner";

export const metadata: Metadata = {
  title: "Avelion Construction Supply — Principal Trading Company",
  description:
    "Avelion is an international construction materials trading company based in Mauritius. 15 product categories, 46 factory partners, one invoice. We trade as principal.",
};

export default function HomePage() {
  return (
    <>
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
