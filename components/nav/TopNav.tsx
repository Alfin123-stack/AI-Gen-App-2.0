"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLanguage, useLocalizedHref } from "@/app/_contexts/LanguageContext";
import { EASE } from "@/lib/motion";
import { Menu } from "lucide-react";
import CurlMark from "@/components/ui/CurlMark";
import ModeToggle from "@/components/ui/ModeToggle";
import TopNavLogo from "./top-nav/TopNavLogo";
import TopNavUserSection from "./top-nav/TopNavUserSection";
import TopNavLanguageSwitcher from "./top-nav/TopNavLanguageSwitcher";

const translations = {
  en: {
    signIn: "Sign In",
    dashboard: "Dashboard",
    free: "Free",
    pro: "Pro",
    platform: "Tools",
    pricing: "Pricing",
    menuIntro: "AIGen turns one short form into a finished draft.",
    links: [
      { href: "/dashboard", label: "Templates" },
      { href: "/gen-ai", label: "Playground" },
      { href: "/dashboard/history", label: "History" },
      { href: "/dashboard/billing", label: "Billing" },
    ],
  },
  id: {
    signIn: "Masuk",
    dashboard: "Dasbor",
    free: "Gratis",
    pro: "Pro",
    platform: "Alat",
    pricing: "Harga",
    menuIntro: "AIGen mengubah satu form singkat menjadi draf siap pakai.",
    links: [
      { href: "/dashboard", label: "Template" },
      { href: "/gen-ai", label: "Playground" },
      { href: "/dashboard/history", label: "Riwayat" },
      { href: "/dashboard/billing", label: "Tagihan" },
    ],
  },
};

const tab =
  "type-small inline-flex h-8 items-center rounded-[4px] bg-mineral/[0.04] px-3 !font-normal text-mineral backdrop-blur-[6px] transition-colors duration-300 ease-batik hover:bg-mineral/12";

export default function TopNav() {
  const { language } = useLanguage();
  const href = useLocalizedHref();
  const t = translations[language];
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  // Tutup mega-menu dengan Escape atau klik di luar
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onDown);
    };
  }, [open]);

  return (
    <nav
      aria-label="Primary"
      className="mx-auto flex h-12 w-full max-w-[1920px] items-center justify-between gap-1.5 rounded-lg bg-canvas/40 px-3 py-2 sm:gap-2.5 sm:px-4 backdrop-blur-[6px] supports-[backdrop-filter]:bg-canvas/55">
      <TopNavLogo />

      <div className="flex items-center gap-1.5 sm:gap-2.5">
        <div
          ref={wrapRef}
          className="relative"
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}>
          <button
            type="button"
            className={tab}
            aria-expanded={open}
            aria-haspopup="true"
            onClick={() => setOpen((v) => !v)}
            onFocus={() => setOpen(true)}>
            <Menu className="size-4 sm:hidden" aria-hidden="true" />
            <span className="sr-only sm:not-sr-only">{t.platform}</span>
          </button>

          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="absolute right-0 top-full z-50 w-[min(92vw,560px)] pt-2 max-sm:fixed max-sm:inset-x-2 max-sm:top-14 max-sm:w-auto">
                <div className="grid grid-cols-1 gap-4 rounded-lg border border-mineral/10 bg-panel/95 p-4 backdrop-blur-md sm:grid-cols-[1fr_auto] sm:gap-8 sm:p-6">
                  <div className="hidden sm:block">
                    <CurlMark className="text-kunyit-text" size={26} />
                    <p className="mt-4 text-sm text-mineral">AIGen</p>
                    <p className="type-small mt-1 max-w-[240px] text-subtle">
                      {t.menuIntro}
                    </p>
                  </div>
                  <ul className="flex flex-col gap-1">
                    <li className="sm:hidden">
                      <Link
                        href={href("/membership")}
                        onClick={() => setOpen(false)}
                        className="type-small block rounded-[4px] px-3 py-2 text-mineral transition-colors duration-300 ease-batik hover:bg-mineral/[0.06]">
                        {t.pricing}
                      </Link>
                    </li>
                    {t.links.map((l) => (
                      <li key={l.href}>
                        <Link
                          href={href(l.href)}
                          onClick={() => setOpen(false)}
                          className="type-small block rounded-[4px] px-3 py-2 text-mineral transition-colors duration-300 ease-batik hover:bg-mineral/[0.06] hover:text-white">
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <Link href={href("/membership")} className={`${tab} hidden sm:inline-flex`}>
          {t.pricing}
        </Link>

        <TopNavLanguageSwitcher />
        <ModeToggle />
        <TopNavUserSection t={t} />
      </div>
    </nav>
  );
}
