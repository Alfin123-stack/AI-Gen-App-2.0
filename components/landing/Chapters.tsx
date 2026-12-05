"use client";

import templates from "@/app/_utils/template";
import { useLanguage } from "@/app/_contexts/LanguageContext";
import type { LandingCopy } from "@/app/_utils/landingCopy";
import Chip from "@/components/ui/Chip";
import Reveal, { SplitWords } from "@/components/ui/Reveal";
import { Hairline } from "@/components/ui/Band";

type C = LandingCopy["chapters"];

/** Tiga visual bab: pilih template, isi form, hasil + riwayat. */
function Visual({ i, t }: { i: number; t: C }) {
  const { language } = useLanguage();

  if (i === 0) {
    return (
      <div className="grid grid-cols-2 gap-3">
        {templates.slice(0, 6).map((tpl, k) => (
          <div
            key={tpl.slug}
            className={`rounded-lg border px-3 py-4 ${
              k === 1
                ? "border-sig-blue/60 bg-sig-blue/[0.07]"
                : "border-mineral/[0.08] bg-mineral/[0.03]"
            }`}>
            <p className="type-caption text-faint">{tpl.category[language]}</p>
            <p className="type-small mt-2 text-mineral">{tpl.name[language]}</p>
          </div>
        ))}
      </div>
    );
  }

  if (i === 1) {
    return (
      <div className="flex flex-col gap-4">
        <span className="type-caption text-faint">{t.formLabel}</span>
        <div className="rounded-lg border border-mineral/15 bg-canvas px-4 py-3">
          <span className="type-body text-mineral">{t.formValue}</span>
          <span className="ml-0.5 inline-block h-4 w-px translate-y-0.5 animate-pulse bg-mineral" />
        </div>
        <span className="type-button self-start rounded-full bg-mineral px-5 py-2 text-canvas">
          {language === "en" ? "Write it" : "Tuliskan"}
        </span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="rounded-lg border border-mineral/[0.08] bg-canvas p-4">
        <div className="flex items-center justify-between">
          <span className="type-card-heading text-mineral">{t.resultTitle}</span>
          <Chip tone="green">{language === "en" ? "Saved" : "Tersimpan"}</Chip>
        </div>
        <div className="mt-4 space-y-2">
          {[92, 100, 76, 88].map((w, k) => (
            <div
              key={k}
              className="h-2 rounded-full bg-mineral/10"
              style={{ width: `${w}%` }}
            />
          ))}
        </div>
      </div>
      <div>
        <span className="type-caption text-faint">{t.history}</span>
        <div className="relative mt-3 flex flex-col gap-2 overflow-hidden">
          {templates.slice(0, 3).map((tpl) => (
            <div
              key={tpl.slug}
              className="type-small rounded-lg bg-mineral/[0.04] px-3 py-2 text-mineral/80">
              {tpl.name[language]}
            </div>
          ))}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-b from-transparent to-band-lift" />
        </div>
      </div>
    </div>
  );
}

const toneOf = (x: string) => x as "blue" | "orange" | "green";

/**
 * Judul tengah + garis, lalu baris-baris bab.
 * Setiap baris punya teks di kiri (rata tengah vertikal) dan panel visual
 * di kanan yang muncul dengan fade + naik saat masuk viewport.
 */
export default function Chapters({ t }: { t: C }) {
  return (
    <section>
      <div className="px-4 py-16 sm:px-6 sm:py-28 text-center">
        <Reveal className="mx-auto max-w-[760px]">
          <Chip>{t.intro}</Chip>
          <h2 className="type-display mt-8 text-mineral"><SplitWords text={t.title} /></h2>
        </Reveal>
      </div>
      <Hairline />

      <div className="mx-auto max-w-[1032px] px-4 sm:px-6">
        {t.items.map((it, i) => (
          <div
            key={it.chip}
            className="grid items-center gap-8 py-12 sm:gap-10 sm:py-20 lg:min-h-[640px] lg:grid-cols-[328px_1fr] lg:gap-16">
            <Reveal>
              <Chip tone={toneOf(it.tone)}>{it.chip}</Chip>
              <h3 className="type-heading mt-6 text-mineral">{it.title}</h3>
              <p className="type-body mt-4 text-subtle">{it.body}</p>
            </Reveal>
            <Reveal delay={0.1} y={36}>
              <div className="surface-outline min-h-[300px] bg-panel p-4 sm:min-h-[360px] sm:p-6 lg:min-h-[480px] lg:p-8">
                <div className="flex h-full min-h-[300px] flex-col justify-center lg:min-h-[416px]">
                  <Visual i={i} t={t} />
                </div>
              </div>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
