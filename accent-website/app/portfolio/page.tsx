import SiteLayout from "@/components/layouts/SiteLayout";
import ProjectsIndexSection from "@/components/sections/Projects/ProjectsIndexSection";
import FooterSection from "@/components/layouts/FooterSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gördüyümüz İşlər | Portfolio",
  description: "Aksent Group tərəfindən həyata keçirilmiş uğurlu reklam layihələri, sərgi stendləri və dizayn işləri ilə tanış olun. Bizim təcrübəmiz sizin uğurunuzdur.",
  alternates: {
    canonical: "/portfolio",
  },
};

export default function ProjectsPage() {
  return (
    <SiteLayout>
      <ProjectsIndexSection />
      <FooterSection />
    </SiteLayout>
  );
}
