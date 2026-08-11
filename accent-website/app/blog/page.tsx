import SiteLayout from "@/components/layouts/SiteLayout";
import BlogIndexSection from "@/components/sections/Blog/BlogIndexSection";
import FooterSection from "@/components/layouts/FooterSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description: "Aksent Group blog yazıları və yeniliklər.",
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogIndexPage() {
  return (
    <SiteLayout>
      <BlogIndexSection />
      <FooterSection />
    </SiteLayout>
  );
}
