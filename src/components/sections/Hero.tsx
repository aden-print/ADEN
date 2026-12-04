"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { copy } from "@/config/copy";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { AdenLogo } from "@/components/brand/AdenLogo";

const DECODE_POOL = ["電", "脳", "起", "動", "接続", "X", "0", "1", "∆"];

export function Hero() {
  const reducedMotion = useReducedMotion();
  const isFinePointer = useMediaQuery("(pointer: fine)");
  const logoGroupRef = useRef<HTMLButtonElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);
  const titleGroupRef = useRef<HTMLDivElement | null>(null);

  const [pulseKey, setPulseKey] = useState(0);
  const [chromaticActive, setChromaticActive] = useState(false);
  const [hoveredLetter, setHoveredLetter] = useState<number | null>(null);
  const [decodedText, setDecodedText] = useState(() => siteConfig.identity.name);
  const [typedBioLen, setTypedBioLen] = useState(() =>
    reducedMotion ? siteConfig.identity.bio.length : 0
  );

  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 320], [0, reducedMotion ? 0 : -22]);
  const heroOpacity = useTransform(
    scrollY,
    [0, 380],
    [1, reducedMotion ? 1 : 0.75]
  );

  // Zero-rerender depth parallax via refs
  useEffect(() => {
    if (reducedMotion || !isFinePointer) return;
    let rafId = 0;
    let nx = 0;
    let ny = 0;

    const commit = () => {
      if (logoGroupRef.current) {
        logoGroupRef.current.style.transform = `translate3d(${(nx * 0.45).toFixed(1)}px, ${(ny * 0.45).toFixed(1)}px, 0)`;
      }
      if (titleGroupRef.current) {
        titleGroupRef.current.style.transform = `translate3d(${(nx * 0.25).toFixed(1)}px, ${(ny * 0.25).toFixed(1)}px, 0)`;
      }
      rafId = 0;
    };

    const onMove = (e: PointerEvent) => {
      nx = ((e.clientX / window.innerWidth) - 0.5) * 14;
      ny = ((e.clientY / window.innerHeight) - 0.5) * 14;
      if (!rafId) rafId = requestAnimationFrame(commit);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
    };
  }, [reducedMotion, isFinePointer]);

  // Decoding effect: kanji/symbols -> ADEN
  useEffect(() => {
    if (reducedMotion) return;
    const target = siteConfig.identity.name;
    let step = 0;
    const totalSteps = 14;

    const interval = setInterval(() => {
      step += 1;
      const resolvedCount = Math.floor((step / totalSteps) * target.length);
      const next = target
        .split("")
        .map((char, idx) => {
          if (idx < resolvedCount) return char;
          return DECODE_POOL[(step + idx * 3) % DECODE_POOL.length];
        })
        .join("");

      setDecodedText(next);
      if (step >= totalSteps) {
        setDecodedText(target);
        clearInterval(interval);
      }
    }, 55);

    return () => clearInterval(interval);
  }, [reducedMotion]);

  // Typewriter on bio
  useEffect(() => {
    if (reducedMotion) return;
    const full = siteConfig.identity.bio;
    let count = 0;
    const startDelay = setTimeout(() => {
      const interval = setInterval(() => {
        count += 1;
        setTypedBioLen(count);
        if (count >= full.length) clearInterval(interval);
      }, 22);
      return () => clearInterval(interval);
    }, 380);
    return () => clearTimeout(startDelay);
  }, [reducedMotion]);

  const handleLogoMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (reducedMotion || !isFinePointer || !sheenRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (((e.clientX - rect.left) / rect.width) * 100).toFixed(1);
    const y = (((e.clientY - rect.top) / rect.height) * 100).toFixed(1);
    sheenRef.current.style.background = `radial-gradient(64px circle at ${x}% ${y}%, rgba(0, 229, 255, 0.75), rgba(255, 209, 102, 0.35), transparent 75%)`;
  };

  const triggerChromaticPulse = () => {
    if (reducedMotion) return;
    setPulseKey((k) => k + 1);
    setChromaticActive(true);
    setTimeout(() => setChromaticActive(false), 380);
  };

  const scrollToSocials = () => {
    const el = document.getElementById("socials");
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  const logoPath = siteConfig.identity.customLogoPath ?? "/brand/aden-logo.png";

  return (
    <motion.section
      id="home"
      aria-label={copy.hero.sectionLabel}
      style={{ y: heroY, opacity: heroOpacity }}
      className="relative z-10 pt-14 pb-8 px-4 sm:px-6 flex flex-col items-center text-center overflow-hidden"
    >
      {/* Subtle low-opacity Kanji Marquee */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 inset-x-0 overflow-hidden opacity-[0.08] select-none"
        >
          <div className="flex whitespace-nowrap animate-kanji-marquee font-jp text-xs tracking-[0.65em] text-ice">
            <span>
              電脳 · 起動 · 接続 · 世界 · 電脳 · 起動 · 接続 · 世界 ·&nbsp;
            </span>
            <span>
              電脳 · 起動 · 接続 · 世界 · 電脳 · 起動 · 接続 · 世界 ·&nbsp;
            </span>
          </div>
        </div>
      )}

      {/* FREE-FLOATING LOGO */}
      <motion.button
        ref={logoGroupRef}
        type="button"
        onClick={triggerChromaticPulse}
        onMouseEnter={() => !reducedMotion && setChromaticActive(true)}
        onMouseLeave={() => setChromaticActive(false)}
        onMouseMove={handleLogoMove}
        aria-label={siteConfig.identity.name}
        initial={
          reducedMotion
            ? false
            : { opacity: 0, scale: 0.78, filter: "blur(12px)" }
        }
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ type: "spring", stiffness: 200, damping: 18 }}
        className="group relative flex flex-col items-center justify-center mb-5 focus-visible:outline-none cursor-pointer will-change-transform"
      >
        {/* Volumetric breathing halo + fine fan light rays */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="h-44 w-44 rounded-full bg-gradient-to-tr from-cyan/25 via-violet/20 to-gold/15 blur-2xl animate-halo-breathe" />
          <svg
            viewBox="0 0 200 200"
            className="absolute h-52 w-52 opacity-30"
            fill="none"
          >
            {[-48, -28, -10, 10, 28, 48].map((deg) => {
              const x2 = Number((100 + Math.sin((deg * Math.PI) / 180) * 95).toFixed(2));
              const y2 = Number((100 - Math.cos((deg * Math.PI) / 180) * 95).toFixed(2));
              return (
                <line
                  key={deg}
                  x1="100"
                  y1="100"
                  x2={x2}
                  y2={y2}
                  stroke="url(#rayGrad)"
                  strokeWidth="1"
                />
              );
            })}
            <defs>
              <linearGradient id="rayGrad" x1="100" y1="100" x2="100" y2="5" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Single entrance/tap shockwave */}
        {pulseKey > 0 && !reducedMotion && (
          <motion.span
            key={pulseKey}
            aria-hidden="true"
            initial={{ scale: 0.7, opacity: 0.85 }}
            animate={{ scale: 1.9, opacity: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="pointer-events-none absolute h-24 w-24 rounded-full border border-cyan/70"
          />
        )}

        {/* Levitating Logo with Chromatic Aberration & Shape-Masked Holographic Sheen */}
        <div className={cn("relative z-10", !reducedMotion && "animate-logo-float")}>
          {!reducedMotion && (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-transform duration-300 ease-out"
                style={{
                  transform: chromaticActive
                    ? "translate3d(-4px, -1px, 0)"
                    : "translate3d(0, 0, 0)",
                  opacity: chromaticActive ? 0.65 : 0,
                  filter: "drop-shadow(0 0 8px #00E5FF)",
                }}
              >
                <AdenLogo size={96} />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-transform duration-300 ease-out"
                style={{
                  transform: chromaticActive
                    ? "translate3d(4px, 1px, 0)"
                    : "translate3d(0, 0, 0)",
                  opacity: chromaticActive ? 0.6 : 0,
                  filter: "drop-shadow(0 0 8px #E1306C)",
                }}
              >
                <AdenLogo size={96} />
              </div>
            </>
          )}

          <div className="relative">
            <AdenLogo size={96} />

            {!reducedMotion && (
              <div
                ref={sheenRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(64px circle at 50% 50%, rgba(0, 229, 255, 0.75), rgba(255, 209, 102, 0.35), transparent 75%)",
                  maskImage: `url(${logoPath})`,
                  maskSize: "contain",
                  maskRepeat: "no-repeat",
                  maskPosition: "center",
                  WebkitMaskImage: `url(${logoPath})`,
                  WebkitMaskSize: "contain",
                  WebkitMaskRepeat: "no-repeat",
                  WebkitMaskPosition: "center",
                }}
              />
            )}
          </div>
        </div>

        {/* Soft Mirror Reflection below floating logo */}
        {!reducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none -mt-3 h-7 w-24 overflow-hidden opacity-25 blur-[1.5px]"
            style={{
              transform: "scaleY(-0.55)",
              maskImage:
                "linear-gradient(to bottom, rgba(0,0,0,0.9), transparent 85%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, rgba(0,0,0,0.9), transparent 85%)",
            }}
          >
            <AdenLogo size={96} monochrome />
          </div>
        )}
      </motion.button>

      {/* METALLIC / CHROME "ADEN" TYPOGRAPHY + LENS STREAK */}
      <div ref={titleGroupRef} className="relative will-change-transform">
        <h1
          aria-label={siteConfig.identity.name}
          className="relative inline-flex font-display text-5xl sm:text-7xl font-black tracking-[0.28em] overflow-hidden py-1 drop-shadow-[0_0_26px_rgba(0,229,255,0.28)]"
        >
          <span aria-hidden="true" className="inline-flex">
            {decodedText.split("").map((char, idx) => (
              <span
                key={idx}
                onMouseEnter={() => setHoveredLetter(idx)}
                onMouseLeave={() => setHoveredLetter(null)}
                className="inline-block bg-gradient-to-b from-white via-ice to-slate-400 bg-clip-text text-transparent transition-transform duration-200"
                style={{
                  transform:
                    !reducedMotion && hoveredLetter === idx
                      ? "translateY(-4px) scale(1.08)"
                      : undefined,
                }}
              >
                {char}
              </span>
            ))}
          </span>

          {!reducedMotion && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-transparent via-cyan/70 to-transparent blur-[2px] animate-lens-streak"
            />
          )}
        </h1>

        {!reducedMotion && (
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-2 h-[1.5px] w-48 bg-gradient-to-r from-transparent via-cyan to-transparent origin-center"
          />
        )}
      </div>

      {/* Typewriter Bio */}
      <p className="mt-3.5 max-w-md min-h-[2.5rem] text-sm sm:text-base text-ice/90 leading-relaxed drop-shadow-[0_2px_12px_rgba(5,6,8,0.95)]">
        {reducedMotion
          ? siteConfig.identity.bio
          : siteConfig.identity.bio.slice(0, typedBioLen)}
        {!reducedMotion && typedBioLen < siteConfig.identity.bio.length && (
          <span
            aria-hidden="true"
            className="ml-0.5 inline-block h-[1em] w-[0.5ch] translate-y-[0.12em] bg-cyan animate-pulse"
          />
        )}
      </p>

      {/* Location + Scroll Action */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.34 }}
        className="mt-4 flex items-center gap-4 font-mono text-[11px] tracking-[0.18em] uppercase text-ice/80"
      >
        <span className="inline-flex items-center gap-1.5 bg-night/70 backdrop-blur-md px-3 py-1 border border-ice/15 clip-hud-sm">
          <MapPin className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
          <span>{siteConfig.identity.location}</span>
        </span>

        <button
          type="button"
          onClick={scrollToSocials}
          className="group inline-flex items-center gap-1.5 text-gold hover:text-cyan transition-colors py-1.5 px-2 min-h-[44px]"
        >
          <span>{copy.hero.scrollLabel}</span>
          <ArrowDown
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
            aria-hidden="true"
          />
        </button>
      </motion.div>
    </motion.section>
  );
}
