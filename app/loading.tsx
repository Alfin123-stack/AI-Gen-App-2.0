"use client";

import { motion, useReducedMotion } from "motion/react";
import { SpotArt } from "@/components/landing/illustrations";

export default function RootLoading() {
  const reduce = useReducedMotion();
  return (
    <div className="flex min-h-[calc(100svh-4rem)] flex-col items-center justify-center px-6 text-center">
      {/* Tetesan malam yang menetes pelan */}
      <motion.div
        animate={reduce ? undefined : { y: [0, 10, 0], scaleY: [1, 1.06, 1] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}>
        <SpotArt kind="drop" className="w-24" />
      </motion.div>
      <p className="type-small mt-6 text-muted-foreground">Loading…</p>
    </div>
  );
}
