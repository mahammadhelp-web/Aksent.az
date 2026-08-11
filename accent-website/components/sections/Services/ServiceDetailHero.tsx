import React from "react";
import Hero from "@/components/sections/Hero";
import { Service } from "@/data/services";

interface ServiceDetailHeroProps {
  service: Service;
}

const ServiceDetailHero: React.FC<ServiceDetailHeroProps> = ({ service }) => {
  return (
    <Hero
      title={service.name}
      subtitle={`${service.subtitle} ${service.description}`}
      ctaLabel="Əlaqə"
      ctaHref="#contact"
      backgroundImageSrc={service.heroImage}
      backgroundColorClass="bg-black"
      showGradientOverlay={true}
    />
  );
};

export default ServiceDetailHero;
