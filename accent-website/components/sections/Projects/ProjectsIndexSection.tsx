"use client";

import React, { useState, useMemo } from "react";
import dynamic from 'next/dynamic';
import ProjectCard from "../../ui/ProjectCard";
import { PortfolioItem } from "../../ui/ProjectModal";
import useInView from "@/components/hooks/useInView";
// @ts-ignore
import portfolioData from "@/data/portfolio-generated.json";

// Dynamically import modal to reduce initial bundle size
const ProjectModal = dynamic(() => import("../../ui/ProjectModal"), {
  loading: () => null,
  ssr: false // Modal content not needed for SEO
});

const CATEGORIES = [
  "All",
  "Çöl reklamları",
  "İç məkan reklamları",
  "Branding",
  "Nəqliyyat reklamları",
  "Sərgi stendləri",
  "Prezident stendləri",
  "Displey və stendlər",
  "Promo və Poliqrafiya",
  "Pilonlar",
  "Logolar"
];

const ITEMS_PER_PAGE = 12;

const ProjectsIndexSection: React.FC = () => {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.1 });
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const [activeFilter, setActiveFilter] = useState("All");
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  const projects = useMemo(() => {
    const rawProjects = (portfolioData as unknown) as PortfolioItem[];
    const result: PortfolioItem[] = [];

    rawProjects.forEach((p) => {
      if (p.type === "logos") {
        // Expand logos into individual items
        p.images.forEach((img, idx) => {
          const path = typeof img === "string" ? img : img.thumb;
          const fileName = decodeURIComponent(
            path.split("/").pop()?.replace("-thumb.webp", "").replace("-large.webp", "") || ""
          );

          result.push({
            ...p,
            id: p.id * 1000 + idx, // Unique virtual ID
            title: fileName || p.title,
            type: "project",
            coverImage: img,
            images: [img],
          });
        });
      } else {
        result.push(p);
      }
    });

    return result;
  }, []);

  const filteredProjects = useMemo(() => {
    // Reset pagination when filter changes
    setVisibleCount(ITEMS_PER_PAGE);

    if (activeFilter === "All") {
      let logoCount = 0;
      return projects.filter((p) => {
        if (p.category === "Logolar") {
          logoCount++;
          return logoCount <= 10;
        }
        return true;
      });
    }

    return projects.filter((p) => p.category === activeFilter);
  }, [projects, activeFilter]);

  const visibleProjects = filteredProjects.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProjects.length;

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + ITEMS_PER_PAGE);
  };

  return (
    <section
      ref={ref}
      className="w-full mx-auto max-w-[1660px] px-4 md:px-6 lg:px-16 pt-10 md:pt-16 lg:pt-16 pb-16 md:pb-20 lg:pb-24"
    >
      {/* Modal rendered conditionally or always mounted but heavily lazy loaded */}
      {selectedProject && (
        <ProjectModal
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
          project={selectedProject}
        />
      )}

      {/* Header & Filters */}
      <div className="flex flex-col gap-6 md:gap-8 mb-8 md:mb-12">
        <h1 className="text-h2 md:text-h1 font-semibold text-black leading-tight">
          Portfolio
        </h1>

        {/* Filter Chips */}
        <div className="flex flex-wrap gap-2 md:gap-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm md:text-base font-medium transition-all duration-300 border ${activeFilter === cat
                ? "bg-black text-white border-black"
                : "bg-transparent text-gray-600 border-gray-200 hover:border-black hover:text-black"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects grid */}
      {visibleProjects.length === 0 ? (
        <div className="w-full py-20 text-center text-gray-500">
          Loading portfolio or no items found...
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {visibleProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                title={project.title}
                category={project.category}
                imageSrc={project.coverImage}
                onClick={() => setSelectedProject(project)}
                // Eager load first 2 images for LCP optimization
                priority={index < 2}
              />
            ))}
          </div>

          {/* Load More Button */}
          {hasMore && (
            <div className="flex justify-center mt-12 md:mt-16">
              <button
                onClick={handleLoadMore}
                className="px-8 py-3 rounded-full border border-black text-black font-medium hover:bg-black hover:text-white transition-colors duration-300"
              >
                Daha çox göstər
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default ProjectsIndexSection;
