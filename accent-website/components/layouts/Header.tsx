"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Button from "../ui/Button";
import Link from "next/link";
import Image from "next/image";

type NavLink = {
  id?: number;
  label?: string;
  url?: string;
};

interface HeaderProps {
  navLinks?: NavLink[];
  phone?: string;
}

const defaultNavLinks: NavLink[] = [
  { label: "Ana Səhifə", url: "/" },
  { label: "Haqqımızda", url: "/haqqimizda" },
  { label: "Xidmətlər", url: "/xidmetler" },
  { label: "Portfolio", url: "/portfolio" },
];

const Header: React.FC<HeaderProps> = ({ navLinks, phone }) => {
  const whatsappHref = "https://wa.me/994554444000";
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHeaderHidden, setIsHeaderHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const lastScrollY = useRef(0);
  const isInitial = useRef(true);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 0);

      if (isInitial.current) {
        isInitial.current = false;
        lastScrollY.current = currentScrollY;
        return;
      }
      if (currentScrollY > lastScrollY.current && currentScrollY > 0) {
        setIsHeaderHidden(true);
      } else {
        setIsHeaderHidden(false);
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Body scroll lock
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  // Removed scroll-to-close listener that was causing immediate closing

  // State to handle the animation timing
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    if (isMenuOpen) {
      setShouldRender(true);
    }
  }, [isMenuOpen]);

  const MobileMenu = isMounted ? (
    <div
      className={`md:hidden fixed inset-0 z-[100] transition-all duration-500 ease-in-out ${isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
    >
      {/* Backdrop area - Whole screen with blur */}
      <div
        className={`absolute inset-0 bg-black/40 backdrop-blur-md transition-opacity duration-500 ${isMenuOpen ? "opacity-20" : "opacity-0"}`}
        onClick={() => setIsMenuOpen(false)}
      />

      {/* Actual Menu Content - Solid White */}
      <div
        className={`absolute top-0 right-0 bottom-0 left-16 bg-white shadow-2xl transition-transform duration-500 ease-out transform ${isMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
      >
        <div className="flex flex-col h-full bg-white relative">
          {/* Close button area */}
          <div className="flex justify-end p-6">
            <button
              type="button"
              className="p-2 rounded-full border border-black/10 hover:bg-black hover:text-white transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Nav Links */}
          <nav className="flex-1 px-8 py-4 flex flex-col items-center justify-center gap-8 overflow-y-auto">
            {(navLinks && navLinks.length > 0 ? navLinks : defaultNavLinks).map((item) => (
              <Link
                key={item.url}
                href={item.url || "#"}
                className="text-xl font-medium text-black text-center hover:opacity-50 transition-opacity"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Footer of menu */}
          <div className="p-8 border-t border-black/5">
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
              <Button size="M" variant="black" className="w-full justify-center py-4">
                Zəng et
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <>
      <header
        className={`sticky top-0 left-0 right-0 z-50 flex justify-center transition-all duration-500 ease-in-out ${isScrolled ? "bg-white/95 shadow-sm backdrop-blur" : "bg-transparent"
          } ${!isMounted ? "opacity-0" : isHeaderHidden && !isMenuOpen ? "-translate-y-full" : "translate-y-0"}`}
      >
        <div className="w-full mx-auto max-w-[1660px] px-4 md:px-6 lg:px-16 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <Image src="/general/logo.webp" alt="Logo" width={120} height={30} />
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {(navLinks && navLinks.length > 0 ? navLinks : defaultNavLinks).map((item) => (
              <Link key={item.url} href={item.url || "#"} className="hover:opacity-50 transition-opacity">
                {item.label}
              </Link>
            ))}
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
              <Button size="M" variant="black">Zəng et</Button>
            </a>
          </nav>

          <button
            className="md:hidden inline-flex items-center justify-center rounded-full border border-black/10 bg-white px-2.5 py-2 text-black hover:bg-black hover:text-white transition-colors duration-500 ease-out"
            onClick={() => setIsMenuOpen(true)}
          >
            <span className="sr-only">Menu</span>
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4 7H20M4 12H20M4 17H20"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </header>

      {isMounted && MobileMenu && createPortal(MobileMenu, document.body)}
    </>
  );
};

export default Header;
