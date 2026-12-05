"use client";

import { Fragment, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE } from "@/lib/motion";

/**
 * Kemunculan elemen saat masuk viewport. Dibedakan dari fade-up biasa:
 * elemen "diletakkan" dengan sedikit miring (tilt) lalu menegak, sekali saja.
 * Hanya fade jika pengguna memilih reduced motion.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 28,
  tilt = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  tilt?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y, rotate: reduce ? 0 : tilt }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1, delay, ease: EASE }}>
      {children}
    </motion.div>
  );
}

/** Wrapper stagger: anak-anaknya memakai <RevealItem /> */
export function RevealGroup({
  children,
  className,
  stagger = 0.1,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      variants={{ show: { transition: { staggerChildren: stagger } } }}>
      {children}
    </motion.div>
  );
}

export function RevealItem({
  children,
  className,
  tilt = 0,
}: {
  children: ReactNode;
  className?: string;
  tilt?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: reduce ? 0 : 28, rotate: reduce ? 0 : tilt },
        show: { opacity: 1, y: 0, rotate: 0, transition: { duration: 1, ease: EASE } },
      }}>
      {children}
    </motion.div>
  );
}

/**
 * Judul yang "tertulis": setiap kata naik dari balik garis. Kata/frasa yang
 * dibungkus *tanda bintang* mendapat sorotan kunyit yang tergores kiri→kanan.
 */
export function SplitWords({
  text,
  className,
  delay = 0,
  stagger = 0.05,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const reduce = useReducedMotion();
  const words: { w: string; mark: boolean }[] = [];
  text
    .split(/(\*[^*]+\*)/g)
    .filter(Boolean)
    .forEach((seg) => {
      const mark = seg.startsWith("*") && seg.endsWith("*");
      (mark ? seg.slice(1, -1) : seg)
        .split(/\s+/)
        .filter(Boolean)
        .forEach((w) => words.push({ w, mark }));
    });

  return (
    <motion.span
      className={className}
      aria-label={text.replace(/\*/g, "")}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      variants={{ show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}>
      {words.map(({ w, mark }, i) => (
        <Fragment key={i}>
          <span
            aria-hidden="true"
            className="inline-block overflow-hidden pb-[0.14em] align-bottom -mb-[0.14em]">
            <motion.span
              className="relative inline-block isolate"
              variants={{
                hidden: { y: reduce ? 0 : "108%", opacity: reduce ? 0 : 1 },
                show: { y: 0, opacity: 1, transition: { duration: 0.95, ease: EASE } },
              }}>
              {mark && (
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-x-[-0.05em] bottom-[0.04em] -z-10 h-[0.3em] origin-left rounded-[2px] bg-kunyit/55"
                  variants={{
                    hidden: { scaleX: 0 },
                    show: {
                      scaleX: 1,
                      transition: { duration: 0.9, delay: 0.45 + i * 0.02, ease: EASE },
                    },
                  }}
                />
              )}
              {w}
            </motion.span>
          </span>{" "}
        </Fragment>
      ))}
    </motion.span>
  );
}
