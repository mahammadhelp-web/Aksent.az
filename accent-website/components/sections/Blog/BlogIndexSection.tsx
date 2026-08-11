import React from "react";
import BlogCard from "../../ui/BlogCard";

const posts = Array.from({ length: 6 }).map((_, i) => ({
  title: "Service Name",
  subtitle: "Service Name",
  id: i,
}));

const BlogIndexSection: React.FC = () => {
  return (
    <section className="w-full mx-auto max-w-[1660px] px-4 md:px-6 lg:px-16 pt-10 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24">
      {/* Header */}
      <div className="flex flex-col lg:flex-row gap-4 md:gap-8 lg:gap-16 items-start pb-16">
        {/* Left label */}
        <div className="w-full lg:w-2/4 flex lg:justify-start">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 md:gap-10 mb-12 md:mb-16">
            <h1 className="text-h2 md:text-h1 font-semibold text-black leading-tight">
              Blog.
            </h1>


          </div>
        </div>


        {/* Right content */}
        <div className="w-full lg:w-3/4 flex flex-col gap-10">
          {/* Title & description */}
          <div className="max-w-4xl space-y-4">

            <p className="text-p-large text-black-light">
              “Aksent design group” olaraq biz brend və şirkətlərin korporativ stilini qurmaq üçün lazım olan bütün dizayn, poliqrafiya və reklam həllərini bir ünvanda birləşdiririk. Sosial media və çap üçün qrafik dizayndan tutmuş, promo məhsullar, sərgi stendləri, iş geyimləri və rəqəmsal marketinqə qədər hər detalı trendə uyğun, yüksək keyfiyyət və münasib qiymətlə hazırlayır, qısa zamanda təhvil veririk.
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 md:gap-4 mb-8 md:mb-10">
        <button className="inline-flex items-center gap-2 rounded-full border border-black bg-black text-white px-4 py-1.5 text-p-small font-medium">
          <span>All</span>
        </button>
        <button className="rounded-full border border-black/20 px-4 py-1.5 text-p-small text-black hover:bg-black hover:text-white transition-colors">
          Category Name
        </button>
        <button className="rounded-full border border-black/20 px-4 py-1.5 text-p-small text-black hover:bg-black hover:text-white transition-colors">
          Category Name
        </button>
      </div>

      {/* Posts grid 2 columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-x-4 md:gap-x-5 lg:gap-x-6 gap-y-8 md:gap-y-10 lg:gap-y-12">
        {posts.map((post) => (
          <BlogCard
            key={post.id}
            title={post.title}
            subtitle={post.subtitle}
          />
        ))}
      </div>
    </section>
  );
};

export default BlogIndexSection;
