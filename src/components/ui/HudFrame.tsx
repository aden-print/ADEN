import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface HudFrameProps {
  children: ReactNode;
  className?: string;
  accent?: "cyan" | "violet" | "blue" | "neutral";
  chamfer?: "none" | "sm" | "md" | "lg";
  label?: string;
  coords?: string;
}

const ACCENT_BORDER: Record<NonNullable<HudFrameProps["accent"]>, string> = {
  cyan: "border-cyan/25",
  violet: "border-violet/25",
  blue: "border-blue/25",
  neutral: "border-ice/15",
};

const ACCENT_BRACKET: Record<NonNullable<HudFrameProps["accent"]>, string> = {
  cyan: "border-cyan/75",
  violet: "border-violet/75",
  blue: "border-blue/75",
  neutral: "border-ice/40",
};

const CHAMFER_CLASS: Record<NonNullable<HudFrameProps["chamfer"]>, string> = {
  none: "",
  sm: "clip-hud-sm",
  md: "clip-hud",
  lg: "clip-hud-lg",
};

export function HudFrame({
  children,
  className,
  accent = "cyan",
  chamfer = "md",
  label,
  coords,
}: HudFrameProps) {
  const bracketColor = ACCENT_BRACKET[accent];

  return (
    <div
      className={cn(
        "relative bg-night/80 border backdrop-blur-sm",
        ACCENT_BORDER[accent],
        CHAMFER_CLASS[chamfer],
        className
      )}
    >
      {/* Corner brackets */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2",
          bracketColor
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-0 right-0 h-3 w-3 border-t-2 border-r-2",
          bracketColor
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2",
          bracketColor
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2",
          bracketColor
        )}
      />

      {(label || coords) && (
        <div className="flex items-center justify-between gap-4 px-4 pt-2.5 pb-1 text-[10px] font-mono tracking-[0.2em] uppercase text-ice/45">
          <span>{label ?? ""}</span>
          <span>{coords ?? ""}</span>
        </div>
      )}

      {children}
    </div>
  );
}
