"use client";

import Link from "next/link";
import type { LandingCopy } from "@/app/_utils/landingCopy";
import CurlMark from "@/components/ui/CurlMark";
import Reveal from "@/components/ui/Reveal";
import { TeaserArt } from "./illustrations";
import { useLocalizedHref } from "@/app/_contexts/LanguageContext";

/**
 * Penutup editorial: dua teaser, navigasi bernomor yang jarang, dan wordmark
 * raksasa selebar layar (dipotong di bagian bawah) yang menyesuaikan lebar.
 */
export default function SiteFooter({ t }: { t: LandingCopy["footer"] }) {
  const href = useLocalizedHref();
  return (
    <footer className="pb-0">
      <Reveal className="mx-auto grid max-w-[680px] gap-6 px-4 sm:grid-cols-2 sm:px-6">
        {t.teasers.map((x) => (
          <Link key={x.href} href={href(x.href)} className="group flex flex-col gap-4">
            <div className="aspect-[328/184] overflow-hidden rounded-lg transition-transform duration-500 ease-batik group-hover:scale-[1.015]">
              <TeaserArt variant={x.art as "cloud" | "kawung"} />
            </div>
            <div>
              <p className="type-body text-mineral !font-normal">{x.title}</p>
              <p className="type-caption mt-2 text-faint">{x.meta}</p>
            </div>
          </Link>
        ))}
      </Reveal>

      <div className="mt-24 flex flex-col gap-10 px-4 sm:mt-40 sm:flex-row sm:items-start sm:justify-between sm:px-6">
        <CurlMark size={64} className="text-kunyit-text" />
        <div className="grid grid-cols-2 gap-8 sm:flex sm:gap-24">
          {t.groups.map((g) => (
            <div key={g.n} className="flex min-w-0 flex-col gap-2 sm:w-[212px]">
              <span className="type-caption mb-4 text-faint">{g.n}</span>
              {g.links.map((l) => (
                <Link
                  key={l.href}
                  href={href(l.href)}
                  className="type-body text-mineral transition-colors duration-300 ease-batik hover:text-white">
                  {l.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Wordmark raksasa: ukuran huruf mengikuti lebar kontainer */}
      <div className="mt-24 overflow-hidden px-4 sm:mt-40 sm:px-6 [container-type:inline-size]" aria-hidden="true">
        <div
          className="whitespace-nowrap font-medium text-mineral select-none [font-family:var(--font-display)]"
          style={{
            fontSize: "41cqw",
            lineHeight: 0.78,
            height: "31cqw",
            letterSpacing: "-0.045em",
          }}>
          aigen
        </div>
      </div>
    </footer>
  );
}
