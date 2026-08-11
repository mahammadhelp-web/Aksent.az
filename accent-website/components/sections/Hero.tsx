"use client";

import React, { useState, useEffect } from "react";
import Button from "../ui/Button";
import useInView from "@/components/hooks/useInView";
import { motion, AnimatePresence, Variants } from "framer-motion";
import Image from "next/image";

interface HeroProps {
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  backgroundImageSrc?: string | string[] | null;
  backgroundColorClass?: string;
  showGradientOverlay?: boolean;
}

const defaultImages = [
  "/services/dizayn-xidmetleri/hero.webp",
  "/services/col-reklamlari/hero.webp",
  "/services/sergi-stendleri/hero.webp",
  "/services/prezident-stendleri/hero.webp",
  "/services/reqemsal-monitorlar/hero.webp"
];

const Hero: React.FC<HeroProps> = ({
  title = "Reklam və Brendinq Həlləri",
  subtitle =
  "Çöl reklamları, poliqrafiya və rəqəmsal monitorlar daxil olmaqla, brendiniz üçün bütün növ reklam xidmətlərini təqdim edirik. 25 illik təcrübəmizlə xidmətinizdəyik.",
  ctaLabel = "Əlaqə",
  ctaHref = "#contact",
  backgroundImageSrc = defaultImages,
  backgroundColorClass = "bg-orange",
  showGradientOverlay = true,
}) => {
  const whatsappHref = "https://wa.me/994554444000";
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const images = Array.isArray(backgroundImageSrc)
    ? backgroundImageSrc
    : backgroundImageSrc
      ? [backgroundImageSrc]
      : [];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Reset index if image count changes to avoid out-of-bounds
  const [prevLength, setPrevLength] = useState(images.length);
  if (images.length !== prevLength) {
    setPrevLength(images.length);
    setCurrentIndex(0);
  }

  useEffect(() => {
    if (images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [images.length]);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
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

  return (
    <section className="w-full mx-auto max-w-[1660px] px-4 md:px-6 lg:px-16">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
        className={`main relative w-full h-[calc(100dvh-5rem)] md:min-h-[calc(100vh-6rem)] rounded-2xl overflow-hidden text-cream flex flex-col justify-between ${backgroundColorClass}`}
      >
        <AnimatePresence initial={false}>
          {images.length > 0 && (
            <motion.div
              key={images[currentIndex]}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="absolute inset-0 z-0"
            >
              <div className="relative w-full h-full">
                <Image
                  src={images[currentIndex]}
                  alt={title || "Hero Background"}
                  fill
                  priority
                  quality={80}
                  className="object-cover"
                  sizes="100vw"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {showGradientOverlay && (
          <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        )}


        {/* Main content: bottom aligned title + description + CTA */}
        <div className="relative z-10 flex-1 px-5 md:px-8 lg:px-10 pb-6 md:pb-8 lg:pb-10 flex flex-col justify-end">
          <div className="flex flex-col gap-6 md:gap-8 lg:gap-10 lg:flex-row lg:items-end lg:justify-between">
            {/* Left: years + main title */}
            <div className="flex flex-col gap-3 md:gap-4 max-w-[90%] lg:max-w-[60%] ">
              <motion.span
                variants={itemVariants}
                className="text-p-xtiny md:text-p-small text-white opacity-80"
              >
                © 1998–{currentYear}
              </motion.span>
              <motion.h1
                variants={itemVariants}
                className="text-h3 md:text-h2-md lg:text-h1 font-semibold text-white leading-[1.1]"
              >
                {title}
              </motion.h1>
            </div>

            {/* Right: subtitle + circular CTA */}
            <div className="flex flex-col items-start lg:items-start gap-4 max-w-lg">
              <motion.p
                variants={itemVariants}
                className="text-p-small md:text-p-med text-white/90"
              >
                {subtitle}
              </motion.p>
              <motion.a
                variants={itemVariants}
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="white" size="M">
                  {ctaLabel}
                </Button>
              </motion.a>
            </div>
          </div>
        </div>

      </motion.div>
    </section>
  );
};

export default Hero;
