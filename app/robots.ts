import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/**
 * Open to search engines and AI assistants alike. The AI crawlers are named
 * explicitly so the intent is clear: we want ChatGPT, Gemini, Claude,
 * Perplexity & co. to find and cite us. Only internal routes are closed.
 */
const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "Google-Extended",
  "Googlebot",
  "Bingbot",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot-Extended",
  "Meta-ExternalAgent",
  "CCBot",
];

const disallow = ["/studio", "/api/", "/whatsapp"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      ...aiCrawlers.map((userAgent) => ({ userAgent, allow: "/", disallow })),
      { userAgent: "*", allow: "/", disallow },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
