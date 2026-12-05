import type { MetadataRoute } from "next";
import templates from "@/app/_utils/template";
import { abs, localePath } from "@/lib/seo";

/**
 * Hanya halaman publik. Setiap URL memuat versi bahasa Inggris dan Indonesia
 * sebagai alternates (hreflang). Dashboard sengaja tidak dimasukkan.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/tools",
    "/gen-ai",
    "/membership",
    ...templates.map((t) => `/tools/${t.slug}`),
  ];

  return paths.flatMap((path) =>
    (["en", "id"] as const).map((locale) => ({
      url: abs(localePath(path, locale)),
      alternates: {
        languages: {
          en: abs(localePath(path, "en")),
          id: abs(localePath(path, "id")),
          "x-default": abs(localePath(path, "en")),
        },
      },
    }))
  );
}
