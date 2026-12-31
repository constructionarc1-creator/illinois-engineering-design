import { notFound } from "next/navigation";
import BlogArticle from "@/components/blog/BlogArticle";
import { blogArticles } from "@/data/blog";
import "@/styles/blog.css";

export function generateStaticParams() {
  return blogArticles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = blogArticles.find((item) => item.slug === slug);

  if (!article) {
    return {
      title: "Article Not Found | Illinois Engineering Design",
    };
  }

  return {
    title: `${article.title} | Illinois Engineering Design`,
    description: article.excerpt,
  };
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;

  const article = blogArticles.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = blogArticles
    .filter((item) => item.slug !== slug)
    .slice(0, 2);

  return (
    <BlogArticle
      article={article}
      relatedArticles={relatedArticles}
    />
  );
}