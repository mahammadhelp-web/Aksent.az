"use client";

import React from "react";
import LabeledIconButton from "../../ui/LabeledIconButton";
import BlogCard from "../../ui/BlogCard";
import useInView from "@/components/hooks/useInView";

const posts = [
  {
    title: "Poliqrafiyada brendliyə necə nail olmaq olar?",
    subtitle: "Vizitkart, buklet və təqvimlər vasitəsilə korporativ imicinizi gücləndirin.",
  },
  {
    title: "Çöl reklamları ilə 24/7 görünən brend qurmaq",
    subtitle: "Reklam tabloları, banner və avtomobil üzərində reklamın üstünlükləri.",
  },
  {
    title: "Dizayn və korporativ stil: haradan başlamaq lazımdır?",
    subtitle: "Loqo, rəng palitrası və qrafik dil brendinizi necə fərqləndirir?",
  },
];

const BlogSection: React.FC = () => {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.15 });

  return (
    <section
      ref={ref}
      className={`w-full mx-auto max-w-[1660px] pt-[80px] pb-[40px] md:pt-[100px] md:pb-[60px] lg:pt-[160px] lg:pb-[80px] px-4 md:px-6 lg:px-16 transition-all duration-700 ease-out will-change-transform will-change-opacity ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 md:gap-10 mb-12 md:mb-10 lg:mb-12">
        <h2 className="text-h3 md:text-h2 font-semibold tracking-tight text-foreground">
          Bloq <span className="text-black/60">&amp; Fikirlər.</span>
        </h2>

        <div className="flex flex-col items-start justify-between gap-4 w-full md:w-auto">
          <p className="max-w-lg text-p-small md:text-p-med text-muted-foreground">
            Brendinq, poliqrafiya, çöl reklamları və dizayn haqqında faydalı məqalələr
            ilə şirkətinizin imicini daha peşəkar idarə etməyinizə kömək edirik.
          </p>

          <a href="#blog">
            <LabeledIconButton
              size="S"
              variant="black"
              withArrow
              className="border-foreground text-p-small px-4 py-2 whitespace-nowrap"
            >
              Hamısına bax
            </LabeledIconButton>
          </a>
        </div>
      </div>

      {/* Posts grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-4 lg:gap-6">
        {posts.map((post, index) => (
          <BlogCard
            key={index}
            title={post.title}
            subtitle={post.subtitle}
          />
        ))}
      </div>
    </section>
  );
};

export default BlogSection;
