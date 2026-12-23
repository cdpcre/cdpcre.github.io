import { getAllContent } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { BlogClient } from "./blog-client";

export const metadata = pageMetadata({
  title: "Blog",
  description:
    "Notes on computer vision, machine learning, and building algorithms that run in the real world.",
  path: "/blog/",
});

export default async function BlogListing() {
  const postsEn = await getAllContent("blog", "en");
  const postsIt = await getAllContent("blog", "it");

  return <BlogClient postsEn={postsEn} postsIt={postsIt} />;
}
