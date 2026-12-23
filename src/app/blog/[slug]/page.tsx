import { notFound } from "next/navigation";
import { getContentBySlug, getAllContent } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { BlogPostClient } from "./blog-post-client";

// Required for static export (GitHub Pages).
export const dynamic = "force-static";

export async function generateStaticParams() {
  const posts = await getAllContent("blog");
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getContentBySlug("blog", slug);
  if (!post) return { title: "Post Not Found" };
  return pageMetadata({
    title: post.meta.title,
    description: typeof post.meta.excerpt === "string" ? post.meta.excerpt : undefined,
    path: `/blog/${slug}/`,
    image: typeof post.meta.image === "string" ? post.meta.image : undefined,
    type: "article",
  });
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const postEn = await getContentBySlug("blog", slug, "en");
  const postIt = await getContentBySlug("blog", slug, "it");

  if (!postEn) notFound();

  return <BlogPostClient postEn={postEn} postIt={postIt} />;
}
