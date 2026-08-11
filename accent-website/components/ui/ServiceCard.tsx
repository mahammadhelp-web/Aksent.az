import React from "react";
import Link from "next/link";
import Image from "next/image";

interface ServiceCardProps {
  title: string;
  subtitle: string;
  variant?: "square" | "wide" | "tall";
  className?: string;
  imageSrc?: string;
  href?: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  title,
  subtitle,
  variant = "square",
  className = "",
  imageSrc,
  href,
}) => {
  const base = "relative rounded-2xl bg-orange overflow-hidden block h-full";

  const sizeClasses =
    variant === "tall"
      ? "min-h-[260px] md:min-h-[420px] lg:min-h-[460px]"
      : variant === "wide"
        ? "min-h-[200px] md:min-h-[240px] lg:min-h-[340px]"
        : "min-h-[200px] md:min-h-[240px] lg:min-h-[340px]";

  const sizes =
    variant === "wide"
      ? "(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 50vw"
      : variant === "square"
        ? "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw";

  const CardContent = (
    <article className={`group h-full ${sizeClasses}`}>
      {/* Background image */}
      {imageSrc && (
        <div className="absolute inset-0">
          <Image
            src={imageSrc as string}
            alt={title}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            sizes={sizes}
            quality={75}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        </div>
      )}

      <div className="relative z-10 flex h-full flex-col p-6 md:p-8">
        {/* Corner icon */}
        <div
          className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-md text-white text-lg transition-all duration-500 ease-out group-hover:scale-110 group-hover:bg-white group-hover:text-black border border-white/20"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="stroke-current">
            <path d="M7 17L17 7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M9 7H17V15" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        {/* Text - pushed to bottom with mt-auto */}
        <div className="mt-auto space-y-2">
          <h3 className="text-p-large md:text-h6 font-bold text-white leading-tight">
            {title}
          </h3>
          <p className="text-p-small md:text-p-med text-white/80 leading-relaxed max-w-[90%] font-medium">
            {subtitle}
          </p>
        </div>
      </div>
    </article>
  );

  if (href) {
    return (
      <Link href={href} className={`${base} ${className}`}>
        {CardContent}
      </Link>
    );
  }

  return <div className={`${base} ${className}`}>{CardContent}</div>;
};

export default ServiceCard;
