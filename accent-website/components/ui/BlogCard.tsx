import React from "react";

interface BlogCardProps {
  title: string;
  subtitle: string;
  className?: string;
}

const BlogCard: React.FC<BlogCardProps> = ({ title, subtitle, className = "" }) => {
  return (
    <article className={`group cursor-pointer  ${className}`}>
      <div className="h-[220px] md:h-[260px] lg:h-[280px] rounded-2xl mb-4 overflow-hidden bg-orange">
        <img
          src="/placeholder-blog.jpg"
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      <div className="flex items-end text-foreground">
        <div className="flex flex-col gap-1 px-4">
          <h3 className="text-p-med md:text-p-large font-medium">
            {title}
          </h3>
          <p className="text-p-xtiny md:text-p-small text-muted-foreground">
            {subtitle}
          </p>
        </div>

       
      </div>
    </article>
  );
};

export default BlogCard;
