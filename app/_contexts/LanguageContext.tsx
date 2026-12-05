"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { isPublicPath } from "@/lib/locale";

export type Language = "en" | "id";

type LanguageContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = "aigen-lang";

/**
 * Halaman publik (beranda, harga, playground, alat) memakai URL untuk bahasa:
 * "/..." = Inggris dan "/id/..." = Indonesia, supaya mesin pencari dapat
 * mengindeks kedua versi (hreflang). Halaman privat (dashboard) memakai
 * preferensi yang disimpan di browser.
 */
function langFromPath(pathname: string): Language | null {
  if (pathname === "/id" || pathname.startsWith("/id/")) return "id";
  if (isPublicPath(pathname)) return "en";
  return null;
}

/** Path padanan di bahasa lain, mis. /tools/x ↔ /id/tools/x. */
function counterpart(pathname: string, lang: Language) {
  const base = pathname === "/id" ? "/" : pathname.replace(/^\/id(?=\/)/, "") || "/";
  if (lang === "en") return base;
  return base === "/" ? "/id" : `/id${base}`;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/";
  const router = useRouter();
  const [stored, setStored] = useState<Language>("en");

  // Pulihkan preferensi bahasa untuk halaman privat
  useEffect(() => {
    try {
      const s = window.localStorage.getItem(STORAGE_KEY);
      if (s === "en" || s === "id") setStored(s);
    } catch {
      /* penyimpanan tidak tersedia: abaikan */
    }
  }, []);

  const fromUrl = langFromPath(pathname);
  const language: Language = fromUrl ?? stored;

  // Atribut lang pada <html> mengikuti bahasa aktif (aksesibilitas)
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback(
    (lang: Language) => {
      setStored(lang);
      try {
        window.localStorage.setItem(STORAGE_KEY, lang);
      } catch {
        /* abaikan */
      }
      if (fromUrl && fromUrl !== lang) router.push(counterpart(pathname, lang));
    },
    [fromUrl, pathname, router]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

/** Mengubah path publik menjadi versi bahasa aktif (/id/...). */
export function useLocalizedHref() {
  const { language } = useLanguage();
  return useCallback(
    (path: string) => {
      if (language !== "id" || !isPublicPath(path)) return path;
      return path === "/" ? "/id" : `/id${path}`;
    },
    [language]
  );
}
