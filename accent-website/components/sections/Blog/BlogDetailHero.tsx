import React from "react";
import Hero from "@/components/sections/Hero";

interface BlogDetailHeroProps {
  title?: string;
  kicker?: string;
  description?: string;
}

const BlogDetailHero: React.FC<BlogDetailHeroProps> = ({
  title = "Aksent Design Group®",
  kicker = "© 1999–2025",
  description =
  "Məkanınızı həyat tərzinizə uyğun planlayır, dizayn edir və tətbiq prosesini tam şəkildə idarə edirik.",
}) => {
  const combinedSubtitle = kicker ? `${kicker} — ${description}` : description;

  return (
    <>
      {/* Top bar: logo + navigation + button */}
      {/* Bottom content: kicker + title + description */}
      <Hero
        title={title}
        subtitle={combinedSubtitle}
        ctaLabel="Əlaqə"
        ctaHref="#contact"
        backgroundImageSrc={null}
        backgroundColorClass="bg-black"
      />
    </>
  );
};

export default BlogDetailHero;
