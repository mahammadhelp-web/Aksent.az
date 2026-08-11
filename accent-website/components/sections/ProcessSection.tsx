"use client";

import React from "react";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";
import Link from "next/link";
import { motion, Variants } from "framer-motion";

type ProcessStep = {
  number: string;
  title: string;
  subtitle: string;
};

interface ProcessSectionProps {
  sectionTitle?: string;
  title?: string;
  description?: string;
  ctaLabel?: string;
  steps?: ProcessStep[];
}

const defaultSteps: ProcessStep[] = [
  {
    number: "01.",
    title: "Strateji Planlama və Araşdırma",
    subtitle: "Brendinizin ehtiyaclarını analiz edir, hədəf kütlənizə ən doğru şəkildə toxunacaq dizayn və reklam strategiyasını qururuq.",
  },
  {
    number: "02.",
    title: "Konseptual Dizayn və Eskizlər",
    subtitle: "Loqo, brendinq, poliqrafiya elementləri və ya sərgi stendlərinin vizual həlli – hər bir detalı ilk növbədə rəqəmsal konsept olaraq hazırlayırıq.",
  },
  {
    number: "03.",
    title: "Yüksək Keyfiyyətli İstehsal",
    subtitle: "Müasir çap texnologiyaları və keyfiyyətli materiallar ilə promo məhsulları, çöl reklamlarını və rəqəmsal monitor həllərini istehsal edirik.",
  },
  {
    number: "04.",
    title: "Peşəkar Quraşdırma və Təhvil",
    subtitle: "Sərgi stendlərinin qurulması, reklam panellərinin yerləşdirilməsi və monitorların sazlanması daxil olmaqla, layihəni tam hazır vəziyyətdə təhvil veririk.",
  },
];

const ProcessSection: React.FC<ProcessSectionProps> = ({
  sectionTitle = "İş prosesimiz",
  title = "Fikirdən reallığa: Brendinizi hər addımda birlikdə böyüdürük.",
  description =
  "İstər yeni bir brend kimliyi, istərsə də genişmiqyaslı reklam kampaniyası olsun – biz hər bir layihəni peşəkar yanaşma və dəqiqliklə idarə edirik.",
  ctaLabel = "İndi Zəng et",
  steps = defaultSteps,
}) => {
  const whatsappHref = "https://wa.me/994559770080";

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.21, 0.45, 0.32, 0.9],
      },
    },
  };

  return (
    <section className="w-full mx-auto max-w-[1660px] px-4 lg:px-16 pt-[80px] pb-[40px] md:pt-[100px] md:pb-[60px] lg:pt-[160px] lg:pb-[80px]">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-end"
      >
        {/* Left content */}
        <motion.div variants={itemVariants} className="max-w-xxl space-y-6 md:space-y-8 self-start">
          <SectionTitle>{sectionTitle}</SectionTitle>

          <div className="space-y-6">
            <h2 className="text-h4 md:text-h2 font-semibold leading-tight text-foreground">
              {title}
            </h2>

            <p className="text-p-large text-black-light">
              {description}
            </p>

            <div className="pt-2">
              <Link href={whatsappHref} target="_blank" rel="noopener noreferrer">
                <Button size="M" variant="black">
                  {ctaLabel}
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Right steps list */}
        <motion.div variants={containerVariants} className="space-y-4 md:space-y-5">
          {steps.map((step) => (
            <motion.div
              key={step.number}
              variants={itemVariants}
              className="flex items-start gap-4 md:gap-7 rounded-2xl border border-border bg-white px-6 md:px-10 py-6 md:py-8 transition-all duration-300 ease-out hover:border-orange/40 hover:shadow-xl group"
            >
              <span className="text-p-large md:text-h4 font-bold text-orange/20 group-hover:text-orange transition-colors duration-500 mt-[-4px]">
                {step.number}
              </span>
              <div className="flex flex-col gap-2 md:gap-3">
                <h3 className="text-p-large md:text-h6 font-bold text-black group-hover:text-orange transition-colors duration-300 tracking-tight">
                  {step.title}
                </h3>
                <p className="text-p-small md:text-p-med text-black-light leading-relaxed max-w-lg">
                  {step.subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default ProcessSection;
