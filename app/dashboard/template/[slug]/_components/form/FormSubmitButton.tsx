"use client";

import { Loader2Icon } from "lucide-react";
import { useLanguage } from "@/app/_contexts/LanguageContext";

interface FormSubmitButtonProps {
  loading: boolean;
}

export default function FormSubmitButton({ loading }: FormSubmitButtonProps) {
  const { language } = useLanguage();
  const label = language === "id" ? "Tuliskan" : "Write it";
  const busy = language === "id" ? "Sedang menulis" : "Writing";

  return (
    <button
      type="submit"
      disabled={loading}
      aria-busy={loading}
      className="mt-8 flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-kunyit px-4 py-3 type-button text-kunyit-ink transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60">
      {loading ? (
        <>
          <Loader2Icon className="size-4 animate-spin" />
          <span className="sr-only">{busy}</span>
        </>
      ) : (
        label
      )}
    </button>
  );
}
