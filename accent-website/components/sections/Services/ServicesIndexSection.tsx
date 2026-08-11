"use client";

import React from "react";
import ServiceCard from "../../ui/ServiceCard";
import useInView from "@/components/hooks/useInView";
import LabeledIconButton from "../../ui/LabeledIconButton";

import { services } from "@/data/services";

const ServicesIndexSection: React.FC = () => {
  const whatsappHref = "https://wa.me/994559770080";
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.15 });

  return (
    <section
      ref={ref}
      className={`w-full mx-auto max-w-[1660px] px-4 md:px-6 lg:px-16 pt-10 md:pt-16 lg:pt-16 pb-16 md:pb-20 lg:pb-24 transition-all duration-700 ease-out will-change-transform will-change-opacity ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row gap-4 md:gap-8 lg:gap-16 items-start pb-8 md:pb-16">
        {/* Left label */}
        <div className="w-full lg:w-2/4 flex lg:justify-start">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 md:gap-10 mb-6 md:mb-16">
            <h1 className="text-h2 md:text-h1 font-semibold text-black leading-tight">
              Xidmətlər
            </h1>


          </div>
        </div>


        {/* Right content */}
        <div className="w-full lg:w-3/4 flex flex-col gap-10">
          {/* Title & description */}
          <div className="max-w-4xl">

            <p className="text-p-large text-black-light mb-4 md:mb-5 lg:mb-6">
              “Aksent design group” olaraq biz brend və şirkətlərin korporativ stilini qurmaq üçün lazım olan bütün dizayn, poliqrafiya və reklam həllərini bir ünvanda birləşdiririk. Sosial media və çap üçün qrafik dizayndan tutmuş, promo məhsullar, sərgi stendləri, iş geyimləri və rəqəmsal marketinqə qədər hər detalı trendə uyğun, yüksək keyfiyyət və münasib qiymətlə hazırlayır, qısa zamanda təhvil veririk.
            </p>

            <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
              <LabeledIconButton size="M" variant="black" withArrow>
                Əlaqə
              </LabeledIconButton>
            </a>
          </div>
        </div>
      </div>

      {/* Services grid - matches the layout from ServicesSection */}
      <div className="flex flex-col gap-6 md:gap-4 lg:gap-5">
        {/* Row 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1.1fr)] gap-6 md:gap-4 lg:gap-5">
          {/* Left large card - Digital Monitors */}
          <ServiceCard
            variant="tall"
            title={services[6].name}
            subtitle={services[6].subtitle}
            imageSrc={services[6].heroImage}
            href={`/xidmetler/${services[6].slug}`}
          />

          {/* Right column with 3 cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-4 lg:gap-5">
            <ServiceCard
              variant="square"
              title={services[1].name}
              subtitle={services[1].subtitle}
              imageSrc={services[1].heroImage}
              href={`/xidmetler/${services[1].slug}`}
            />
            <ServiceCard
              variant="square"
              title={services[2].name}
              subtitle={services[2].subtitle}
              imageSrc={services[2].heroImage}
              href={`/xidmetler/${services[2].slug}`}
            />
            {/* Bottom wide card - Design Services */}
            <ServiceCard
              variant="wide"
              title={services[0].name}
              subtitle={services[0].subtitle}
              className="md:col-span-2"
              imageSrc={services[0].heroImage}
              href={`/xidmetler/${services[0].slug}`}
            />
          </div>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.2fr)] gap-6 md:gap-4 lg:gap-5">
          {/* Left column with 2 stacked cards */}
          <div className="grid grid-cols-1 gap-6 md:gap-4 lg:gap-5">
            <ServiceCard
              variant="wide"
              title={services[4].name}
              subtitle={services[4].subtitle}
              imageSrc={services[4].heroImage}
              href={`/xidmetler/${services[4].slug}`}
            />
            <ServiceCard
              variant="wide"
              title={services[5].name}
              subtitle={services[5].subtitle}
              imageSrc={services[5].heroImage}
              href={`/xidmetler/${services[5].slug}`}
            />
          </div>

          {/* Right large card - Exhibition Stands */}
          <ServiceCard
            variant="tall"
            title={services[3].name}
            subtitle={services[3].subtitle}
            imageSrc={services[3].heroImage}
            href={`/xidmetler/${services[3].slug}`}
          />
        </div>
      </div>
    </section>
  );
};

export default ServicesIndexSection;
