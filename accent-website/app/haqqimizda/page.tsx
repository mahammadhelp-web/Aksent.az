import SiteLayout from "@/components/layouts/SiteLayout";
import AboutPageHero from "@/components/sections/About/AboutPageHero";
import AboutValuesSection from "@/components/sections/About/AboutValuesSection";
import ProcessSection from "@/components/sections/ProcessSection";
import FooterSection from "@/components/layouts/FooterSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Haqqımızda | Aksent Group Reklam Agentliyi",
  description: "Aksent Group haqqında: 25 illik təcrübəmiz, dəyərlərimiz və reklam sahəsindəki peşəkar komandamızla tanış olun. Biz keyfiyyətə və innovasiyaya üstünlük veririk.",
  alternates: {
    canonical: "/haqqimizda",
  },
};

export default function AboutPage() {
  return (
    <SiteLayout>
      <AboutPageHero />
      <AboutValuesSection />
      <ProcessSection />
      <FooterSection />
    </SiteLayout>
  );
}
