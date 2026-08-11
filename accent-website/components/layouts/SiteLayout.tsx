import React from "react";
import Header from "./Header";

interface SiteLayoutProps {
  children: React.ReactNode;
}

const SiteLayout: React.FC<SiteLayoutProps> = ({ children }) => {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background text-foreground flex flex-col items-center">
        {children}
      </main>
    </>
  );
};

export default SiteLayout;
