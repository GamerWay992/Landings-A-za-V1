"use client";

import type { ButtonHTMLAttributes } from "react";

import { useLanguage } from "@/lib/language-context";

type LanguageToggleProps = {
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export function LanguageToggle({
  className,
  ...props
}: LanguageToggleProps) {
  const { lang, toggleLang } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLang}
      className={[
        "flex items-center rounded-full border border-[rgba(148,163,184,0.18)] bg-[rgba(9,14,24,0.72)] p-1 text-xs font-medium tracking-wide backdrop-blur-sm transition hover:border-[rgba(148,163,184,0.3)]",
        className ?? "",
      ].join(" ")}
      aria-label={lang === "ru" ? "Switch to English" : "Переключить на русский"}
      {...props}
    >
      <span
        className={[
          "rounded-full px-2.5 py-1 transition-colors duration-200",
          lang === "ru"
            ? "bg-[color:var(--brand)] text-white"
            : "text-[rgba(148,163,184,0.6)] hover:text-[rgba(148,163,184,0.9)]",
        ].join(" ")}
      >
        RU
      </span>
      <span
        className={[
          "rounded-full px-2.5 py-1 transition-colors duration-200",
          lang === "en"
            ? "bg-[color:var(--brand)] text-white"
            : "text-[rgba(148,163,184,0.6)] hover:text-[rgba(148,163,184,0.9)]",
        ].join(" ")}
      >
        EN
      </span>
    </button>
  );
}
