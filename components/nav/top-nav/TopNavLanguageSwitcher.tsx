"use client";

import { useLanguage } from "@/app/_contexts/LanguageContext";

/** Dua tab kecil EN / ID (menggantikan dropdown bendera). */
export default function TopNavLanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language"
      className="flex items-center gap-px rounded-[4px] bg-mineral/[0.04] p-0.5 backdrop-blur-[6px]">
      {(["en", "id"] as const).map((l) => (
        <button
          key={l}
          type="button"
          aria-pressed={language === l}
          onClick={() => setLanguage(l)}
          className={`type-caption h-7 rounded-[3px] px-2 transition-colors duration-300 ease-batik ${
            language === l
              ? "bg-mineral/15 text-mineral"
              : "text-subtle hover:text-mineral"
          }`}>
          {l}
        </button>
      ))}
    </div>
  );
}
