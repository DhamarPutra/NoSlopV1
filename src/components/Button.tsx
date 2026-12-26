import type { ButtonHTMLAttributes } from "react";
import { LuLoaderCircle } from "react-icons/lu";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "outline";
  loading?: boolean;
};

const base =
  "inline-flex items-center justify-center gap-2 font-body font-semibold uppercase tracking-[0.04em] leading-none rounded-md transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60";

const styles = {
  primary: "h-12 px-6 bg-accent text-surface hover:bg-accent-hover",
  outline: "h-11 px-6 border border-accent text-accent hover:bg-bg-tint",
} as const;

export function buttonClass(variant: "primary" | "outline" = "primary", extra = "") {
  return `${base} ${styles[variant]} ${extra}`;
}

export default function Button({
  variant = "primary",
  loading = false,
  disabled,
  className = "",
  children,
  ...rest
}: Props) {
  return (
    <button
      type="button"
      className={buttonClass(variant, className)}
      disabled={disabled ?? loading}
      {...rest}
    >
      {loading && <LuLoaderCircle aria-hidden="true" className="size-4 animate-spin" />}
      <span>{children}</span>
    </button>
  );
}
