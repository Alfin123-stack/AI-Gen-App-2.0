import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AIGen: AI writing tools",
    short_name: "AIGen",
    description:
      "Pick a tool, type a few words, and get a finished draft in seconds.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#0a1b2b",
    theme_color: "#0a1b2b",
    lang: "en",
    categories: ["productivity", "business"],
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
