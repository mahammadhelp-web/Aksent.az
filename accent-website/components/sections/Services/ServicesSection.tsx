"use client";

import React from "react";
import LabeledIconButton from "../../ui/LabeledIconButton";
import SectionTitle from "../../ui/SectionTitle";
import ServiceCard from "../../ui/ServiceCard";
import { services } from "@/data/services";
import { motion, Variants } from "framer-motion";

const ServicesSection: React.FC = () => {
  const whatsappHref = "https://wa.me/994559770080";

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
    <section
      id="services"
      className="w-full mx-auto max-w-[1660px] pt-[80px] pb-[40px] md:pt-[100px] md:pb-[60px] lg:pt-[160px] lg:pb-[80px] px-4 md:px-6 lg:px-16"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="flex flex-col gap-8 md:gap-10"
      >
        {/* Top row: label + title on the left, description + button on the right */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 lg:gap-10">
          <motion.div variants={itemVariants} className="flex flex-col gap-4 w-full">
            <SectionTitle>Xidmətlərimiz</SectionTitle>

            <div className="w-full flex flex-col lg:flex-row justify-between gap-4">
              <h2 className="text-h4 md:text-h2 font-semibold text-black lg:max-w-[60%]">
                Brendiniz üçün lazım olan bütün dizayn, çap və reklam həlləri.
              </h2>
              <div className="flex flex-col items-start lg:items-end gap-4 max-w-lg text-right lg:text-right lg:ml-auto">
                <p className="text-p-large text-black-light text-left lg:text-right">
                  "Aksent Design Group" olaraq biz brendiniz üçün poliqrafiya, çöl reklamları, sərgi stendləri və innovativ elektron monitor həlləri təqdim edirik. Uzun illərə dayanan təcrübəmizlə reklam xidmətlərini operativ və keyfiyyətli formada reallaşdırır, hər bir layihəyə fərdi yanaşaraq brendinizin vizual ehtiyaclarını qarşılayırıq.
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
          </motion.div>
        </div>

        {/* Services grid */}
        <motion.div variants={containerVariants} className="flex flex-col gap-6 md:gap-4 lg:gap-5">
          {/* Row 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1.1fr)] gap-6 md:gap-4 lg:gap-5">
            {/* Left large card - Now Digital Monitors */}
            <motion.div variants={itemVariants} className="h-full">
              <ServiceCard
                variant="tall"
                title={services[6].name}
                subtitle={services[6].subtitle}
                imageSrc={services[6].heroImage}
                href={`/xidmetler/${services[6].slug}`}
              />
            </motion.div>

            {/* Right column with 3 cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-4 lg:gap-5">
              <motion.div variants={itemVariants} className="h-full">
                <ServiceCard
                  variant="square"
                  title={services[1].name}
                  subtitle={services[1].subtitle}
                  imageSrc={services[1].heroImage}
                  href={`/xidmetler/${services[1].slug}`}
                />
              </motion.div>
              <motion.div variants={itemVariants} className="h-full">
                <ServiceCard
                  variant="square"
                  title={services[2].name}
                  subtitle={services[2].subtitle}
                  imageSrc={services[2].heroImage}
                  href={`/xidmetler/${services[2].slug}`}
                />
              </motion.div>
              {/* Bottom full-width card - Now Design Services */}
              <motion.div className="md:col-span-2 h-full" variants={itemVariants}>
                <ServiceCard
                  variant="wide"
                  title={services[0].name}
                  subtitle={services[0].subtitle}
                  className="w-full"
                  imageSrc={services[0].heroImage}
                  href={`/xidmetler/${services[0].slug}`}
                />
              </motion.div>
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.2fr)] gap-6 md:gap-4 lg:gap-5">
            {/* Left column with 2 stacked cards */}
            <div className="grid grid-cols-1 gap-6 md:gap-4 lg:gap-5">
              <motion.div variants={itemVariants} className="h-full">
                <ServiceCard
                  variant="wide"
                  title={services[4].name}
                  subtitle={services[4].subtitle}
                  imageSrc={services[4].heroImage}
                  href={`/xidmetler/${services[4].slug}`}
                />
              </motion.div>
              <motion.div variants={itemVariants} className="h-full">
                <ServiceCard
                  variant="wide"
                  title={services[5].name}
                  subtitle={services[5].subtitle}
                  imageSrc={services[5].heroImage}
                  href={`/xidmetler/${services[5].slug}`}
                />
              </motion.div>
            </div>

            {/* Right large card - Now Exhibition Stands */}
            <motion.div variants={itemVariants} className="h-full">
              <ServiceCard
                variant="tall"
                title={services[3].name}
                subtitle={services[3].subtitle}
                imageSrc={services[3].heroImage}
                href={`/xidmetler/${services[3].slug}`}
              />
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default ServicesSection;
