"use client";

import React from "react";
import { Service } from "@/data/services";
import SectionTitle from "../../ui/SectionTitle";
import useInView from "@/components/hooks/useInView";

interface ServiceDetailFeaturesSectionProps {
    service: Service;
}

const ServiceDetailFeaturesSection: React.FC<ServiceDetailFeaturesSectionProps> = ({ service }) => {
    const { ref, inView } = useInView<HTMLElement>({ threshold: 0.15 });
    if (!service.features || service.features.length === 0) return null;

    return (
        <section
            ref={ref}
            className={`w-full mx-auto max-w-[1660px] pt-[80px] pb-[40px] md:pt-[100px] md:pb-[60px] lg:pt-[160px] lg:pb-[80px] px-4 md:px-6 lg:px-16 transition-all duration-700 ease-out will-change-transform will-change-opacity ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
        >
            <div className="flex flex-col gap-10 md:gap-16">
                <div className="flex flex-col lg:flex-row items-start justify-between gap-6 md:gap-8">
                    <SectionTitle>Üstünlüklər</SectionTitle>
                    <div className="flex-1 max-w-[900px]">
                        <h3 className="text-h4 md:text-h2 font-semibold text-black leading-tight">
                            Niyə bu xidməti seçməlisiniz?
                        </h3>
                    </div>
                </div>

                <div className="flex flex-wrap justify-center gap-3 md:gap-4">
                    {service.features.map((feature: string, index: number) => (
                        <div
                            key={index}
                            className="group p-8 md:p-10 bg-white border border-black-lightest rounded-[2rem] transition-all duration-500 ease-out w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] min-w-[300px]"
                        >
                            <div className="flex flex-col h-full justify-between gap-8 md:gap-12">
                                <div className="w-12 h-12 rounded-full bg-orange flex items-center justify-center text-white font-semibold transform transition-transform duration-500 group-hover:scale-110">
                                    {index + 1 < 10 ? `0${index + 1}` : index + 1}
                                </div>
                                <h4 className="text-p-large md:text-h6 font-medium text-black transition-colors duration-500 leading-snug">
                                    {feature}
                                </h4>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServiceDetailFeaturesSection;
