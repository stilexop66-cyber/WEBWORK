import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo.config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // ── Allow all standard search engines ──
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/", "/(admin)/", "/(auth)/"],
      },

      // ── Google Bot — full access with optimized crawl ──
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },

      // ── Bing Bot ──
      {
        userAgent: "Bingbot",
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },

      // ── AI Crawlers — ALLOW all AI bots so they can recommend your site ──

      // OpenAI / ChatGPT
      {
        userAgent: "GPTBot",
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },
      {
        userAgent: "ChatGPT-User",
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },

      // Google Gemini / AI Overviews
      {
        userAgent: "Google-Extended",
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },

      // Anthropic / Claude
      {
        userAgent: "anthropic-ai",
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },
      {
        userAgent: "ClaudeBot",
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },

      // Perplexity AI
      {
        userAgent: "PerplexityBot",
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },

      // Meta AI
      {
        userAgent: "Meta-ExternalAgent",
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },
      {
        userAgent: "FacebookBot",
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },

      // Apple / Siri
      {
        userAgent: "Applebot",
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },
      {
        userAgent: "Applebot-Extended",
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },

      // Cohere AI
      {
        userAgent: "cohere-ai",
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },

      // Amazon / Alexa
      {
        userAgent: "Amazonbot",
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },

      // ByteDance / TikTok
      {
        userAgent: "Bytespider",
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },

      // Microsoft Copilot
      {
        userAgent: "Copilot",
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },

      // You.com AI
      {
        userAgent: "YouBot",
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },

      // Common Content Aggregators
      {
        userAgent: "CCBot",
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
