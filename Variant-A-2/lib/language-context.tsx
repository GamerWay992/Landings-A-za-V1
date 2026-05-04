"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type Lang = "ru" | "en";

type LanguageContextValue = {
  lang: Lang;
  toggleLang: () => void;
  t: (str: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("ru");

  const toggleLang = () => setLang((l) => (l === "ru" ? "en" : "ru"));

  const t = (str: string): string => {
    const idx = str.indexOf("\n");
    if (idx === -1) return str;
    return lang === "ru" ? str.slice(0, idx) : str.slice(idx + 1);
  };

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
}
