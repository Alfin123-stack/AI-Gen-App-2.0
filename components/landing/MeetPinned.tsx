"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import type { LandingCopy } from "@/app/_utils/landingCopy";
import CurlMark from "@/components/ui/CurlMark";

/**
 * Bagian "pinned": teks raksasa redup di latar, simbol berputar mengikuti
 * scroll, lalu pernyataan dan orbit stack muncul sebelum bagian berikutnya
 * naik menutupinya.
 */
export default function MeetPinned({ t }: { t: LandingCopy["meet"] }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const m = reduce ? 0 : 1;

  const { scrollYProgress: p } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // gulungan awan "ditulis" mengikuti scroll, lalu sedikit berputar
  const draw = useTransform(p, [0.02, 0.5], [reduce ? 1 : 0, 1]);
  const rotate = useTransform(p, [0, 1], [0, 40 * m]);
  const markScale = useTransform(p, [0, 0.45, 1], [0.7, 1, 0.82]);
  const ghostY = useTransform(p, [0, 1], [40 * m, -60 * m]);
  const ghostOpacity = useTransform(p, [0, 0.2, 0.7, 1], [0, 0.1, 0.1, 0.03]);
  const copyOpacity = useTransform(p, [0.45, 0.65], [0, 1]);
  const copyY = useTransform(p, [0.45, 0.65], [30 * m, 0]);
  const orbitOpacity = useTransform(p, [0.3, 0.55], [0, 1]);
  const orbitScale = useTransform(p, [0.3, 0.6], [0.4, 1]);

  return (
    <section ref={ref} className="relative h-[240vh]">
      {/*
        Dua zona yang tidak bisa saling menimpa:
        baris 1 = simbol + orbit (radius dibatasi tinggi zona ini lewat container units),
        baris 2 = kalimat pernyataan.
      */}
      <div className="sticky top-0 grid h-svh grid-rows-[minmax(0,1fr)_auto] overflow-hidden">
        {/* Teks raksasa redup di latar */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
          <motion.p
            aria-hidden="true"
            style={{ y: ghostY, opacity: ghostOpacity }}
            className="whitespace-nowrap text-[clamp(64px,17vw,260px)] font-normal leading-none tracking-[-0.04em] text-mineral [font-family:var(--font-display)]">
            {t.ghost}
          </motion.p>
        </div>

        {/* Zona 1: simbol di tengah dan chip pengguna mengorbit di sekelilingnya */}
        <div className="relative min-h-0 [container-type:size]">
          <motion.div
            aria-hidden="true"
            style={{ opacity: orbitOpacity, scale: orbitScale }}
            className="absolute left-1/2 top-1/2 size-0 [--r:max(96px,min(34cqw,calc(50cqh_-_30px)))] [@media(max-height:520px)]:hidden">
            <div className="absolute size-0 animate-[spin_80s_linear_infinite]">
              {t.orbit.map((name, i) => {
                const a = (360 / t.orbit.length) * i;
                return (
                  <div
                    key={name}
                    className="absolute size-0"
                    style={{ transform: `rotate(${a}deg) translateX(var(--r))` }}>
                    <div
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                      style={{ transform: `rotate(${-a}deg)` }}>
                      <div className="animate-[spin_80s_linear_infinite_reverse]">
                        <span className="type-caption block whitespace-nowrap rounded-full border border-mineral/15 bg-chip px-3 py-1.5 text-mineral/85">
                          {name}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            style={{ rotate, scale: markScale }}
            className="absolute left-1/2 top-1/2 -ml-12 -mt-12 z-10 flex size-24 items-center justify-center text-kunyit-text sm:-ml-14 sm:-mt-14 sm:size-28">
            <CurlMark size={112} draw={draw} className="size-full" />
          </motion.div>
        </div>

        {/* Zona 2: pernyataan */}
        <motion.div
          style={{ opacity: copyOpacity, y: copyY }}
          className="relative z-10 px-4 pb-[max(2rem,9svh)] pt-2 text-center sm:px-6">
          <span className="type-caption text-faint">{t.kicker}</span>
          <p className="type-quote mx-auto mt-4 max-w-[760px] text-mineral">
            {t.title}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
