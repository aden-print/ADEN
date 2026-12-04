"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface NeonButtonProps {
  children: ReactNode;
  href?: string | null;
  onClick?: () => void;
  variant?: "cyan" | "violet" | "ghost";
  disabled?: boolean;
  external?: boolean;
  className?: string;
  ariaLabel?: string;
  type?: "button" | "submit" | "reset";
}

export function NeonButton({
  children,
  href,
  onClick,
  variant = "cyan",
  disabled = false,
  external = false,
  className,
  ariaLabel,
  type = "button",
}: NeonButtonProps) {
  const baseStyles = cn(
    "group relative inline-flex items-center justify-center gap-2.5 px-6 py-3",
    "font-mono text-xs font-medium tracking-[0.18em] uppercase",
    "clip-hud-sm transition-transform duration-200 will-change-transform",
    "focus-visible:outline-none",
    disabled
      ? "cursor-not-allowed border border-ice/15 bg-steel/40 text-ice/35"
      : variant === "cyan"
        ? "border border-cyan/60 bg-night/90 text-cyan hover:border-cyan hover:bg-cyan/10 active:scale-[0.98]"
        : variant === "violet"
          ? "border border-violet/60 bg-night/90 text-violet hover:border-violet hover:bg-violet/10 active:scale-[0.98]"
          : "border border-ice/20 bg-night/60 text-ice/80 hover:border-cyan/50 hover:text-cyan active:scale-[0.98]",
    className
  );

  const innerContent = (
    <>
      {/* Subtle shimmer sweep on hover */}
      {!disabled && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-500 group-hover:translate-x-full"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2.5">
        {children}
      </span>
    </>
  );

  if (href && !disabled) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        aria-label={ariaLabel}
        className={baseStyles}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      aria-disabled={disabled || undefined}
      aria-label={ariaLabel}
      className={baseStyles}
    >
      {innerContent}
    </button>
  );
}
