"use client";

import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function CustomCursor() {
  const isFinePointer = useMediaQuery("(pointer: fine) and (hover: hover)");
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const cursorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isFinePointer || reducedMotion) return;

    let rafId = 0;
    let targetX = -100;
    let targetY = -100;

    const updatePosition = () => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      }
      rafId = 0;
    };

    const handleMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest("a, button, input, [role='button']")
      );
      setIsInteractive(interactive);

      if (!rafId) {
        rafId = requestAnimationFrame(updatePosition);
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [isFinePointer, reducedMotion]);

  if (!isFinePointer || reducedMotion || !visible) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 -translate-x-1/2 -translate-y-1/2 will-change-transform"
    >
      <div
        className={`flex items-center justify-center rounded-full border transition-[width,height,border-color] duration-150 ${
          isInteractive
            ? "h-8 w-8 border-violet/80 bg-violet/10"
            : "h-5 w-5 border-cyan/70"
        }`}
      >
        <span className="h-1 w-1 rounded-full bg-cyan" />
      </div>
    </div>
  );
}
