import BlogDetailHero from "@/components/sections/Blog/BlogDetailHero";
import BlogDetailContentSection from "@/components/sections/Blog/BlogDetailContentSection";
import BlogSection from "@/components/sections/Blog/BlogSection";

export default function TestBlogPostPage() {
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col items-center py-6 md:py-10">
      <BlogDetailHero title="Test Blog Post" />
      <BlogDetailContentSection />
      <BlogSection />
    </main>
  );
}
