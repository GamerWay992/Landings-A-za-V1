import type { Metadata } from "next";
import { IBM_Plex_Mono, Manrope } from "next/font/google";
import type { ReactNode } from "react";

import "./globals.css";
import { LanguageProvider } from "@/lib/language-context";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { NavBar } from "@/components/ui/nav-bar";
import { LanguageToggle } from "@/components/ui/language-toggle";
import { SiteFooter } from "@/components/ui/site-footer";
import { ScrollToTopButton } from "@/components/ui/scroll-to-top";

// Глобальный layout подключает только общие оболочки сайта.
// Любые интеграции домена, cookie-banner, GTM/Meta Pixel, chat widget и т.д.
// безопаснее всего добавлять здесь, а не размазывать по секциям страницы.

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AÉZA Funnel",
  description:
    "A focused two-page conversion funnel for testing AÉZA infrastructure before account creation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <LanguageProvider>
          <ScrollProgress />
          <div className="fixed right-4 top-4 z-50 sm:right-6 sm:top-5">
            <LanguageToggle />
          </div>
          <NavBar />
          {children}
          <SiteFooter />
          <ScrollToTopButton />
        </LanguageProvider>
      </body>
    </html>
  );
}
