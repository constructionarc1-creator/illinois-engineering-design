import BlogHero from "@/components/blog/BlogHero";
import BlogFeature from "@/components/blog/BlogFeature";
import BlogGrid from "@/components/blog/BlogGrid";
import BlogCTA from "@/components/blog/BlogCTA";

import "@/styles/blog.css";

export const metadata = {
  title: "Design Journal | Illinois Engineering Design",
  description:
    "Explore architectural, structural engineering, CAD drafting and BIM design perspectives from Illinois Engineering Design.",
};

export default function BlogPage() {
  return (
    <main>
      <BlogHero />
      <BlogFeature />
      <BlogGrid />
      <BlogCTA />
    </main>
  );
}