import React from "react";

interface ProjectCardProps {
  title: string;
  category: string;
  imageSrc: string | { thumb: string; large: string };
  onClick: () => void;
  className?: string;
  priority?: boolean;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  category,
  imageSrc,
  onClick,
  className = "",
  priority = false
}) => {
  const imgSrc = typeof imageSrc === 'string'
    ? imageSrc
    : (imageSrc.thumb || imageSrc.large);

  return (
    <article
      onClick={onClick}
      className={`group relative h-full min-h-[300px] md:min-h-[350px] rounded-2xl bg-zinc-100 dark:bg-zinc-900 overflow-hidden cursor-pointer ${className}`}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={imgSrc}
          alt={`${title} - ${category} | Aksent Group`}
          width={600}
          height={800}
          loading={priority ? "eager" : "lazy"}
          {...(priority ? { fetchPriority: "high" } : {})}
          className="h-full w-full object-cover transition-transform duration-700 ease-out will-change-transform group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col justify-end p-6 md:p-8">
        <div className="transform transition-transform duration-500 translate-y-2 group-hover:translate-y-0 space-y-2">
          <span className="inline-block px-3 py-1 text-p-xtiny font-medium text-white/90 bg-white/10 backdrop-blur-md rounded-full border border-white/20 uppercase tracking-wider">
            {category}
          </span>
          <h3 className="text-p-large md:text-h6 font-bold text-white leading-tight">
            {title}
          </h3>
        </div>

        {/* Hover Indicator */}
        <div className="absolute top-5 right-5 opacity-0 transform translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
          <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 text-white shadow-lg">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="stroke-current">
              <path d="M7 17L17 7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M9 7H17V15" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
