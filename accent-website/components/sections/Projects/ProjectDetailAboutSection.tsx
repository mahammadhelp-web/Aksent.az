import React from "react";
import SectionTitle from "../../ui/SectionTitle";

const ProjectDetailAboutSection: React.FC = () => {
  return (
    <section className="w-full mx-auto max-w-[1660px] pt-[80px] pb-[40px] md:pt-[100px] md:pb-[60px] lg:pt-[160px] lg:pb-[80px] px-4 md:px-6 lg:px-16">
      {/* Top meta + label row */}
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start mb-10 md:mb-12 lg:mb-14">
        {/* Left label + text */}
        <div className="flex flex-col gap-4 w-full">
          <SectionTitle>Haqqında</SectionTitle>

          <div className="w-full flex flex-col lg:flex-row justify-between gap-4">
            <h2 className="text-h3 md:text-h2 font-semibold text-black lg:max-w-[60%]">
              Title
            </h2>
           
          </div>
        </div>

        {/* Right project meta */}
        <dl className="w-full lg:w-1/2 grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-y-4 text-p-small md:text-p-med text-black-light">
          <div className="col-span-2 flex items-center gap-3 border-b border-black-lightest pb-1">
            <dt className="flex-1">Year</dt>
            <dd className="text-right text-black font-medium">2025</dd>
          </div>
          <div className="col-span-2 flex items-center gap-3 border-b border-black-lightest pb-1">
            <dt className="flex-1">Duration</dt>
            <dd className="text-right text-black font-medium">5 Weeks</dd>
          </div>
          <div className="col-span-2 flex items-center gap-3 border-b border-black-lightest pb-1">
            <dt className="flex-1">Client</dt>
            <dd className="text-right text-black font-medium">LuxeWear</dd>
          </div>
          <div className="col-span-2 flex items-center gap-3 border-b border-black-lightest pb-1">
            <dt className="flex-1">Categories</dt>
            <dd className="flex justify-end">
              <span className="inline-flex items-center rounded-full border border-black-lightest px-3 py-1 text-p-xtiny md:text-p-small text-black">
                Web Design
              </span>
            </dd>
          </div>
        </dl>
      </div>

         {/* Big image/visual placeholder */}
      <div className="w-full h-[480px] md:h-[640px] lg:h-[800px] rounded-3xl bg-gray-300" />
    </section>
  );
};

export default ProjectDetailAboutSection;
