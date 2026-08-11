import React from "react";

const projects = Array.from({ length: 6 }).map((_, i) => ({
  title: "Project Name",
  subtitle: "2024",
  id: i,
}));

const ProjectsIndexSection: React.FC = () => {
  return (
    <section className="w-full mx-auto max-w-[1660px] px-4 md:px-6 lg:px-16 pt-10 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 md:gap-10 mb-8 md:mb-10 lg:mb-12">
        <h1 className="text-h2 md:text-h1 font-semibold tracking-tight text-black">
          Portfolio.
        </h1>

        <p className="max-w-sm text-p-small md:text-p-med text-black-light">
          Lorem ipsum dolor sit amet consectetur. Risus cursus mauris senectus
          odio ridiculus diam.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 md:gap-4 mb-8 md:mb-10">
        <button className="inline-flex items-center gap-2 rounded-full border border-black bg-black text-white px-4 py-1.5 text-p-small font-medium">
          <span>All</span>
        </button>
        <button className="rounded-full border border-black/20 px-4 py-1.5 text-p-small text-black hover:bg-black hover:text-white transition-colors">
          Category Name
        </button>
        <button className="rounded-full border border-black/20 px-4 py-1.5 text-p-small text-black hover:bg-black hover:text-white transition-colors">
          Category Name
        </button>
      </div>

      {/* Projects grid 3x2 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 lg:gap-6">
        {projects.map((project) => (
          <article
            key={project.id}
            className="group rounded-2xl bg-gray-300 overflow-hidden flex flex-col justify-between h-[220px] md:h-[240px] lg:h-[260px]"
          >
            <div className="flex justify-end p-3 md:p-4">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white text-[11px] bg-black/70 text-white">
                ↑
              </span>
            </div>
            <div className="mt-auto flex items-center justify-between px-4 md:px-5 pb-4 md:pb-5 text-white">
              <div className="flex flex-col gap-1">
                <h3 className="text-p-med md:text-p-large font-medium">
                  {project.title}
                </h3>
                <p className="text-p-xtiny md:text-p-small text-white/80">
                  {project.subtitle}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ProjectsIndexSection;
