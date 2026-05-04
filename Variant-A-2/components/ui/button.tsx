import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";

type SharedButtonProps = {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "secondary";
  fullWidth?: boolean;
};

type ButtonLinkProps = SharedButtonProps & {
  href: string;
};

type ButtonProps = SharedButtonProps & {
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
};

function getButtonClassName(
  variant: SharedButtonProps["variant"] = "primary",
  fullWidth?: boolean,
  className?: string,
) {
  const styles = variant === "primary" ? "button-primary" : "button-secondary";

  return [styles, fullWidth ? "w-full" : "", className].filter(Boolean).join(" ");
}

export function ButtonLink({
  href,
  children,
  className,
  variant = "primary",
  fullWidth,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={getButtonClassName(variant, fullWidth, className)}
    >
      {children}
    </Link>
  );
}

export function Button({
  children,
  className,
  variant = "primary",
  fullWidth,
  type = "button",
  disabled,
  onClick,
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={getButtonClassName(variant, fullWidth, className)}
    >
      {children}
    </button>
  );
}
