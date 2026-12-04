"use client";

import { useRef, useState, type MouseEvent } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Lock } from "lucide-react";
import { siteConfig, type SocialItem } from "@/config/site";
import { copy } from "@/config/copy";
import { getSafeHref, cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { BrandIcon } from "@/components/icons/BrandIcon";

function SocialButtonCard({
  item,
  index,
}: {
  item: SocialItem;
  index: number;
}) {
  const reducedMotion = useReducedMotion();
  const isFinePointer = useMediaQuery("(pointer: fine)");
  const cardWrapRef = useRef<HTMLDivElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const [ripple, setRipple] = useState<{ x: number; y: number; key: number } | null>(
    null
  );

  const safeHref = getSafeHref(item.url, item.isConfigured);
  const isConfigured = Boolean(safeHref);

  // Zero-rerender 3D tilt + spotlight via refs on desktop fine pointers
  const handlePointerMove = (e: MouseEvent<HTMLElement>) => {
    if (reducedMotion || !isFinePointer) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;

    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = "1";
      spotlightRef.current.style.background = `radial-gradient(260px circle at ${xPct.toFixed(1)}% ${yPct.toFixed(1)}%, ${item.accent}36, transparent 70%)`;
    }

    if (cardWrapRef.current) {
      const rx = (((yPct - 50) / 50) * -6).toFixed(2);
      const ry = (((xPct - 50) / 50) * 7).toFixed(2);
      const mx = (((xPct - 50) / 50) * 4).toFixed(2);
      const my = (((yPct - 50) / 50) * 3).toFixed(2);
      cardWrapRef.current.style.transform = `perspective(850px) translate3d(${mx}px, ${my}px, 0) rotateX(${rx}deg) rotateY(${ry}deg)`;
    }
  };

  const handleLeave = () => {
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = "0.25";
    }
    if (cardWrapRef.current) {
      cardWrapRef.current.style.transform =
        "perspective(850px) translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg)";
    }
  };

  const triggerInteraction = (e: MouseEvent<HTMLElement>) => {
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      try {
        navigator.vibrate(14);
      } catch {
        // Ignore if blocked
      }
    }
    if (!reducedMotion) {
      const rect = e.currentTarget.getBoundingClientRect();
      setRipple({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        key: Date.now(),
      });
    }
  };

  const inner = (
    <>
      {!reducedMotion && (
        <div
          ref={spotlightRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: 0.25,
            background: `radial-gradient(260px circle at 50% 50%, ${item.accent}36, transparent 70%)`,
          }}
        />
      )}

      {ripple && !reducedMotion && (
        <span
          key={ripple.key}
          aria-hidden="true"
          className="pointer-events-none absolute h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            left: ripple.x,
            top: ripple.y,
            backgroundColor: `${item.accent}48`,
            animation: "ripple-burst 0.55s ease-out forwards",
          }}
        />
      )}

      {!reducedMotion && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/14 to-transparent transition-transform duration-700 group-hover:translate-x-full"
        />
      )}

      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-[1.5px] opacity-90"
        style={{
          background: `linear-gradient(90deg, transparent, ${item.accent}, transparent)`,
        }}
      />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1.5 left-1.5 h-2.5 w-2.5 border-t border-l"
        style={{ borderColor: `${item.accent}AA` }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 right-1.5 h-2.5 w-2.5 border-b border-r"
        style={{ borderColor: `${item.accent}AA` }}
      />

      <div
        className="relative z-10 flex w-full items-center justify-between gap-4 px-6 py-5 min-h-[88px]"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="flex items-center gap-4 min-w-0">
          <div
            className="flex h-14 w-14 shrink-0 items-center justify-center border bg-steel/75 clip-hud-sm transition-transform duration-200 group-hover:scale-110"
            style={{
              borderColor: `${item.accent}70`,
              color: isConfigured ? item.accent : `${item.accent}CC`,
              transform: reducedMotion ? undefined : "translateZ(18px)",
            }}
          >
            <BrandIcon platform={item.platform} size={26} />
          </div>

          <div
            className="min-w-0 text-left"
            style={{ transform: reducedMotion ? undefined : "translateZ(10px)" }}
          >
            <div className="font-display text-lg sm:text-xl font-bold tracking-[0.12em] uppercase text-ice truncate">
              {item.label}
            </div>
            {(!isConfigured || item.handle) && (
              <div
                className={cn(
                  "font-mono text-xs tracking-[0.14em] truncate mt-0.5",
                  isConfigured ? "text-cyan" : "text-ice/55"
                )}
              >
                {isConfigured ? item.handle : copy.socials.notConfiguredBadge}
              </div>
            )}
          </div>
        </div>

        <div
          className="shrink-0 flex items-center"
          style={{ transform: reducedMotion ? undefined : "translateZ(14px)" }}
        >
          {isConfigured ? (
            <ArrowUpRight
              className="h-5 w-5 text-ice/75 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-cyan"
              aria-hidden="true"
            />
          ) : (
            <Lock className="h-4 w-4 text-ice/45" aria-hidden="true" />
          )}
        </div>
      </div>
    </>
  );

  const cardClasses = cn(
    "group relative flex w-full items-center border bg-night/75 backdrop-blur-md clip-hud overflow-hidden transition-transform duration-150 will-change-transform",
    isConfigured
      ? "border-ice/25 hover:border-cyan/75 active:scale-[0.97]"
      : "border-ice/15 opacity-90 cursor-not-allowed"
  );

  return (
    <motion.div
      ref={cardWrapRef}
      initial={
        reducedMotion
          ? false
          : { opacity: 0, y: 26, scale: 0.94 }
      }
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        type: "spring",
        stiffness: 230,
        damping: 20,
        delay: 0.16 + index * 0.09,
      }}
      className={cn("will-change-transform", !reducedMotion && "animate-float-card")}
      style={
        !reducedMotion
          ? { animationDelay: `${(index * 0.6).toFixed(2)}s` }
          : undefined
      }
    >
      {isConfigured && safeHref ? (
        <a
          href={safeHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={
            item.handle
              ? `${item.label} (${item.handle}) — ${copy.socials.openInNewTabSuffix}`
              : `${item.label} — ${copy.socials.openInNewTabSuffix}`
          }
          onClick={triggerInteraction}
          onMouseMove={handlePointerMove}
          onMouseLeave={handleLeave}
          className={cardClasses}
        >
          {inner}
        </a>
      ) : (
        <div
          role="group"
          aria-label={`${item.label} — ${copy.socials.notConfiguredBadge}`}
          aria-disabled="true"
          onClick={triggerInteraction}
          onMouseMove={handlePointerMove}
          onMouseLeave={handleLeave}
          className={cardClasses}
        >
          {inner}
        </div>
      )}
    </motion.div>
  );
}

export function Socials() {
  return (
    <section
      id="socials"
      aria-label="Redes sociales de ADEN"
      className="relative z-10 w-full max-w-xl mx-auto px-4 sm:px-6 pb-8"
    >
      <div className="flex flex-col gap-4">
        {siteConfig.socials.map((item, index) => (
          <SocialButtonCard key={item.id} item={item} index={index} />
        ))}
      </div>
    </section>
  );
}
