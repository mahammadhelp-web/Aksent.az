"use client";

import React from "react";
import SectionTitle from "@/components/ui/SectionTitle";
import FAQAccordion from "@/components/ui/FAQAccordion";
import { Service } from "@/data/services";
import useInView from "@/components/hooks/useInView";

export interface FAQItem {
  id: number | string;
  question: string;
  answer: string;
}

interface ServiceDetailFAQSectionProps {
  service: Service;
  title?: string;
}

const ServiceDetailFAQSection: React.FC<ServiceDetailFAQSectionProps> = ({
  service,
  title = "Tez-tez verilən suallar",
}) => {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.15 });
  const faqs = service.faqs?.map((faq, index) => ({
    id: index,
    question: faq.question,
    answer: faq.answer,
  })) || [];

  if (faqs.length === 0) return null;

  return (
    <section
      ref={ref}
      className={`w-full mx-auto max-w-[1660px] pt-[80px] pb-[40px] md:pt-[100px] md:pb-[60px] lg:pt-[160px] lg:pb-[80px] px-4 md:px-6 lg:px-16 transition-all duration-700 ease-out will-change-transform will-change-opacity ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
    >
      <div className="max-w-[1600px] mx-auto lg:px-0 flex flex-col gap-10 md:gap-12 lg:gap-16">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-4">
          <SectionTitle>FAQ</SectionTitle>

          <div className="flex-1 max-w-[900px] space-y-10 lg:space-y-16">
            <h2 className="text-h4 md:text-h2 font-semibold text-black">
              {service.name} haqqında tez-tez verilən suallar
            </h2>

            <p className="text-p-large text-black-light">
              {service.name} xidmətimizlə bağlı ən çox verilən suallar və cavabları aşağıda təqdim olunmuşdur.
              Əlavə suallarınız üçün bizimlə əlaqə saxlamaqdan çəkinməyin.
            </p>

            <div className="overflow-y-auto pr-1">
              <FAQAccordion faqs={faqs} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceDetailFAQSection;
