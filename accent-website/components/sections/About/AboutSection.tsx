"use client";

import React from "react";
import SectionTitle from "../../ui/SectionTitle";
import { motion, Variants } from "framer-motion";

const AboutSection: React.FC = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.21, 0.45, 0.32, 0.9],
      },
    },
  };

  const stats = [
    { label: "Tamamlanmış proyektlər", value: "600+" },
    { label: "Təcrübə", value: "25 il +" },
    { label: "Müştəri məmnuniyyəti", value: "95%" },
  ];

  return (
    <section className="w-full mx-auto max-w-[1660px] pt-[80px] pb-[40px] md:pt-[100px] md:pb-[60px] lg:pt-[160px] lg:pb-[80px] px-4 md:px-6 lg:px-16">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="flex flex-col lg:flex-row gap-4 md:gap-8 lg:gap-16 items-start"
      >
        {/* Left label */}
        <motion.div variants={itemVariants} className="w-full lg:w-2/4 flex lg:justify-start">
          <SectionTitle>Haqqımızda</SectionTitle>
        </motion.div>

        {/* Right content */}
        <div className="w-full lg:w-3/4 flex flex-col gap-10">
          {/* Title & description */}
          <motion.div variants={itemVariants} className="max-w-4xl space-y-4">
            <h2 className="text-h4 md:text-h2 font-semibold text-black ">
              Reklam və dizayn sahəsində etibarlı tərəfdaşınız.
            </h2>
            <p className="text-p-large text-black-light">
              "Aksent Design Group" olaraq biz brendiniz üçün poliqrafiya, çöl reklamları, sərgi stendləri və innovativ elektron monitor həlləri təqdim edirik. Uzun illərə dayanan təcrübəmizlə reklam xidmətlərini operativ və keyfiyyətli formada reallaşdırır, hər bir layihəyə fərdi yanaşaraq brendinizin vizual ehtiyaclarını qarşılayırıq.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 pt-4"
          >
            {stats.map((stat, index) => (
              <motion.div key={index} variants={itemVariants} className="space-y-4">
                <p className="text-p-small md:text-p-large-sm font-medium text-black/80">{stat.label}</p>
                <div className="flex flex-col pt-2 border-t ">
                  <span className="text-h1-md md:text-h1 font-semibold text-orange">
                    {stat.value}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default AboutSection;
