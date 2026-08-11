'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function WhatsAppWidget() {
  const phoneNumber = '994554444000';
  const whatsappUrl = `https://wa.me/${phoneNumber}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, type: 'spring', stiffness: 200 }}
      className="fixed bottom-6 right-6 z-50"
    >
      <Link
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full  transition-all duration-300 hover:scale-110"
        aria-label="WhatsApp bizimlə əlaqə"
      >
        <Image
          src="/icons/whatsapp.svg"
          alt="WhatsApp"
          width={32}
          height={32}
          className="w-10 h-10 md:w-12 md:h-12 drop-shadow-lg"
        />
      </Link>
    </motion.div>
  );
}
