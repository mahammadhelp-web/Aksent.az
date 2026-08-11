import React from "react";

export type ValueCardVariant = "light" | "orange" | "dark";

export interface ValueCardProps {
  id: string;
  title: string;
  description: string;
  subtext: string;
  imageSrc?: string;
  variant?: ValueCardVariant;
  className?: string;
}

const ValueCard: React.FC<ValueCardProps> = ({
  id,
  title,
  description,
  subtext,
  imageSrc,
  variant = "light",
  className = "",
}) => {
  const containerClassesMap: Record<ValueCardVariant, string> = {
    light: "bg-neutral-100 text-black",
    orange: "bg-orange text-white",
    dark: "bg-black text-white",
  };

  const imageBackgroundMap: Record<ValueCardVariant, string> = {
    light: "bg-gray-400",
    orange: "bg-white",
    dark: "bg-white",
  };

  const textColorMap: Record<ValueCardVariant, string> = {
    light: "text-black-light",
    orange: "text-white/80",
    dark: "text-white/80",
  };

  const containerClasses = containerClassesMap[variant];
  const imageBackground = imageBackgroundMap[variant];
  const innerTextColor = textColorMap[variant];

  return (
    <article className={`rounded-3xl overflow-hidden ${containerClasses} ${className}`}>
      <div className="px-5 md:px-10 lg:px-14 py-8 md:py-10 lg:py-12 space-y-5 md:space-y-6">
        {/* Small top row: id + title */}
        <div className="flex items-center justify-between text-p-small md:text-p-med opacity-80">
          <span>{id}</span>
          <span className="font-medium">{title}</span>
        </div>

        {/* Main content row */}
        <div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-4 md:gap-12 items-center">
          {/* Image/visual placeholder */}
          <div
            className={`h-[160px] md:h-[190px] lg:h-[480px] rounded-2xl overflow-hidden relative ${imageBackground}`}
          >
            {imageSrc && (
              <img
                src={imageSrc}
                alt={title}
                className="w-full h-full object-cover"
              />
            )}
          </div>

          {/* Text block */}
          <div className="space-y-3 md:space-y-4 max-w-lg">
            <p className={`text-5-md md:text-h5 font-medium `}>
              {description}
            </p>
            <p className={`hidden md:block text-p-small md:text-p-med ${innerTextColor}`}>{subtext}</p>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ValueCard;
