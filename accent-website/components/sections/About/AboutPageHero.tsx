"use client";

import React, { useState, useEffect } from "react";
import SectionTitle from "../../ui/SectionTitle";
import { motion, AnimatePresence } from "framer-motion";

const stats = [
  {
    value: "600+",
    label: "Tamamlanmış proyektlər",
  },
  {
    value: "25 il +",
    label: "Təcrübə",
  },
  {
    value: "95%",
    label: "Müştəri məmnuniyyəti",
  },
];

const heroImages = [
  "/services/col-reklamlari/hero.webp",
  "/services/dizayn-xidmetleri/hero.webp",
  "/services/sergi-stendleri/hero.webp",
  "/services/prezident-stendleri/hero.webp"
];

const AboutPageHero: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full mx-auto max-w-[1660px] px-4 md:px-6 lg:px-16 pt-10 md:pt-16 lg:pt-16 pb-16 md:pb-20 lg:pb-24">
      {/* Top heading row */}
      {/* <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 md:gap-10 mb-12 md:mb-16">
        <h1 className="text-h2 md:text-h1 font-semibold text-black leading-tight">
          About us
        </h1>

        <p className="max-w-sm text-p-small md:text-p-med text-black-light">
          Lorem ipsum dolor sit amet consectetur. Risus cursus mauris senectus
          odio ridiculus diam.
        </p>
      </div> */}

      {/* Middle label + main text */}
      {/* <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 mb-10 md:mb-12 lg:mb-14 items-start">
        <div className="w-full lg:w-1/4 flex lg:justify-start">
          <SectionTitle>Haqqımızda</SectionTitle>
        </div>

        <div className="w-full lg:w-3/4 max-w-3xl">
          <p className="text-h5 md:text-h3 font-medium leading-snug text-black">
            Lorem ipsum dolor sit amet consectetur. Donec mattis eu risus duis
            et sed.
            <span className="block text-black-light">
              Convallis id aliquet vestibulum donec arcu.
            </span>
          </p>
        </div>
      </div> */}

      <div className="flex flex-col lg:flex-row gap-2 md:gap-8 lg:gap-16 items-start pb-16">
        {/* Left label */}
        <div className="w-full lg:w-2/4 flex lg:justify-start">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 md:gap-10 mb-6 md:mb-16">
            <h1 className="text-h4 md:text-h2 font-semibold text-black leading-tight">
              Haqqımızda
            </h1>

          </div>
        </div>


        {/* Right content */}
        <div className="w-full lg:w-3/4 flex flex-col gap-10">
          {/* Title & description */}
          <div className="max-w-4xl space-y-4">

            <p className="text-p-large text-black-light">
              "Aksent Design Group" olaraq biz brendinizi hədəf kütlənizə yaxınlaşdıran peşəkar reklam və dizayn həlləri təqdim edirik. 25 illik təcrübəmizlə poliqrafiya, genişmiqyaslı çöl reklamları, sərgi stendləri və rəqəmsal monitor sistemləri sahəsində etibarlı tərəfdaşınız kimi çıxış edirik. Məqsədimiz brendinizin vizual kimliyini qoruyaraq, onun bazardakı mövqeyini daha da gücləndirməkdir.
            </p>
          </div>
        </div>
      </div>

      {/* Stats + image block */}
      <div className="w-full rounded-3xl border border-black-lightest overflow-hidden flex flex-col md:flex-row bg-white">
        {/* Left stats column */}
        <div className="w-full md:w-[32%] lg:w-[28%] border-b md:border-b-0 md:border-r border-black-lightest bg-background flex flex-col divide-y divide-black-lightest">
          <div
            key={stats[0].label}
            className="flex flex-col justify-center px-6 md:px-8 py-6 md:py-8 gap-2"
          >
            <span className="text-h3 md:text-h2 font-semibold text-orange">
              {stats[0].value}
            </span>
            <div className="flex items-center gap-2 text-p-small text-black">
              <p className="text-p-small md:text-p-large-sm font-medium text-black/80">{stats[0].label}</p>
            </div>
          </div>
          <div
            key={stats[1].label}
            className="flex flex-col justify-center px-6 md:px-8 py-6 md:py-8 gap-2"
          >
            <span className="text-h3 md:text-h2 font-semibold text-orange">
              {stats[1].value}
            </span>
            <div className="flex items-center gap-2 text-p-small text-black">
              <p className="text-p-small md:text-p-large-sm font-medium text-black/80">{stats[1].label}</p>
            </div>
          </div>
          <div
            key={stats[2].label}
            className="flex flex-col justify-center px-6 md:px-8 py-6 md:py-8 gap-2"
          >
            <span className="text-h3 md:text-h2 font-semibold text-orange">
              {stats[2].value}
            </span>
            <div className="flex items-center gap-2 text-p-small text-black">
              <p className="text-p-small md:text-p-large-sm font-medium text-black/80">{stats[2].label}</p>
            </div>
          </div>
        </div>

        {/* Right image slideshow */}
        <div className="flex-1 relative min-h-[220px] md:min-h-[260px] lg:min-h-[320px] overflow-hidden">
          <AnimatePresence initial={false}>
            <motion.div
              key={heroImages[currentIndex]}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <div
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url(${heroImages[currentIndex]})` }}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default AboutPageHero;
