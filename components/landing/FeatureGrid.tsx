"use client";

import type { LandingCopy } from "@/app/_utils/landingCopy";
import Chip from "@/components/ui/Chip";
import Reveal, { RevealGroup, RevealItem, SplitWords } from "@/components/ui/Reveal";

type F = LandingCopy["features"];
type S = F["samples"];

const mini = "rounded-lg border border-mineral/[0.08] bg-canvas p-4";

/** Contoh hasil nyata per kasus penggunaan (bukan diagram teknis). */
function Vignette({ i, s }: { i: number; s: S }) {
  switch (i) {
    case 0: // Blogger
      return (
        <div className={mini}>
          <Chip tone="blue">Blog</Chip>
          <p className="type-small mt-3 !font-normal text-mineral">{s.blogTitle}</p>
          <ul className="mt-2 space-y-1.5">
            {s.blogItems.map((x) => (
              <li key={x} className="type-small flex gap-2 text-subtle">
                <span className="mt-2.5 size-1 shrink-0 rounded-full bg-mineral/40" />
                {x}
              </li>
            ))}
          </ul>
        </div>
      );
    case 1: // Media sosial
      return (
        <div className={mini}>
          <Chip tone="violet">Instagram</Chip>
          <p className="type-small mt-3 text-mineral">{s.caption}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {s.tags.map((x) => (
              <span key={x} className="type-caption rounded-full bg-mineral/10 px-2 py-1 text-mineral/70">
                {x}
              </span>
            ))}
          </div>
        </div>
      );
    case 2: // Toko online
      return (
        <div className={mini}>
          <Chip tone="orange">{s.product}</Chip>
          <p className="type-card-heading mt-4 text-mineral">{s.tagline}</p>
        </div>
      );
    case 3: // Email & pesan
      return (
        <div className="flex flex-col gap-2">
          <div className="max-w-[88%] rounded-lg bg-mineral/[0.06] p-3">
            <p className="type-small text-subtle">{s.incoming}</p>
          </div>
          <div className="ml-auto max-w-[92%] rounded-lg border border-sig-green/30 bg-sig-green/[0.06] p-3">
            <p className="type-small text-mineral">{s.reply}</p>
          </div>
        </div>
      );
    case 4: // Tulisan lebih baik: sebelum / sesudah
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className={mini}>
            <span className="type-caption text-faint">{s.labels.before}</span>
            <p className="type-small mt-3 text-subtle line-through decoration-sig-orange/70">
              {s.before}
            </p>
          </div>
          <div className={mini}>
            <span className="type-caption text-sig-green">{s.labels.after}</span>
            <p className="type-small mt-3 text-mineral">{s.after}</p>
          </div>
        </div>
      );
    case 5: // Coding
      return (
        <div className={mini}>
          <pre className="overflow-hidden font-mono text-[11px] leading-5 text-mineral/80">
            {s.code.join("\n")}
          </pre>
          <p className="type-small mt-3 border-t border-mineral/[0.08] pt-3 text-subtle">
            {s.codeNote}
          </p>
        </div>
      );
    default: // Dapur
      return (
        <div className={mini}>
          <Chip tone="green">{s.dish}</Chip>
          <ol className="mt-3 space-y-1.5">
            {s.steps.map((x, k) => (
              <li key={x} className="type-small flex gap-3 text-mineral/80">
                <span className="type-caption mt-1 text-faint">{String(k + 1).padStart(2, "0")}</span>
                {x}
              </li>
            ))}
          </ol>
        </div>
      );
  }
}

export default function FeatureGrid({ t }: { t: F }) {
  const card = "surface-outline flex h-full min-h-[360px] flex-col justify-between gap-10 p-6";
  // Susunan: 3 + (1 + 2) + (1 + 2) kolom
  const spans = ["", "", "", "", "md:col-span-2", "", "md:col-span-2"];

  return (
    <section className="mx-auto max-w-[1032px] px-4 py-16 sm:px-6 sm:py-28">
      <Reveal className="max-w-[504px]">
        <Chip tone="violet">{t.chip}</Chip>
        <h2 className="type-heading mt-6 text-mineral"><SplitWords text={t.title} /></h2>
        <p className="type-body mt-6 text-subtle">{t.body}</p>
      </Reveal>

      <div className="surface-band mt-10 p-3 sm:mt-14 sm:p-6">
        <RevealGroup className="grid gap-6 md:grid-cols-3" stagger={0.08}>
          {t.items.map((it, i) => (
            <RevealItem key={it.title} className={spans[i]} tilt={i % 2 === 0 ? -0.8 : 0.8}>
              <div className={card}>
                <div>
                  <span className="type-caption text-faint">{it.tools}</span>
                  <h3 className="type-feature mt-3 text-mineral">{it.title}</h3>
                  <p className="type-small mt-3 max-w-[420px] text-subtle">{it.body}</p>
                </div>
                <Vignette i={i} s={t.samples} />
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
