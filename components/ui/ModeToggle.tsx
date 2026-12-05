"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

/** Tab kecil pengganti tema: matahari (light) / bulan (dark). */
export default function ModeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme === "dark";
  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      // Label netral sebelum mount agar HTML server dan client sama (tema belum diketahui di server)
      aria-label={
        !mounted
          ? "Toggle theme"
          : isDark
            ? "Switch to light theme"
            : "Switch to dark theme"
      }
      className="flex size-8 shrink-0 items-center justify-center rounded-[4px] bg-mineral/[0.06] text-mineral backdrop-blur-[6px] transition-colors duration-300 hover:bg-mineral/12">
      {/* Placeholder netral sebelum mounted agar tidak mismatch hidrasi */}
      {!mounted ? (
        <span className="size-4" />
      ) : isDark ? (
        <Sun className="size-4" />
      ) : (
        <Moon className="size-4" />
      )}
    </button>
  );
}
