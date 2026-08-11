import ProjectDetailHero from "@/components/sections/Projects/ProjectDetailHero";
import ProjectDetailAboutSection from "@/components/sections/Projects/ProjectDetailAboutSection";
import ProjectDetailChallengesSection from "@/components/sections/Projects/ProjectDetailChallengesSection";
import ProjectDetailSolutionsSection from "@/components/sections/Projects/ProjectDetailSolutionsSection";
import SelectedWorksSection from "@/components/sections/SelectedWorksSection";
import FooterSection from "@/components/layouts/FooterSection";
import Header from "@/components/layouts/Header";

export default function TestProjectPage() {
  return (
    <main className=" flex flex-col items-center">
      <div className="w-full">
        <Header></Header>
      </div>
      <ProjectDetailHero title="Test Project" />
      <ProjectDetailAboutSection />
      <ProjectDetailChallengesSection />
      <ProjectDetailSolutionsSection />
      <SelectedWorksSection />
      <FooterSection />
    </main>
  );
}
