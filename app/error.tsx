"use client";

import Link from "next/link";
import { SpotArt } from "@/components/landing/illustrations";
import { useLanguage } from "@/app/_contexts/LanguageContext";

export default function RootError({ reset }: { reset: () => void }) {
  const { language } = useLanguage();
  const id = language === "id";
  return (
    <div className="flex min-h-[calc(100svh-4rem)] flex-col items-center justify-center px-6 text-center">
      <SpotArt kind="notebook" className="w-44" />
      <h2 className="type-heading mt-8 text-foreground">
        {id ? "Ada yang tidak beres" : "Something smudged"}
      </h2>
      <p className="type-body mt-3 max-w-md text-muted-foreground">
        {id
          ? "Halaman ini belum bisa dimuat. Coba lagi, atau kembali beberapa saat lagi."
          : "We couldn't load this page right now. Please try again, or come back later."}
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button
          onClick={reset}
          className="type-button inline-flex h-10 items-center justify-center rounded-full bg-kunyit px-6 text-kunyit-ink transition-opacity hover:opacity-90">
          {id ? "Coba lagi" : "Try again"}
        </button>
        <Link
          href="/"
          className="type-button inline-flex h-10 items-center justify-center rounded-full border border-mineral/20 px-6 text-foreground transition-colors hover:bg-mineral/10">
          {id ? "Kembali ke beranda" : "Back to home"}
        </Link>
      </div>
    </div>
  );
}
