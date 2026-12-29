import type { MetadataRoute } from "next";
import { posts } from "@/content/blog";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/` },
    { url: `${siteUrl}/blog` },
    ...posts.map(({ slug, published }) => ({
      url: `${siteUrl}/blog/${slug}`,
      lastModified: published,
    })),
  ];
}
