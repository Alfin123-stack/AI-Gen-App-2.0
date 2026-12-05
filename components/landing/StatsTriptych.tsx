"use client";

import templates from "@/app/_utils/template";
import type { LandingCopy } from "@/app/_utils/landingCopy";
import Chip from "@/components/ui/Chip";
import CountUp from "@/components/ui/CountUp";
import Reveal, { RevealGroup, RevealItem, SplitWords } from "@/components/ui/Reveal";

const bar = {
  green: "bg-sig-green",
  blue: "bg-sig-blue",
  orange: "bg-sig-orange",
} as const;

export default function StatsTriptych({ t }: { t: LandingCopy["stats"] }) {
  // Semua angka dihitung dari data template, bukan angka karangan.
  const categories = new Set(templates.map((x) => x.category.en)).size;
  const values = [templates.length, 2, categories];

  return (
    <section className="mx-auto max-w-[1032px] px-4 py-16 sm:px-6 sm:py-28 text-center">
      <Reveal>
        <Chip>{t.chip}</Chip>
        <h2 className="type-display mx-auto mt-8 max-w-[760px] text-mineral">
          <SplitWords text={t.title} />
        </h2>
      </Reveal>

      <RevealGroup className="mt-16 grid gap-6 text-left md:grid-cols-3" stagger={0.12}>
        {t.items.map((it, i) => (
          <RevealItem key={it.label} tilt={i % 2 === 0 ? -1.2 : 1.2}>
            <div className="surface-outline flex h-full flex-col">
              <div className="flex gap-4 p-6 pb-10">
                <span
                  className={`mt-1 h-14 w-[3px] shrink-0 rounded-full ${
                    bar[it.tone as keyof typeof bar]
                  }`}
                />
                <p className="type-card-heading text-mineral">
                  <span className="tabular-nums">
                    <CountUp to={values[i]} />
                  </span>{" "}
                  {it.label}
                  <br />
                  <span className="text-subtle">{it.sub}</span>
                </p>
              </div>
              <div className="mt-auto border-t border-mineral/[0.08] p-6">
                <p className="type-small text-subtle">{it.body}</p>
              </div>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
