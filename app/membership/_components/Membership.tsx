"use client";

import { Crown, XCircle } from "lucide-react";
import { Toaster } from "react-hot-toast";
import PlanCard from "@/components/plan-card/PlanCard"; // 👉 pakai versi kamu yang super lengkap
import { useLanguage } from "@/app/_contexts/LanguageContext";

const translations = {
  en: {
    headerTitle: "Choose Your Membership",
    headerSubtitle:
      "Start free. Go Pro when you want to write without limits. You can change your plan at any time.",
    freeTitle: "Free Membership",
    freeDesc: "Try every tool and see how much time it saves you.",
    freeFeatures: [
      { text: "1,000 free words to try every tool", included: true },
      { text: "All writing tools", included: true },
      { text: "Drafts saved in your history", included: true },
      { text: "Unlimited words", included: false },
    ],
    freeBtn: "Current Plan",
    monthlyTitle: "Monthly Membership",
    monthlyDesc: "Write as much as you want, every month.",
    monthlyFeatures: [
      { text: "Unlimited words", included: true },
      { text: "All writing tools", included: true },
      { text: "Drafts saved in your history", included: true },
      { text: "Priority support", included: true },
    ],
    monthlyBtn: "$9.99 / month",
  },
  id: {
    headerTitle: "Pilih Keanggotaan Anda",
    headerSubtitle:
      "Mulai gratis. Pilih Pro saat Anda ingin menulis tanpa batas. Paket bisa diubah kapan saja.",
    freeTitle: "Keanggotaan Gratis",
    freeDesc: "Coba semua alat dan lihat seberapa banyak waktu yang Anda hemat.",
    freeFeatures: [
      { text: "1.000 kata gratis untuk mencoba semua alat", included: true },
      { text: "Semua alat menulis", included: true },
      { text: "Draf tersimpan di riwayat Anda", included: true },
      { text: "Kata tanpa batas", included: false },
    ],
    freeBtn: "Paket Saat Ini",
    monthlyTitle: "Keanggotaan Bulanan",
    monthlyDesc: "Menulis sebanyak yang Anda mau, setiap bulan.",
    monthlyFeatures: [
      { text: "Kata tanpa batas", included: true },
      { text: "Semua alat menulis", included: true },
      { text: "Draf tersimpan di riwayat Anda", included: true },
      { text: "Dukungan prioritas", included: true },
    ],
    monthlyBtn: "Rp 150.000 / bulan",
  },
};

export default function Membership() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <div className="max-w-5xl mx-auto py-10 sm:py-16 px-4 sm:px-6">
      <Toaster />

      {/* Header */}
      <div className="text-center mb-14">
        <h1 className="text-3xl sm:text-4xl font-normal text-card-foreground">
          {t.headerTitle}
        </h1>
        <p className="mt-3 text-lg text-muted-foreground max-w-2xl mx-auto">
          {t.headerSubtitle}
        </p>
      </div>

      {/* Plans */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Free Plan */}
        <PlanCard
          title={t.freeTitle}
          description={t.freeDesc}
          icon={<XCircle className="w-8 h-8 text-muted-foreground" />}
          features={t.freeFeatures}
          isActive={true}
          disable
          text={t.freeBtn}
        />

        {/* Monthly Plan */}
        <PlanCard
          title={t.monthlyTitle}
          description={t.monthlyDesc}
          icon={<Crown className="w-8 h-8 text-yellow-500" />}
          features={t.monthlyFeatures}
          isPro
          highlighted
          text={t.monthlyBtn}
        />
      </div>
    </div>
  );
}
