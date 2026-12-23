import type { MetadataRoute } from "next";
import { allPosts } from "content-collections";

export const dynamic = "force-static";

const origin = "https://rohannaagar.me";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: origin, changeFrequency: "monthly", priority: 1 },
    { url: `${origin}/about/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${origin}/projects/`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${origin}/services/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${origin}/certifications/`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${origin}/security-lab/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${origin}/games/`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${origin}/contact/`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${origin}/blog/`, changeFrequency: "weekly", priority: 0.7 },
    ...allPosts.map((post) => ({
      url: `${origin}/blog/${post._meta.path.replace(/\.mdx$/, "")}/`,
      lastModified: new Date(post.updatedAt ?? post.publishedAt),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
