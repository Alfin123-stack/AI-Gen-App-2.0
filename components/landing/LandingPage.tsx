"use client";

import { useLanguage } from "@/app/_contexts/LanguageContext";
import { landingCopy } from "@/app/_utils/landingCopy";
import Band, { Hairline } from "@/components/ui/Band";
import HeroStage from "@/components/landing/HeroStage";
import TemplateCarousel from "@/components/landing/TemplateCarousel";
import StatsTriptych from "@/components/landing/StatsTriptych";
import CoverageBars from "@/components/landing/CoverageBars";
import StatementBlock from "@/components/landing/StatementBlock";
import MeetPinned from "@/components/landing/MeetPinned";
import Chapters from "@/components/landing/Chapters";
import FeatureGrid from "@/components/landing/FeatureGrid";
import ClosingCTA from "@/components/landing/ClosingCTA";
import SiteFooter from "@/components/landing/SiteFooter";
import CantingThread from "@/components/landing/CantingThread";

export default function LandingPage() {
  const { language } = useLanguage();
  const t = landingCopy[language];

  return (
    <main className="mx-auto min-h-[calc(100svh-4rem)] max-w-[1920px] overflow-x-clip">
      <CantingThread />
      <HeroStage
        t={t.hero}
        cta={{ primary: t.closing.primary, secondary: t.closing.secondary }}
      />

      <div className="mt-2">
        <TemplateCarousel t={t.templates} />
      </div>
      <Hairline />
      <StatsTriptych t={t.stats} />

      {/* Band 1: bukti hasil (bar cakupan) + pernyataan besar */}
      <Band>
        <CoverageBars t={t.coverage} />
        <Hairline />
        <StatementBlock t={t.statement} />
      </Band>

      {/* Band 2: pinned "Meet", bab-bab cara kerja, dan grid teknis */}
      <Band tone="lift">
        <MeetPinned t={t.meet} />
        <Chapters t={t.chapters} />
        <Hairline />
        <FeatureGrid t={t.features} />
      </Band>

      <ClosingCTA t={t.closing} />
      <SiteFooter t={t.footer} />
    </main>
  );
}
