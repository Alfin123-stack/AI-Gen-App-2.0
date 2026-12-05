"use client";

import { useMemo, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { RotateCcw } from "lucide-react";
import templates from "@/app/_utils/template";
import { useLanguage } from "@/app/_contexts/LanguageContext";
import type { LandingCopy } from "@/app/_utils/landingCopy";
import { EASE } from "@/lib/motion";
import Chip from "@/components/ui/Chip";
import Reveal, { SplitWords } from "@/components/ui/Reveal";

/**
 * Segmen goresan canting (lensa 4×32px, jarak 12px) dalam tiga tingkat:
 * kunyit = baris unggulan, biru luntur = baris lain, samar = sisa.
 */
function SegmentDefs() {
  const seg = (id: string, cssVar: string) => (
    <pattern id={id} width="12" height="32" patternUnits="userSpaceOnUse">
      <path d="M2 0 C4.2 8 4.2 24 2 32 C-0.2 24 -0.2 8 2 0 Z" style={{ fill: `var(${cssVar})` }} />
    </pattern>
  );
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        {seg("seg-off", "--perf-off")}
        {seg("seg-gray", "--perf-base")}
        {seg("seg-on", "--perf-lead")}
      </defs>
    </svg>
  );
}

export default function CoverageBars({ t }: { t: LandingCopy["coverage"] }) {
  const { language } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const [run, setRun] = useState(0);

  // Kelompokkan template per kategori (data nyata)
  const rows = useMemo(() => {
    const map = new Map<string, { label: Record<string, string>; count: number }>();
    templates.forEach((x) => {
      const key = x.category.en;
      const cur = map.get(key);
      if (cur) cur.count += 1;
      else map.set(key, { label: x.category, count: 1 });
    });
    return [...map.values()].sort((a, b) => b.count - a.count);
  }, []);
  const max = Math.max(...rows.map((r) => r.count));

  return (
    <section className="mx-auto max-w-[1032px] px-4 py-16 sm:px-6 sm:py-28">
      <SegmentDefs />
      <div className="flex items-end justify-between gap-6">
        <Reveal className="max-w-[504px]">
          <Chip>{t.chip}</Chip>
          <h2 className="type-heading mt-6 text-mineral"><SplitWords text={t.title} /></h2>
          <p className="type-body mt-6 text-subtle">{t.body}</p>
        </Reveal>
        <button
          type="button"
          onClick={() => setRun((r) => r + 1)}
          aria-label={t.replay}
          className="flex size-9 shrink-0 items-center justify-center rounded-full bg-mineral/[0.06] text-subtle transition-colors duration-300 hover:text-mineral">
          <RotateCcw className="size-4" />
        </button>
      </div>

      <div ref={ref} className="mt-16 flex flex-col gap-[22px]">
        {rows.map((r, i) => {
          const pct = (r.count / max) * 100;
          const lead = i === 0;
          return (
            <div key={`${run}-${r.label.en}`} className="flex items-center gap-5">
              <span className="type-caption w-24 shrink-0 truncate rounded-[4px] bg-panel px-2.5 py-3 text-mineral/80 sm:w-[110px]">
                {r.label[language]}
              </span>
              <div className="relative h-8 flex-1 overflow-hidden">
                <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
                  <rect width="100%" height="32" fill="url(#seg-off)" />
                </svg>
                <motion.svg
                  className="absolute inset-0 h-full w-full"
                  aria-hidden="true"
                  initial={{ clipPath: "inset(0 100% 0 0)" }}
                  animate={{
                    clipPath: inView
                      ? `inset(0 ${100 - pct * 0.82}% 0 0)`
                      : "inset(0 100% 0 0)",
                  }}
                  transition={{
                    duration: reduce ? 0 : 1.2,
                    delay: reduce ? 0 : i * 0.12,
                    ease: EASE,
                  }}>
                  <rect width="100%" height="32" fill={lead ? "url(#seg-on)" : "url(#seg-gray)"} />
                </motion.svg>
              </div>
              <span className="type-caption w-6 shrink-0 text-right text-faint tabular-nums">
                {String(r.count).padStart(2, "0")}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
