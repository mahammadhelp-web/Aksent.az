import React from "react";

interface SectionTitleProps {
  children: React.ReactNode;
  className?: string;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ children, className = "" }) => {
  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <span className="w-2 h-2 rounded-full bg-orange" />
      <p className="text-p-small font-medium">
        {children}
      </p>
    </div>
  );
};

export default SectionTitle;
