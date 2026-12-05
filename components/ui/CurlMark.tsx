"use client";

import { motion, type MotionValue } from "motion/react";

/**
 * Simbol AIGen: gulungan awan (curl) gaya mega mendung yang disederhanakan,
 * dengan setetes malam di pusatnya. Jika `draw` diberikan, garis "ditulis"
 * mengikuti nilai 0→1 (dipakai pada bagian pinned).
 */
export default function CurlMark({
  className,
  size = 20,
  draw,
}: {
  className?: string;
  size?: number;
  draw?: MotionValue<number>;
}) {
  const d =
    "M12 3.2C17.2 3.2 20.8 7 20.8 12C20.8 16.6 17.4 19.8 13.4 19.8C9.9 19.8 7.4 17.4 7.4 14.2C7.4 11.6 9.4 9.6 12 9.6C14.1 9.6 15.7 11.1 15.7 13";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}>
      {draw ? (
        <motion.path
          d={d}
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          style={{ pathLength: draw }}
        />
      ) : (
        <path d={d} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      )}
      <circle cx="15.7" cy="13.6" r="1.7" fill="currentColor" />
    </svg>
  );
}
