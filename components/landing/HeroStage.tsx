"use client";

import { useRef } from "react";
import Link from "next/link";
import { SignInButton } from "@clerk/nextjs";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import type { LandingCopy } from "@/app/_utils/landingCopy";
import HeroDemo from "./HeroDemo";
import { getBatikLayers } from "./illustrations";
import { SplitWords } from "@/components/ui/Reveal";
import { Kawung } from "@/components/ui/Ornaments";
import { EASE } from "@/lib/motion";
import { useLocalizedHref } from "@/app/_contexts/LanguageContext";

/**
 * Panggung sinematik: ilustrasi langit mega mendung berlapis dengan parallax
 * saat scroll. Headline naik dan memudar, lapisan awan bergerak dengan
 * kecepatan berbeda, demo memudar lebih dulu.
 */
export default function HeroStage({
  t,
  cta,
}: {
  t: LandingCopy["hero"];
  cta: { primary: string; secondary: string };
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const layers = getBatikLayers();
  const href = useLocalizedHref();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const m = reduce ? 0 : 1;
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1 + 0.16 * m]);
  const farY = useTransform(scrollYProgress, [0, 1], [0, 60 * m]);
  const midY = useTransform(scrollYProgress, [0, 1], [0, 120 * m]);
  const nearY = useTransform(scrollYProgress, [0, 1], [0, 200 * m]);
  const textY = useTransform(scrollYProgress, [0, 0.6], [0, -90 * m]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, reduce ? 1 : 0]);
  const demoY = useTransform(scrollYProgress, [0, 0.45], [0, -50 * m]);
  const demoOpacity = useTransform(scrollYProgress, [0, 0.4], [1, reduce ? 1 : 0]);
  // Kartu konten melayang bergerak dengan kecepatan berbeda (kedalaman)
  const f0 = useTransform(scrollYProgress, [0, 0.6], [0, -140 * m]);
  const f1 = useTransform(scrollYProgress, [0, 0.6], [0, -90 * m]);
  const f2 = useTransform(scrollYProgress, [0, 0.6], [0, -190 * m]);
  const f3 = useTransform(scrollYProgress, [0, 0.6], [0, -120 * m]);
  const floatY = [f0, f1, f2, f3];
  const floatPos = [
    "left-[5%] top-[34%] -rotate-3",
    "right-[5%] top-[30%] rotate-2",
    "left-[9%] top-[62%] rotate-2",
    "right-[8%] top-[60%] -rotate-2",
  ];

  return (
    <section
      ref={ref}
      className="relative mx-2 flex min-h-[max(760px,calc(100svh-4.5rem))] flex-col overflow-hidden rounded-lg bg-canvas md:min-h-[max(900px,calc(100svh-4.5rem))]">
      {/* Lapisan ilustrasi */}
      <motion.div style={{ scale }} className="absolute inset-0 origin-[50%_70%]">
        {layers.sky}
        <motion.div style={{ y: farY }} className="absolute inset-0">
          {layers.far}
        </motion.div>
        <motion.div style={{ y: midY }} className="absolute inset-0">
          {layers.mid}
        </motion.div>
        <motion.div style={{ y: nearY }} className="absolute inset-0">
          {layers.near}
        </motion.div>
      </motion.div>

      {/* Veil agar teks terbaca + gradasi bawah yang mengikat ke kanvas */}
      <div className="absolute inset-0 bg-canvas/20" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-canvas/45" />

      {/* Kartu contoh hasil tulisan: blog, Instagram, email, tagline */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: demoOpacity }}
        className="pointer-events-none absolute inset-0 z-[5] hidden xl:block">
        {t.floaters.map((f, i) => (
          <motion.div
            key={f.chip}
            style={{ y: floatY[i] }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.6 + i * 0.14, ease: EASE }}
            className={`absolute w-[210px] ${floatPos[i]}`}>
            <div className="relative rounded-xl border border-dashed border-hi-ink/25 bg-hi/92 p-3.5 text-hi-ink backdrop-blur-sm">
              <Kawung size={12} className="absolute right-2.5 top-2.5 text-hi-ink/35" />
              <span className="type-caption rounded-full bg-hi-ink/10 px-2 py-0.5 text-hi-sub">
                {f.chip}
              </span>
              <p className="mt-2 text-[13px] font-medium leading-[18px]">{f.title}</p>
              {f.lines.map((l) => (
                <p key={l} className="mt-1 text-[11.5px] leading-4 text-hi-sub">
                  {l}
                </p>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="relative z-10 flex flex-1 flex-col items-center px-4 pt-[10%] text-center sm:pt-[8%]">
        <motion.div style={{ y: textY, opacity: textOpacity }}>
          <h1 className="type-display mx-auto max-w-[min(100%,820px)] text-mineral">
            <SplitWords text={t.line1} delay={0.1} />
            <br />
            <SplitWords text={t.line2} delay={0.35} className="text-mineral/65" />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9, ease: EASE }}
            className="type-body mx-auto mt-6 max-w-[520px] text-mineral/70">
            {t.support}
          </motion.p>
        </motion.div>

        <motion.div
          style={{ y: demoY, opacity: demoOpacity }}
          className="mt-auto w-full pb-8 sm:pb-12">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.7, ease: EASE }}>
            <HeroDemo t={t} />
            <p className="type-caption mt-4 text-mineral/40">
              {t.illustration}
            </p>
          </motion.div>
        </motion.div>
      </div>

      <Kawung size={14} className="absolute left-5 top-5 z-10 text-mineral/40" />
      <Kawung size={14} className="absolute right-5 top-5 z-10 text-mineral/40 md:hidden" />

      {/* Pill demo kecil yang melayang, pengganti baris CTA besar */}
      <div className="absolute right-4 top-4 z-20 hidden gap-2 md:flex">
        <Link
          href={href("/gen-ai")}
          className="type-small rounded-full bg-kunyit px-4 py-1.5 font-medium text-kunyit-ink transition-opacity duration-300 hover:opacity-90">
          {cta.primary}
        </Link>
        <SignInButton>
          <button
            type="button"
            className="type-small rounded-full bg-canvas/70 px-4 py-1.5 text-mineral backdrop-blur-md transition-colors duration-300 hover:bg-canvas/90">
            {cta.secondary}
          </button>
        </SignInButton>
      </div>
    </section>
  );
}
