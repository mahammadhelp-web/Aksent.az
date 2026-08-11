"use client";

import React from "react";
import LabeledIconButton from "../../ui/LabeledIconButton";
import SectionTitle from "../../ui/SectionTitle";
import NextImage from "next/image";
import { Service } from "@/data/services";
import useInView from "@/components/hooks/useInView";

interface ServiceDetailAboutSectionProps {
  service: Service;
}

const ServiceDetailAboutSection: React.FC<ServiceDetailAboutSectionProps> = ({ service }) => {
  const whatsappHref = "https://wa.me/994559770080";
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.15 });

  return (
    <section
      ref={ref}
      className={`w-full mx-auto max-w-[1660px] pt-[80px] pb-[40px] md:pt-[100px] md:pb-[60px] lg:pt-[160px] lg:pb-[80px] px-4 md:px-6 lg:px-16 transition-all duration-700 ease-out will-change-transform will-change-opacity ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
    >
      {/* Top row: label + title on the left, description + button on the right */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 lg:gap-10 pb-8 md:pb-12 pb-16">
        <div className="flex flex-col gap-4 w-full">
          <SectionTitle>Haqqında</SectionTitle>

          <div className="w-full flex flex-col lg:flex-row justify-between gap-4">
            <h2 className="text-h4 md:text-h2 font-semibold text-black lg:max-w-[60%]">
              {service.name} haqqında
            </h2>
            <div className="flex flex-col items-start lg:items-end gap-4 max-w-lg text-right lg:text-right lg:ml-auto">
              <p className="text-p-large text-black-light text-left lg:text-right">
                {service.description}
              </p>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                <LabeledIconButton
                  size="M"
                  variant="black"
                  withArrow
                >
                  Əlaqə
                </LabeledIconButton>
              </a>
            </div>
          </div>
        </div>


      </div>

      {/* Service image */}
      <div className="w-full h-[480px] md:h-[640px] lg:h-[800px] rounded-3xl overflow-hidden relative">
        {service.imageSrc ? (
          <NextImage
            src={service.imageSrc}
            alt={service.name}
            fill
            className="object-cover"
            priority
            quality={100}
          />
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
            <span className="text-gray-500">Şəkil yoxdur</span>
          </div>
        )}
      </div>

    </section>
  );
};

export default ServiceDetailAboutSection;
