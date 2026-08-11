import React from "react";
import Hero from "@/components/sections/Hero";

interface ProjectDetailHeroProps {
  title?: string;
  description?: string;
}

const ProjectDetailHero: React.FC<ProjectDetailHeroProps> = ({
  title = "Project Name",
  description =
    "Lorem ipsum dolor sit amet consectetur. Integer lacus sit auctor tempus varius scelerisque vitae facilisis malesuada.",
}) => {
  return (
    <>
      {/* Top bar: logo + navigation + button */}
      {/* Bottom content: title left, description right */}
      <Hero
        title={title}
        subtitle={description}
        ctaLabel="Əlaqə"
        ctaHref="#contact"
        backgroundImageSrc={null}
        backgroundColorClass="bg-orange"
      />
    </>
  );
};

export default ProjectDetailHero;
