import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const named = [
  "Googlebot", "Bingbot", "OAI-SearchBot", "GPTBot", "ChatGPT-User", "PerplexityBot",
  "ClaudeBot", "Claude-SearchBot", "Google-Extended", "Applebot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      // Explicitly welcome search and AI crawlers (same rules as everyone else).
      { userAgent: named, allow: "/", disallow: "/api/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
