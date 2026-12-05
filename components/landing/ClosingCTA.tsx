"use client";

import Link from "next/link";
import { SignInButton } from "@clerk/nextjs";
import type { LandingCopy } from "@/app/_utils/landingCopy";
import Reveal, { SplitWords } from "@/components/ui/Reveal";
import { useLocalizedHref } from "@/app/_contexts/LanguageContext";

export default function ClosingCTA({ t }: { t: LandingCopy["closing"] }) {
  const href = useLocalizedHref();
  return (
    <section className="px-4 pb-24 pt-24 text-center sm:px-6 sm:pb-40 sm:pt-40">
      <Reveal className="mx-auto max-w-[1032px]">
        <h2 className="type-closing text-mineral">
          <SplitWords text={t.line1} />
          <br />
          <SplitWords text={t.line2} delay={0.25} className="text-mineral/65" />
        </h2>
        <p className="type-body mx-auto mt-8 max-w-[440px] text-mineral/70">
          {t.support}
        </p>
        <div className="mt-16 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href={href("/gen-ai")}
            className="type-button inline-flex h-10 items-center justify-center rounded-full bg-kunyit px-[30px] text-kunyit-ink transition-opacity duration-300 hover:opacity-90">
            {t.primary}
          </Link>
          <SignInButton>
            <button
              type="button"
              className="type-small text-subtle underline-offset-4 transition-colors duration-300 ease-batik hover:text-white hover:underline">
              {t.secondary}
            </button>
          </SignInButton>
        </div>
      </Reveal>
    </section>
  );
}
