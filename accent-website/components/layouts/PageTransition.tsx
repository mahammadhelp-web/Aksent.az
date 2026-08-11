"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

interface PageTransitionProps {
  children: React.ReactNode;
}

const PageTransition: React.FC<PageTransitionProps> = ({ children }) => {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);
  const isFirstLoad = useRef(true);

  useEffect(() => {
    // İlk load-da animasiyasız göstər, yalnız sonrakı route dəyişmələrində animasiya et
    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      const timeoutId = window.setTimeout(() => {
        setIsVisible(true);
      }, 0);
      return () => window.clearTimeout(timeoutId);
    }

    const hideTimeoutId = window.setTimeout(() => {
      setIsVisible(false);
    }, 0);

    const timeoutId = window.setTimeout(() => {
      setIsVisible(true);
    }, 10);

    return () => {
      window.clearTimeout(hideTimeoutId);
      window.clearTimeout(timeoutId);
    };
  }, [pathname]);

  return (
    <div
      className={`min-h-screen transition-opacity transition-transform duration-500 ease-out transform
        ${isVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-0"}`}
    >
      {children}
    </div>
  );
};

export default PageTransition;
