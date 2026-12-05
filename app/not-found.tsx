"use client";

import Link from "next/link";
import { SpotArt } from "@/components/landing/illustrations";
import { useLanguage } from "@/app/_contexts/LanguageContext";

export default function RootNotFound() {
  const { language } = useLanguage();
  const id = language === "id";
  return (
    <div className="flex min-h-[calc(100svh-4rem)] flex-col items-center justify-center px-6 text-center">
      <SpotArt kind="plane" className="w-44" />
      <h2 className="type-heading mt-8 text-foreground">
        {id ? "Halaman tidak ditemukan" : "This page drifted off"}
      </h2>
      <p className="type-body mt-3 max-w-md text-muted-foreground">
        {id
          ? "Halaman yang Anda cari mungkin sudah dipindahkan atau dihapus."
          : "The page you were looking for may have moved or been deleted."}
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="type-button inline-flex h-10 items-center justify-center rounded-full bg-kunyit px-6 text-kunyit-ink transition-opacity hover:opacity-90">
          {id ? "Kembali ke beranda" : "Back to home"}
        </Link>
        <Link
          href="/dashboard"
          className="type-button inline-flex h-10 items-center justify-center rounded-full border border-mineral/20 px-6 text-foreground transition-colors hover:bg-mineral/10">
          {id ? "Buka dasbor" : "Open dashboard"}
        </Link>
      </div>
    </div>
  );
}
