"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";

import { siteConfig } from "@/content/site-copy";
import { useLanguage } from "@/lib/language-context";

export function NavBar() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  const { t } = useLanguage();
  const pathname = usePathname();
  const showCta = pathname !== siteConfig.funnelRoute;

  useMotionValueEvent(scrollY, "change", (latest) => {
    setVisible(latest > 80);
  });

  return (
    <motion.header
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: visible ? 0 : -64, opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-40 border-b border-[color:var(--line)] bg-[rgba(5,7,12,0.8)] backdrop-blur-md"
    >
      <div className="shell flex h-16 items-center justify-between pr-24 sm:pr-28">
        <Image
          src="/logo/aeza-new-logo.webp"
          alt={siteConfig.brandName}
          width={1264}
          height={298}
          priority
          className="h-6 w-auto sm:h-7"
        />
        {showCta ? (
          <Link
            href={siteConfig.signupBaseUrl}
            className="button-primary px-6 py-3 text-[0.8rem] sm:text-[0.95rem]"
          >
            {t("Забрать предложение\nTake the Offer")}
          </Link>
        ) : null}
      </div>
    </motion.header>
  );
}
