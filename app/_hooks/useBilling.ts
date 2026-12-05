import { useCredit } from "@/app/_contexts/CreditContext";
import { useLanguage } from "@/app/_contexts/LanguageContext";
import { createCustomerPortalSession } from "@/app/_services/stripeService";

const translations = {
  en: {
    title: "Billing",
    subtitle: "Manage your subscription, payment methods, and invoices",

    freePlan: "Free Plan",
    proPlan: "Pro Plan",
    freeDesc: "Everything you need to try AIGen.",
    proDesc: "For people who write every week.",

    freeCurrent: "You are currently on the Free plan.",
    proCurrent: "You are currently subscribed to the Pro plan.",

    manage: "Manage Subscription",
    upgrade: "Upgrade to Pro",
    currentPlan: "Current Plan",
    notActive: "Not Active",

    freeFeatures: [
      { text: "1,000 free words to try every tool", included: true },
      { text: "All writing tools", included: true },
      { text: "Drafts saved in your history", included: true },
      { text: "Unlimited words", included: false },
    ],

    proFeatures: [
      { text: "Unlimited words", included: true },
      { text: "All writing tools", included: true },
      { text: "Drafts saved in your history", included: true },
      { text: "Priority support", included: true },
    ],
  },

  id: {
    title: "Tagihan",
    subtitle: "Kelola langganan Anda, metode pembayaran, dan faktur",

    freePlan: "Paket Gratis",
    proPlan: "Paket Pro",
    freeDesc: "Semua yang Anda butuhkan untuk mencoba AIGen.",
    proDesc: "Untuk Anda yang menulis setiap minggu.",

    freeCurrent: "Anda sedang menggunakan Paket Gratis.",
    proCurrent: "Anda berlangganan Paket Pro.",

    manage: "Kelola Langganan",
    upgrade: "Upgrade ke Pro",
    currentPlan: "Paket Saat Ini",
    notActive: "Tidak Aktif",

    freeFeatures: [
      { text: "1.000 kata gratis untuk mencoba semua alat", included: true },
      { text: "Semua alat menulis", included: true },
      { text: "Draf tersimpan di riwayat Anda", included: true },
      { text: "Kata tanpa batas", included: false },
    ],

    proFeatures: [
      { text: "Kata tanpa batas", included: true },
      { text: "Semua alat menulis", included: true },
      { text: "Draf tersimpan di riwayat Anda", included: true },
      { text: "Dukungan prioritas", included: true },
    ],
  },
};

export function useBilling() {
  const { subscribing } = useCredit();
  const { language } = useLanguage();
  const t = translations[language];

  const handlePortalClick = async () => {
    try {
      const response = await createCustomerPortalSession();
      if (response) {
        window.location.href = response;
      } else {
        console.error("Stripe portal session URL is null.");
      }
    } catch (err) {
      console.error("Failed to create portal session:", err);
    }
  };

  return { subscribing, t, handlePortalClick };
}
