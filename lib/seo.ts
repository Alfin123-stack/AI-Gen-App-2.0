import type { Metadata } from "next";
import templates from "@/app/_utils/template";
import { localePath, isPublicPath, type Locale } from "./locale";

export { localePath, isPublicPath };
export type { Locale };

/**
 * Pusat konfigurasi SEO: URL situs, helper metadata, dan builder JSON-LD.
 * NEXT_PUBLIC_URL harus diisi domain produksi (tanpa garis miring di akhir).
 */
export const SITE_NAME = "AIGen";
export const SITE_URL = (process.env.NEXT_PUBLIC_URL ?? "http://localhost:3000").replace(/\/+$/, "");

const OG_LOCALE: Record<Locale, string> = { en: "en_US", id: "id_ID" };

/** URL absolut untuk sebuah path. */
export const abs = (path: string) => `${SITE_URL}${path}`;

const count = templates.length;

type PageKey = "home" | "membership" | "playground" | "tools";

/** Judul (≤ 60 karakter) dan deskripsi (≤ 160 karakter) per halaman dan bahasa. */
export function pageSeo(key: PageKey, locale: Locale) {
  const copy = {
    home: {
      en: {
        title: "AIGen: AI writing tools for blogs, captions, emails and more",
        description: `Pick a tool, type a few words, get a finished draft in seconds. ${count} AI tools for blog posts, Instagram captions, email replies, product copy, and code.`,
      },
      id: {
        title: "AIGen: Alat Tulis AI untuk Blog, Caption, Email & Lainnya",
        description: `Pilih alat, ketik beberapa kata, dapatkan draf jadi dalam hitungan detik. ${count} alat AI untuk artikel blog, caption Instagram, balasan email, dan kode.`,
      },
    },
    membership: {
      en: {
        title: "Pricing: Free and Pro plans",
        description:
          "Start free or go Pro for unlimited words. Compare the plans and pick the one that fits how much you write.",
      },
      id: {
        title: "Harga: Paket Gratis dan Pro",
        description:
          "Mulai gratis atau pilih Pro untuk kata tanpa batas. Bandingkan paketnya dan pilih yang sesuai kebutuhan menulis Anda.",
      },
    },
    playground: {
      en: {
        title: "Free AI writing playground, no account needed",
        description:
          "Try the AI writer free. Type what you need and get text in seconds, no sign-up. Then pick a ready-made tool for blogs, captions, and emails.",
      },
      id: {
        title: "Playground AI gratis untuk menulis, tanpa akun",
        description:
          "Coba penulis AI gratis. Ketik kebutuhan Anda dan dapatkan teks dalam hitungan detik, tanpa daftar. Lalu pilih alat siap pakai untuk blog, caption, dan email.",
      },
    },
    tools: {
      en: {
        title: "AI writing tools: blog, Instagram, email, code & more",
        description: `Browse ${count} ready-made AI tools. Each one is a single short form that turns a few words into a draft you can edit.`,
      },
      id: {
        title: "Alat tulis AI: blog, Instagram, email, kode & lainnya",
        description: `Jelajahi ${count} alat AI siap pakai. Masing-masing hanya satu form singkat yang mengubah beberapa kata menjadi draf yang bisa diedit.`,
      },
    },
  } as const;
  return copy[key][locale];
}

/** Potong deskripsi di batas kata agar muat di hasil pencarian. */
export function clip(text: string, max = 155) {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,.;:]$/, "")}…`;
}

/** Metadata lengkap: canonical, hreflang, Open Graph, Twitter. */
export function buildMetadata({
  path,
  locale,
  title,
  description,
  absoluteTitle = false,
}: {
  path: string;
  locale: Locale;
  title: string;
  description: string;
  absoluteTitle?: boolean;
}): Metadata {
  const url = localePath(path, locale);
  const other: Locale = locale === "en" ? "id" : "en";
  const shareTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: localePath(path, "en"),
        id: localePath(path, "id"),
        "x-default": localePath(path, "en"),
      },
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: shareTitle,
      description,
      url,
      locale: OG_LOCALE[locale],
      alternateLocale: [OG_LOCALE[other]],
    },
    twitter: { card: "summary_large_image", title: shareTitle, description },
  };
}

/** Halaman privat (dashboard): jangan diindeks. */
export function privateMetadata(title: string): Metadata {
  return { title, robots: { index: false, follow: false } };
}

/* ----------------------------- JSON-LD ----------------------------- */

export function websiteLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: abs(localePath("/", locale)),
    inLanguage: locale,
  };
}

/** Catatan: tidak memakai aggregateRating/review karena belum ada data nyata. */
export function softwareLd(locale: Locale) {
  const { description } = pageSeo("home", locale);
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: SITE_NAME,
    url: abs(localePath("/", locale)),
    description,
    inLanguage: locale,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: [
      { "@type": "Offer", name: locale === "id" ? "Gratis" : "Free", price: "0", priceCurrency: locale === "id" ? "IDR" : "USD" },
      locale === "id"
        ? { "@type": "Offer", name: "Pro", price: "150000", priceCurrency: "IDR" }
        : { "@type": "Offer", name: "Pro", price: "9.99", priceCurrency: "USD" },
    ],
  };
}

export function breadcrumbLd(items: { name: string; path: string }[], locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(localePath(it.path, locale)),
    })),
  };
}

export function webPageLd({
  name,
  description,
  path,
  locale,
}: {
  name: string;
  description: string;
  path: string;
  locale: Locale;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    description,
    url: abs(localePath(path, locale)),
    inLanguage: locale,
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: abs(localePath("/", locale)) },
  };
}
