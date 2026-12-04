"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface GlitchTextProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "span" | "div";
  enableAmbient?: boolean;
}

/**
 * Controlled glitch effect:
 * - Plays a crisp 420ms entrance glitch on mount.
 * - Optionally triggers a very subtle, rare micro-glitch every ~9s (never constant).
 * - Completely disabled when `prefers-reduced-motion` is active.
 */
export function GlitchText({
  text,
  className,
  as: Component = "span",
  enableAmbient = false,
}: GlitchTextProps) {
  const reducedMotion = useReducedMotion();
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;

    const startTimer = setTimeout(() => {
      setIsGlitching(true);
    }, 120);

    const stopTimer = setTimeout(() => {
      setIsGlitching(false);
    }, 580);

    let intervalId: ReturnType<typeof setInterval> | undefined;
    let ambientStopId: ReturnType<typeof setTimeout> | undefined;

    if (enableAmbient) {
      intervalId = setInterval(() => {
        setIsGlitching(true);
        ambientStopId = setTimeout(() => setIsGlitching(false), 260);
      }, 9500);
    }

    return () => {
      clearTimeout(startTimer);
      clearTimeout(stopTimer);
      if (intervalId) clearInterval(intervalId);
      if (ambientStopId) clearTimeout(ambientStopId);
    };
  }, [reducedMotion, enableAmbient]);

  return (
    <Component className={cn("relative inline-block", className)}>
      <span className="relative z-10">{text}</span>

      {!reducedMotion && isGlitching && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 text-cyan select-none"
            style={{
              clipPath: "inset(14% 0 54% 0)",
              animation: "glitch-slice-a 0.35s steps(2, end) forwards",
            }}
          >
            {text}
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 text-violet select-none"
            style={{
              clipPath: "inset(58% 0 12% 0)",
              animation: "glitch-slice-b 0.35s steps(2, end) forwards",
            }}
          >
            {text}
          </span>
        </>
      )}
    </Component>
  );
}
