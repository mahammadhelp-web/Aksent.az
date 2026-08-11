"use client";

import React from "react";
import LabeledIconButton from "../ui/LabeledIconButton";
import { Instagram, MessageCircle } from "lucide-react";
import Button from "../ui/Button";
import Link from "next/link";
import Image from "next/image";
import { motion, Variants } from "framer-motion";

const FooterSection: React.FC = () => {
  const whatsappHref = "https://wa.me/994554444000";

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
    <footer className="w-full text-white mt-20 md:mt-28 px-2">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        {/* Main footer area */}
        <section className="bg-black rounded-t-3xl">
          {/* Top contact block */}
          <section className="w-full mx-auto px-2 lg:px-4 pt-4">
            <div className="rounded-3xl bg-background text-foreground px-5 md:px-10 lg:px-14 py-10 md:py-14 lg:py-24 flex justify-center">
              <div className="flex w-full max-w-[1660px] px-1 md:px-4 lg:px-16 flex-col lg:flex-row gap-12">
                <motion.div variants={itemVariants} className="w-full flex flex-col space-y-8">
                  <div className="w-full flex flex-col space-y-4">
                    <h2 className="text-h3 md:text-h1 font-semibold leading-tight text-black">
                      Gəlin danışaq!
                    </h2>
                    <p className="text-p-small md:text-p-med text-muted-foreground max-w-lg">
                      Bir ideyanız var, amma necə reallaşdıracağınızı bilmirsiniz?
                      Bizimlə əlaqə saxlayın, brendiniz üçün ən uyğun vizual həlləri birlikdə planlayaq.
                      Zəng edin və ya mesaj yazın, komandamız sizə təklif və məsləhətlərlə dəstək olacaq.
                    </p>

                    <a href="tel:+994554444000" className="w-fit">
                      <Button variant="orange" size="M">
                        İndi zəng et
                      </Button>
                    </a>
                  </div>
                  {/* Left: contact details */}
                  <div className="space-y-8 text-black">
                    <div className="space-y-5 border-t max-w-md pt-6 text-black">
                      <div className="flex items-start gap-3 text-p-small md:text-p-med">
                        <span className="mt-0.5">📍</span>
                        <span>Arif Heydərov 36A, Baku, Azerbaijan</span>
                      </div>
                      <div className="flex items-start gap-3 text-p-small md:text-p-med">
                        <span className="mt-0.5">📞</span>
                        <span>+994 55 444 40 00</span>
                      </div>
                      <div className="flex items-start gap-3 text-p-small md:text-p-med">
                        <span className="mt-0.5">✉️</span>
                        <span>info@aksent.az</span>
                      </div>
                    </div>
                  </div>
                </motion.div>

                <motion.div variants={itemVariants} className="w-full self-center">
                  <div className="h-[320px] md:h-[480px] rounded-2xl overflow-hidden shadow-2xl">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3038.875874301311!2d49.82091031537886!3d40.38168697936871!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40307dc9f7a8022b%3A0x2c7b6dadb016e918!2sArif%20Heyd%C9%99rov%2036A%2C%20Baku%2C%20Azerbaijan!5e0!3m2!1sen!2saz!4v1700000000000!5m2!1sen!2saz"
                      width="100%"
                      height="100%"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-full border-0"
                      allowFullScreen
                    />
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          <div className="w-full mx-auto max-w-[1660px] px-8 lg:px-16 py-10 md:py-14 lg:py-16 space-y-10 md:space-y-14">
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row justify-between gap-10 md:gap- lg:pb-16">
              <div className="space-y-4 max-w-md">
                <Link href="/" className="flex items-center w-fit">
                  <Image
                    src="/general/logo-white.webp"
                    alt="Aksent Design Group logo"
                    width={120}
                    height={30}
                    className="mr-2"
                  />
                </Link>

                <p className="text-p-small md:text-p-med text-cream/70">
                  Aksent Design Group — dizayn, poliqrafiya və reklam sahəsində fəaliyyət göstərən yaradıcı komandadır.
                  Loqo, çap məhsulları, promo və çöl reklamları və sərgi stendləri ilə brendiniz korporativ
                  imicini vahid üslubda formalaşdırmağa kömək edirik.
                </p>
              </div>
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">
                <div className="grid md:grid-cols-2 gap-8 md:gap-24 text-p-small md:text-p-med text-cream/80">
                  <div className="space-y-3">
                    <div className="font-medium text-cream">Səhifələr</div>
                    <ul className="space-y-1">
                      <li>
                        <Link href="/" className="hover:text-cream transition-colors">
                          Ana Səhifə
                        </Link>
                      </li>
                      <li>
                        <Link href="/haqqimizda" className="hover:text-cream transition-colors">
                          Haqqımızda
                        </Link>
                      </li>
                      <li>
                        <Link href="/xidmetler" className="hover:text-cream transition-colors">
                          Xidmətlər
                        </Link>
                      </li>
                      <li>
                        <Link href="/portfolio" className="hover:text-cream transition-colors">
                          Portfolio
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="pt-8 md:pt-4 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-sm text-cream/80 w-full md:w-auto text-center md:text-left">
                © 2026 <span className="font-medium text-white">Aksent reklam</span> Bütün hüquqlar qorunur.
              </div>
            </motion.div>
          </div>
        </section>
      </motion.div>
    </footer>
  );
};

export default FooterSection;
