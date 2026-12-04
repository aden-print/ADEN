"use client";

import { MotionConfig } from "motion/react";
import { AnimeBackground } from "@/components/fx/AnimeBackground";
import { CustomCursor } from "@/components/fx/CustomCursor";
import { ScanLines } from "@/components/ui/ScanLines";
import { Hero } from "@/components/sections/Hero";
import { Socials } from "@/components/sections/Socials";
import { Interests } from "@/components/sections/Interests";
import { Footer } from "@/components/layout/Footer";

export function LinkInBioShell() {
  return (
    <MotionConfig reducedMotion="user">
      <AnimeBackground />
      <ScanLines withNoise={false} />
      <CustomCursor />

      <main id="main-content" className="relative z-10 flex-1 w-full">
        <Hero />
        <Socials />
        <Interests />
      </main>

      <Footer />
    </MotionConfig>
  );
}
