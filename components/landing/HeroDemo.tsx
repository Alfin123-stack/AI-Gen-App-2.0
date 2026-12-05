"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { ArrowUp, Check, FileText, Loader2, Plus, Sparkles, SlidersHorizontal } from "lucide-react";
import type { LandingCopy } from "@/app/_utils/landingCopy";
import { EASE } from "@/lib/motion";

/**
 * Demo berulang:
 * kartu permintaan → picker "Actions" → composer dengan prompt "diketik"
 * (chip inline + toolbar + tombol kirim) → kartu eksekusi dengan langkah
 * tercentang → kartu permintaan bertanda selesai → loop.
 *
 * Phase: 0 kartu, 1 picker, 2 mengetik, 3 eksekusi, 4 selesai (lalu reset).
 */
type Phase = 0 | 1 | 2 | 3 | 4;

const panel =
  "rounded-2xl bg-hi text-hi-ink shadow-[0_8px_40px_rgba(0,0,0,0.25)] font-[var(--font-body)]";

export default function HeroDemo({ t }: { t: LandingCopy["hero"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "0px 0px -20% 0px" });
  const reduce = useReducedMotion();

  const [phase, setPhase] = useState<Phase>(0);
  const [typed, setTyped] = useState(0);
  const [checked, setChecked] = useState(0);

  const total = t.prompt.reduce((n, seg) => n + seg.length, 0);
  const final = !!reduce; // reduced motion: keadaan akhir yang statis

  useEffect(() => {
    if (final || !inView) return;

    if (phase === 0) {
      const id = setTimeout(() => {
        setTyped(0);
        setChecked(0);
        setPhase(1);
      }, 1000);
      return () => clearTimeout(id);
    }
    if (phase === 1) {
      const id = setTimeout(() => setPhase(2), 1700);
      return () => clearTimeout(id);
    }
    if (phase === 2) {
      const iv = setInterval(() => {
        setTyped((n) => Math.min(total, n + 2));
      }, 30);
      const next = setTimeout(() => setPhase(3), (total / 2) * 30 + 800);
      return () => {
        clearInterval(iv);
        clearTimeout(next);
      };
    }
    if (phase === 3) {
      const iv = setInterval(() => {
        setChecked((c) => Math.min(t.draftLines.length + 1, c + 1));
      }, 800);
      const next = setTimeout(() => setPhase(4), 800 * (t.draftLines.length + 1) + 900);
      return () => {
        clearInterval(iv);
        clearTimeout(next);
      };
    }
    const id = setTimeout(() => setPhase(0), 2600);
    return () => clearTimeout(id);
  }, [phase, final, inView, total, t.draftLines.length]);

  const showPicker = !final && phase === 1;
  const showComposer = final || phase >= 2;
  const showExec = final || phase >= 3;
  const done = final || phase === 4;
  const doneCount = final ? t.draftLines.length + 1 : checked;
  const budget = final ? total : typed;

  // Render prompt sebagian; indeks ganjil adalah chip inline
  let left = budget;
  const nodes = t.prompt.map((seg, i) => {
    if (left <= 0) return null;
    const isChip = i % 2 === 1;
    const take = Math.min(seg.length, left);
    left -= take;
    if (isChip) {
      return (
        <span
          key={i}
          className="mx-0.5 inline-flex items-center gap-1 rounded-md bg-hi-ink/[0.09] px-1.5 py-0.5 text-[12px] font-medium">
          <FileText className="size-3 text-[#2d5a8c]" />
          {seg}
        </span>
      );
    }
    return <span key={i}>{seg.slice(0, take)}</span>;
  });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative mx-auto flex w-full max-w-[504px] flex-col gap-2 text-left">
      {/* Kartu permintaan: avatar, judul, meta, status */}
      <div className={`${panel} flex items-center gap-3 px-3 py-2.5`}>
        <span className="relative flex size-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#f2b33d] to-[#2d5a8c] text-[13px] font-medium text-white">
          {t.avatar}
          <span className="absolute -bottom-0.5 -right-0.5 flex size-3.5 items-center justify-center rounded-full bg-hi-ink ring-2 ring-hi">
            <Sparkles className="size-2 text-hi" />
          </span>
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-medium leading-4">
            {t.ticketTitle}
          </p>
          <p className="truncate text-[11px] text-hi-sub">{t.ticketMeta}</p>
        </div>
        <span
          className={`flex size-5 items-center justify-center rounded-full transition-colors duration-500 ${
            done ? "bg-[#0b7a68] text-white" : "bg-[#f2b33d]/35"
          }`}>
          {done ? (
            <Check className="size-3" strokeWidth={3} />
          ) : (
            <span className="size-2 rounded-full bg-[#f2b33d]" />
          )}
        </span>
      </div>

      {/* Picker "Actions" */}
      <AnimatePresence>
        {showPicker && (
          <motion.div
            key="picker"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: EASE }}
            className={`${panel} p-2`}>
            <p className="px-2 pb-1 pt-1 text-[11px] text-hi-sub">{t.actions}</p>
            {t.actionRows.map((row, i) => (
              <motion.div
                key={row}
                initial={{ opacity: 0.5 }}
                animate={{ opacity: 1, backgroundColor: i === 0 ? "rgba(14,32,54,0.09)" : "rgba(14,32,54,0)" }}
                transition={{ delay: 0.5 + i * 0.25, duration: 0.3 }}
                className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-[13px]">
                <span className="size-4 rounded bg-hi-ink/15" />
                {row}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Composer: prompt + chip inline + toolbar + tombol kirim */}
      <AnimatePresence>
        {showComposer && (
          <motion.div
            key="composer"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className={`${panel} p-3`}>
            <p className="min-h-[60px] text-[13px] leading-6 text-hi-ink/90">
              {nodes}
              {!final && phase === 2 && (
                <span className="ml-px inline-block h-3.5 w-px translate-y-0.5 animate-pulse bg-hi-ink" />
              )}
            </p>
            <div className="mt-2 flex items-center gap-4 text-[12px] text-hi-sub">
              <Plus className="size-3.5" />
              <span>{t.toolbar[0]}</span>
              <span>{t.toolbar[1]}</span>
              <SlidersHorizontal className="ml-auto size-3.5" />
              <span className="flex size-7 items-center justify-center rounded-full bg-hi-ink text-hi">
                <ArrowUp className="size-3.5" />
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Kartu hasil: draf yang benar-benar ditulis, baris demi baris */}
      <AnimatePresence>
        {showExec && (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className={`${panel} p-3`}>
            <div className="flex items-center gap-2 text-[11px] font-medium text-hi-sub">
              {doneCount < t.draftLines.length + 1 ? (
                <Loader2 className="size-3.5 animate-spin" />
              ) : (
                <Check className="size-3.5 text-[#0b7a68]" strokeWidth={2.5} />
              )}
              {doneCount < t.draftLines.length + 1 ? t.writing : t.draftLabel}
            </div>
            <p className="mt-2 text-[14px] font-medium leading-5">{t.draftTitle}</p>
            <ul className="mt-2 space-y-1.5">
              {t.draftLines.map((line, i) => (
                <motion.li
                  key={line}
                  initial={false}
                  animate={{ opacity: i + 1 < doneCount ? 1 : 0, y: i + 1 < doneCount ? 0 : 6 }}
                  transition={{ duration: 0.4 }}
                  className="flex gap-2 text-[12px] leading-5 text-hi-ink/80">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-hi-ink/45" />
                  {line}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
