import React from "react";

const BlogDetailContentSection: React.FC = () => {
  return (
    <section className="w-full mx-auto max-w-[960px] px-4 lg:px-0 py-12 md:py-16 lg:py-20 space-y-10 md:space-y-12">
      <div className="space-y-4 text-p-small md:text-p-med text-black-light">
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi aperiam
          adipisci dignissimos placeat eligendi voluptatum, architecto maiores
          molestias ratione, asperiores impedit, qui aliquid nemo repellendus.
        </p>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi aperiam
          adipisci dignissimos placeat eligendi voluptatum, architecto maiores
          molestias ratione, asperiores impedit, qui aliquid nemo repellendus.
        </p>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi aperiam
          adipisci dignissimos placeat eligendi voluptatum, architecto maiores
          molestias ratione, asperiores impedit, qui aliquid nemo repellendus.
        </p>
      </div>

      {/* Inline image block */}
      <div className="w-full rounded-3xl bg-gray-200 h-[260px] md:h-[320px] lg:h-[360px] flex items-center justify-center text-p-small text-black-light">
        Şəkil 01
      </div>

      <div className="space-y-4 text-p-small md:text-p-med text-black-light">
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi aperiam
          adipisci dignissimos placeat eligendi voluptatum, architecto maiores
          molestias ratione, asperiores impedit, qui aliquid nemo repellendus.
        </p>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi aperiam
          adipisci dignissimos placeat eligendi voluptatum, architecto maiores
          molestias ratione, asperiores impedit, qui aliquid nemo repellendus.
        </p>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi aperiam
          adipisci dignissimos placeat eligendi voluptatum, architecto maiores
          molestias ratione, asperiores impedit, qui aliquid nemo repellendus.
        </p>
      </div>
    </section>
  );
};

export default BlogDetailContentSection;
