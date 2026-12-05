"use client";

import Link from "next/link";
import CurlMark from "@/components/ui/CurlMark";
import { useLocalizedHref } from "@/app/_contexts/LanguageContext";

export default function TopNavLogo() {
  const href = useLocalizedHref();
  return (
    <Link
      href={href("/")}
      aria-label="AIGen home"
      className="flex items-center gap-2 whitespace-nowrap text-mineral transition-opacity duration-300 hover:opacity-80">
      <CurlMark size={22} className="text-kunyit-text" />
      <span className="text-[17px] font-medium tracking-[-0.03em] [font-family:var(--font-display)]">
        aigen
      </span>
    </Link>
  );
}
