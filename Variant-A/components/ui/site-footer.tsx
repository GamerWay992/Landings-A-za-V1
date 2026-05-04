"use client";

import { useLanguage } from "@/lib/language-context";

export function SiteFooter() {
  const { lang, t } = useLanguage();
  const termsHref =
    lang === "ru"
      ? "https://aeza.net/legal/ru/terms.pdf"
      : "https://aeza.net/legal/en/terms.pdf";
  const privacyHref =
    lang === "ru"
      ? "https://aeza.net/legal/ru/privacy.pdf"
      : "https://aeza.net/legal/en/privacy.pdf";

  return (
    <footer className="border-t border-[color:var(--line)] bg-[rgba(5,7,12,0.86)]">
      <div className="shell flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between sm:py-6">
        {/* Юридический блок лучше держать в одном месте.
            Если компания сменит юрлицо/год/ссылки, править нужно только этот компонент. */}
        <p className="copy-soft text-xs leading-6 sm:text-sm">
          © 2026 Aeza International Ltd
        </p>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs leading-6 sm:text-sm">
          <a
            href={termsHref}
            target="_blank"
            rel="noreferrer"
            className="text-[color:var(--ink)] transition hover:text-[color:var(--brand)]"
          >
            {t("Условия использования\nTerms of use")}
          </a>

          <span className="copy-soft" aria-hidden="true">
            ·
          </span>

          <a
            href={privacyHref}
            target="_blank"
            rel="noreferrer"
            className="text-[color:var(--ink)] transition hover:text-[color:var(--brand)]"
          >
            {t("Политика конфиденциальности\nPrivacy policy")}
          </a>
        </div>
      </div>
    </footer>
  );
}
