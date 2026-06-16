import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "WebWorks Studio — Premium Web Development Agency",
    short_name: "WebWorks Studio",
    description:
      "Premium full-stack web development agency based in Kolkata, India. Bespoke digital design, SaaS engineering, and high-performance web architectures.",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#ccff00",
    orientation: "portrait-primary",
    categories: [
      "business",
      "technology",
      "web development",
      "design",
      "productivity",
    ],
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
    lang: "en",
    dir: "ltr",
    scope: "/",
    prefer_related_applications: false,
  };
}
