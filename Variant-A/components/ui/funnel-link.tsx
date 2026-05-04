import Link from "next/link";
import type { ReactNode } from "react";

type FunnelLinkProps = {
  children: ReactNode;
  href: string;
  className?: string;
};

export function FunnelLink({ children, href, className }: FunnelLinkProps) {
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
