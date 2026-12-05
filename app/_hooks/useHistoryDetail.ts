"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { getQueryById } from "@/app/_services/mongoService";
import { useLanguage } from "../_contexts/LanguageContext";
import { Query } from "@/lib/types";

const translations = {
  en: {
    notFoundTitle: "Draft not found",
    notFoundDesc:
      "This draft may have been deleted, or the link is incorrect.",
    back: "Back",
    backToHistory: "Back to History",
    query: "Your input",
    result: "Your draft",
    copied: "Copied",
    copy: "Copy",
    loading: "Loading your draft...",
  },
  id: {
    notFoundTitle: "Draf tidak ditemukan",
    notFoundDesc: "Draf ini mungkin sudah dihapus, atau tautannya salah.",
    back: "Kembali",
    backToHistory: "Kembali ke Riwayat",
    query: "Masukan Anda",
    result: "Draf Anda",
    copied: "Tersalin",
    copy: "Salin",
    loading: "Memuat draf Anda...",
  },
};

export function useHistoryDetail(id: string) {
  const [query, setQuery] = useState<Query | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
   const { language } = useLanguage();

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await getQueryById(id);
        setQuery(res.data ?? null);
      } finally {
        setLoading(false);
      }
    }

    fetchData();

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [id]);

  const handleCopy = useCallback(async () => {
    if (!query?.content) return;
    await navigator.clipboard.writeText(query.content);
    setCopied(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setCopied(false), 2000);
  }, [query]);

  const t = translations[language];
  return { query, loading, copied, handleCopy, translations,t };
}
