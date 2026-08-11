"use client";

import React from "react";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";
import Link from "next/link";
import { motion, Variants } from "framer-motion";

const WhyChooseUsSection: React.FC = () => {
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

  const benefits = [
    {
      number: "01.",
      title: "Geniş Təcrübə",
      subtitle: "25 illik sektor təcrübəsi ilə brendinizin ehtiyaclarını dərindən analiz edirik.",
    },
    {
      number: "02.",
      title: "İnnovativ Texnologiya",
      subtitle: "Ən müasir istehsalat və rəqəmsal monitor həlləri ilə qüsursuz nəticə təmin edirik.",
    },
    {
      number: "03.",
      title: "Fərdi Yanaşma",
      subtitle: "Hər layihəni brendinizin xarakterinə və hədəf kütlənizə uyğun xüsusi planlayırıq.",
    },
    {
      number: "04.",
      title: "Yüksək Keyfiyyət",
      subtitle: "Dizayndan quraşdırmaya qədər hər mərhələdə mükəmməlliyi hədəfləyirik.",
    },
  ];

  return (
    <section className="w-full mx-auto max-w-[1660px] px-4 md:px-6 lg:px-16 pt-[60px] pb-[40px] md:pt-[80px] md:pb-[60px] lg:pt-[120px] lg:pb-[80px]">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start"
      >
        {/* Left content */}
        <motion.div variants={itemVariants} className="max-w-xxl space-y-4 self-start">
          <SectionTitle>Niyə biz?</SectionTitle>

          <div className="space-y-4">
            <h2 className="text-h4 md:text-h2 font-semibold leading-tight text-foreground">
              Brendinizi bizimlə hər addımda birlikdə böyüdün.
            </h2>

            <p className="text-p-large text-black-light">
              Brendinizin vizual gücünü peşəkar dizayn, yüksək keyfiyyətli çap və innovativ reklam həlləri ilə artırırıq.
            </p>

            <div className="pt-1">
              <Link href={whatsappHref} target="_blank" rel="noopener noreferrer">
                <Button size="M" variant="black">
                  Əlaqə
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Right steps list - Compact version */}
        <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {benefits.map((benefit) => (
            <motion.div
              key={benefit.number}
              variants={itemVariants}
              className="flex flex-col gap-3 rounded-2xl border border-border bg-white px-5 py-6 transition-all duration-300 ease-out hover:border-orange/40 hover:shadow-lg group"
            >
              <span className="text-p-large font-bold text-orange/30 group-hover:text-orange transition-colors duration-500">
                {benefit.number}
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="text-p-med md:text-p-large font-bold text-black group-hover:text-orange transition-colors duration-300 tracking-tight">
                  {benefit.title}
                </h3>
                <p className="text-p-small text-black-light leading-relaxed">
                  {benefit.subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default WhyChooseUsSection;
