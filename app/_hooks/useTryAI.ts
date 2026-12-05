"use client";

import { useRef, useState } from "react";
import { useLanguage } from "@/app/_contexts/LanguageContext";

export const transactionTryAI = {
  en: {
    title: "Try AIGen for free",
    subtitle:
      "Type what you need and get a draft in seconds. No account required.",
    enterPrompt: "What do you want to write?",
    placeholder: "e.g. A friendly email asking a client for feedback…",
    generate: "Write it",
    generating: "Writing…",
    clear: "Clear",
    aiResponse: "Your draft",
    powered: "Like it? Pick a ready-made tool for blogs, captions, and emails.",
    loading: "Writing your draft…",
    error: "We couldn't write your draft right now. Please try again in a moment.",
  },
  id: {
    title: "Coba AIGen gratis",
    subtitle:
      "Ketik kebutuhan Anda dan dapatkan draf dalam hitungan detik. Tanpa akun.",
    enterPrompt: "Apa yang ingin Anda tulis?",
    placeholder: "mis. Email ramah untuk meminta masukan dari klien…",
    generate: "Tuliskan",
    generating: "Menulis…",
    clear: "Bersihkan",
    aiResponse: "Draf Anda",
    powered: "Suka hasilnya? Pilih alat siap pakai untuk blog, caption, dan email.",
    loading: "Menulis draf Anda…",
    error: "Draf Anda belum bisa dibuat saat ini. Coba lagi sebentar lagi.",
  },
} as const;

export function useTryAI() {
  const { language } = useLanguage();
  const languageRef = useRef(language);
  languageRef.current = language;
  const [response, setResponse] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [input, setInput] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setIsLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: input }),
      });

      const data = await res.json();
      if (!res.ok || !data.text) throw new Error("empty response");
      setResponse(data.text);
    } catch (error) {
      console.error("Error generating text:", error);
      // Beri tahu pengguna dengan bahasa yang ramah (bukan diam saja)
      setResponse(transactionTryAI[languageRef.current].error);
    } finally {
      setIsLoading(false);
      setInput("");
    }
  };

  const handleClear = () => {
    setResponse("");
    setInput("");
  };

  return {
    input,
    setInput,
    response,
    isLoading,
    handleSubmit,
    handleClear,
    t: transactionTryAI,
  };
}
