"use client";

import { motion } from "motion/react";
import { siteConfig } from "@/config/site";
import { copy } from "@/config/copy";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Interests() {
  const reducedMotion = useReducedMotion();

  if (siteConfig.interests.length === 0) return null;

  return (
    <section
      aria-label={copy.interests.sectionLabel}
      className="relative z-10 w-full max-w-xl mx-auto px-4 sm:px-6 pb-8"
    >
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="flex flex-wrap items-center gap-2.5"
      >
        {siteConfig.interests.map((item, idx) => (
          <span
            key={item}
            className="inline-flex items-center gap-2 border border-ice/18 bg-night/80 backdrop-blur-md px-3.5 py-2 font-mono text-xs tracking-[0.14em] uppercase text-ice/90 clip-hud-sm"
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${
                idx % 2 === 0 ? "bg-gold" : "bg-cyan"
              }`}
            />
            {item}
          </span>
        ))}
      </motion.div>
    </section>
  );
}
