import Hero from "@/components/sections/Hero";
import AboutSection from "@/components/sections/About/AboutSection";
import ServicesSection from "@/components/sections/Services/ServicesSection";
import BlogSection from "@/components/sections/Blog/BlogSection";
import ProcessSection from "@/components/sections/ProcessSection";
import SelectedWorksSection from "@/components/sections/SelectedWorksSection";
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection";
import FooterSection from "@/components/layouts/FooterSection";
import Header from "@/components/layouts/Header";
import type { Metadata } from "next";
import { PortfolioItem } from "@/components/ui/ProjectModal";
// @ts-ignore
import portfolioData from "@/data/portfolio-generated.json";

export const metadata: Metadata = {
  title: "Reklam agentliyi Bakı | Aksent Reklam",
  description: "Aksent Reklam — Bakıda peşəkar reklam agentliyi. Çöl reklamları, brendinq, sərgi stendlərinin quraşdırılması və rəqəmsal monitorlar üzrə innovativ həllər.",
  alternates: {
    canonical: "/",
  },
};

const getHomeSelectedWorks = (): PortfolioItem[] => {
  const allProjects = (portfolioData as unknown) as PortfolioItem[];

  // Specific projects requested by the user
  const targetIds = [34, 43, 119]; // West Apartments, Integras, Kənd Təsərrüfatı Nazirliyi

  const selected = allProjects.filter(p => targetIds.includes(p.id));

  // Maintain the order of targetIds if found
  return targetIds.map(id => selected.find(p => p.id === id)).filter(Boolean) as PortfolioItem[];
};

export default async function Home() {
  const selectedWorks = getHomeSelectedWorks();

  return (
    <main>
      <Header />
      <div className="w-full">
        <Hero />
      </div>
      <AboutSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <SelectedWorksSection projects={selectedWorks} />
      <ProcessSection />
      {/* <BlogSection /> */}
      <FooterSection />
    </main>
  );
}
