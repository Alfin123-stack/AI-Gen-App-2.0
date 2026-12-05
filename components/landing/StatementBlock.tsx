"use client";

import { Quote } from "lucide-react";
import type { LandingCopy } from "@/app/_utils/landingCopy";
import CurlMark from "@/components/ui/CurlMark";
import Reveal, { SplitWords } from "@/components/ui/Reveal";

/**
 * Blok kutipan besar berisi pernyataan produk (tanpa tokoh atau klien fiktif).
 */
export default function StatementBlock({ t }: { t: LandingCopy["statement"] }) {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-28 text-center">
      <Reveal className="mx-auto flex max-w-[1032px] flex-col items-center">
        <span className="flex size-8 items-center justify-center rounded-full bg-chip text-mineral/80">
          <Quote className="size-3.5" />
        </span>
        <span className="type-caption mt-4 text-mineral/60">{t.caption}</span>
        <p className="type-quote mx-auto mt-6 max-w-[920px] text-mineral">
          <SplitWords text={t.quote} />
        </p>
        <span className="mt-8 flex size-8 items-center justify-center rounded-full bg-chip text-mineral">
          <CurlMark size={16} />
        </span>
        <p className="type-small mt-3 text-mineral">{t.name}</p>
        <p className="type-small text-subtle">{t.role}</p>
      </Reveal>
    </section>
  );
}
