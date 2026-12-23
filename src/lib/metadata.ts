import type { Metadata } from "next";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://cdpcre.github.io";
export const siteName = "Crescenzo De Palma";
export const role = "Algorithm Engineer & Data Scientist";

/** Title, description and link preview (LinkedIn, X...) for a single page. */
export function pageMetadata({
  title,
  description,
  path,
  image = "/og.png",
  type = "website",
}: {
  title: string;
  description?: string;
  path: string;
  image?: string;
  type?: "website" | "article";
}): Metadata {
  return {
    title,
    description,
    openGraph: {
      type,
      locale: "en_US",
      siteName,
      url: `${siteUrl}${path}`,
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
