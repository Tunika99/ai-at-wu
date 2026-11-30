import type { MetadataRoute } from "next";
import { news } from "@/lib/news";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: MetadataRoute.Sitemap = [
    { url: `${site.url}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/news`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${site.url}/join`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
    { url: `${site.url}/llms.txt`, lastModified: now, changeFrequency: "weekly", priority: 0.5 },
    { url: `${site.url}/impressum`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${site.url}/datenschutz`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];
  const posts: MetadataRoute.Sitemap = news.map((post) => ({
    url: `${site.url}/news/${post.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));
  return [...pages, ...posts];
}
