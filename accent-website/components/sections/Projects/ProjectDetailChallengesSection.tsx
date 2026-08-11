import React from "react";
import SectionTitle from "../../ui/SectionTitle";

const ProjectDetailChallengesSection: React.FC = () => {
  return (
    <section className="w-full mx-auto max-w-[1660px] pt-[80px] pb-[40px] md:pt-[100px] md:pb-[60px] lg:pt-[160px] lg:pb-[80px] px-4 md:px-6 lg:px-16">
      <div className="flex flex-col lg:flex-row gap-4 md:gap-8 lg:gap-16 items-start mb-10 md:mb-12 lg:mb-14">
        {/* Left label */}
        <div className="w-full lg:w-2/4 flex lg:justify-start">
          <SectionTitle>Problem</SectionTitle>
        </div>

        {/* Right content */}
        <div className="w-full lg:w-3/4 flex flex-col gap-10">
          {/* Title & description */}
          <div className="max-w-4xl space-y-4">
            <h2 className="text-h3 md:text-h2 font-semibold text-black ">
              Title
            </h2>
            <p className="text-p-large text-black-light">
              Subtitle
            </p>
          </div>


        </div>
      </div>

      {/* Two images/blocks */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        <div className="h-[220px] md:h-[260px] lg:h-[720px] rounded-3xl bg-gray-300" />
        <div className="h-[220px] md:h-[260px] lg:h-[720px] rounded-3xl bg-gray-300" />
      </div>
    </section>
  );
};

export default ProjectDetailChallengesSection;
