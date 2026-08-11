import SiteLayout from "@/components/layouts/SiteLayout";
import ServicesIndexSection from "@/components/sections/Services/ServicesIndexSection";
import FooterSection from "@/components/layouts/FooterSection";
import Header from "@/components/layouts/Header";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Xidmətlərimiz | Reklam və Brendinq Xidmətləri",
  description: "Brendinq, dizayn, sərgi stendləri, rəqəmsal monitorlar və digər reklam xidmətlərimizlə tanış olun. Businessiniz üçün ən effektiv kreativ həllər.",
  alternates: {
    canonical: "/xidmetler",
  },
};

export default function ServicesPage() {
  return (
    <SiteLayout>
      <ServicesIndexSection />
      <FooterSection />
    </SiteLayout>
  );
}
