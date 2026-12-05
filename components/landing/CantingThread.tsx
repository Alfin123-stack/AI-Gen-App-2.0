"use client";

import { motion, useReducedMotion, useScroll } from "motion/react";

/**
 * Garis "canting" di tepi kanan layar: gelombang tipis yang tergambar
 * mengikuti progres scroll halaman (seperti lilin malam ditulis di kain).
 * Hanya dekoratif; disembunyikan di layar kecil.
 */
const WAVE = (() => {
  let d = "M12,0";
  for (let i = 0; i < 20; i++) {
    const cx = 12 + (i % 2 === 0 ? 8 : -8);
    d += ` Q${cx},${i * 50 + 25} 12,${(i + 1) * 50}`;
  }
  return d;
})();

export default function CantingThread() {
  const { scrollYProgress } = useScroll();
  const reduce = useReducedMotion();
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-6 right-1.5 top-20 z-40 hidden w-6 xl:block">
      <svg viewBox="0 0 24 1000" preserveAspectRatio="none" className="h-full w-full">
        <path d={WAVE} fill="none" stroke="var(--edge)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        <motion.path
          d={WAVE}
          fill="none"
          stroke="var(--kunyit)"
          strokeWidth="2"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          style={{ pathLength: reduce ? 1 : scrollYProgress }}
        />
      </svg>
    </div>
  );
}
