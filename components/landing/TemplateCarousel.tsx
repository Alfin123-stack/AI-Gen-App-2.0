"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, FileText, PenLine, Sparkles, Languages } from "lucide-react";
import templates from "@/app/_utils/template";
import { useLanguage, useLocalizedHref } from "@/app/_contexts/LanguageContext";
import type { LandingCopy } from "@/app/_utils/landingCopy";
import Chip from "@/components/ui/Chip";
import Reveal, { SplitWords } from "@/components/ui/Reveal";

/** Tiga baris proses di tiap kartu: input → model → hasil (data nyata dari template). */
const rowIcons = [PenLine, Sparkles, FileText];

function Rows({ rows }: { rows: string[] }) {
  return (
    <div className="flex flex-col gap-[22px] px-6 pt-6">
      {rows.map((r, i) => {
        const Icon = rowIcons[i];
        return (
          <div
            key={r}
            className="flex h-14 items-center gap-3 rounded-[14px] border border-mineral/[0.07] bg-mineral/[0.05] px-3">
            <span
              className={`flex size-6 shrink-0 items-center justify-center rounded-md ${
                i === 1 ? "bg-sig-violet/15 text-sig-violet" : "bg-mineral/10 text-mineral/80"
              }`}>
              <Icon className="size-3.5" />
            </span>
            <span className="truncate text-[17px] font-normal tracking-[-0.02em] text-mineral">
              {r}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default function TemplateCarousel({ t }: { t: LandingCopy["templates"] }) {
  const { language } = useLanguage();
  const href = useLocalizedHref();
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(1);
  const total = templates.length;

  const onScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const first = el.children[0] as HTMLElement | undefined;
    if (!first) return;
    const step = first.offsetWidth + 24;
    setIndex(Math.min(total, Math.round(el.scrollLeft / step) + 1));
  }, [total]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [onScroll]);

  const move = (dir: 1 | -1) => {
    const el = trackRef.current;
    const first = el?.children[0] as HTMLElement | undefined;
    if (!el || !first) return;
    el.scrollBy({ left: dir * (first.offsetWidth + 24), behavior: "smooth" });
  };

  return (
    <section className="mx-auto max-w-[1032px] px-4 py-16 sm:px-6 sm:py-28">
      <div className="flex items-end justify-between gap-6">
        <Reveal className="max-w-[504px]">
          <Chip tone="green">{t.chip}</Chip>
          <h2 className="type-heading mt-6 text-mineral"><SplitWords text={t.title} /></h2>
          <p className="type-body mt-6 text-subtle">{t.body}</p>
        </Reveal>
        <div className="flex gap-2">
          {[-1, 1].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => move(d as 1 | -1)}
              aria-label={d === -1 ? t.prev : t.next}
              className="flex size-9 items-center justify-center rounded-full border border-mineral/10 text-mineral transition-colors duration-300 ease-batik hover:bg-mineral/10">
              {d === -1 ? <ArrowLeft className="size-4" /> : <ArrowRight className="size-4" />}
            </button>
          ))}
        </div>
      </div>

      <div className="relative mt-14">
        <span className="type-caption absolute -left-1 top-0 hidden -translate-x-full text-faint xl:block">
          {String(index).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
      </div>

      {/* Track horizontal: meluber melewati kontainer di sisi kanan */}
      <div
        ref={trackRef}
        className="-mr-[max(24px,calc((100vw-1032px)/2))] flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 pr-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {templates.map((tpl, i) => {
          const rows = [
            `${t.input}: ${tpl.form[0]?.placeholder?.[language] ?? tpl.form[0]?.label[language] ?? ""}`,
            t.model,
            t.output,
          ];
          const active = i + 1 === index;
          return (
            <Link
              key={tpl.slug}
              href={href(`/tools/${tpl.slug}`)}
              className={`surface-gradient group flex h-[500px] w-[min(86vw,492px)] sm:h-[545px] shrink-0 snap-start flex-col overflow-hidden transition-opacity duration-500 ease-batik ${
                active ? "opacity-100" : "opacity-55 hover:opacity-100"
              }`}>
              <Rows rows={rows} />
              <div className="mt-auto flex flex-col gap-3 px-6 pb-6">
                <span className="type-caption text-faint">
                  {t.skill} · {tpl.category[language]}
                </span>
                <h3 className="type-card-heading text-mineral">
                  {tpl.name[language]}
                </h3>
              </div>
              <div className="border-t border-mineral/[0.08] p-6">
                <p className="type-small line-clamp-2 text-subtle">
                  {tpl.desc[language]}
                </p>
                <div className="mt-4 flex gap-1.5">
                  <span className="flex size-6 items-center justify-center rounded-md bg-mineral/10 text-mineral/80">
                    <Sparkles className="size-3.5" />
                  </span>
                  <span className="flex size-6 items-center justify-center rounded-md bg-mineral/10 text-mineral/80">
                    <Languages className="size-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
