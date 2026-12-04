"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

/**
 * Fondo optimizado de video/imagen:
 * - Usa bg-optimized.mp4 (720p, faststart, ~580 KB) y bg-poster-blur.webp (546 B, pre-difuminado).
 * - Cero re-renders de React al mover el puntero/giroscopio (actualiza transform vía ref).
 */
export function AnimeBackground() {
  const reducedMotion = useReducedMotion();
  const isFinePointer = useMediaQuery("(pointer: fine)");
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const parallaxRef = useRef<HTMLDivElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isLowEnd, setIsLowEnd] = useState(false);

  const mode = siteConfig.background.mode;
  const fitClass =
    siteConfig.background.fit === "cover" ? "object-cover" : "object-contain";

  useEffect(() => {
    const cores =
      typeof navigator !== "undefined" ? navigator.hardwareConcurrency || 8 : 8;
    const navConn =
      typeof navigator !== "undefined"
        ? (navigator as Navigator & { connection?: { saveData?: boolean } })
            .connection
        : undefined;
    if (cores <= 4 || navConn?.saveData) {
      const timer = setTimeout(() => setIsLowEnd(true), 0);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || mode !== "custom-video" || videoFailed) return;

    if (reducedMotion) {
      video.pause();
    } else {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay blocked; poster stays visible
        });
      }
    }
  }, [reducedMotion, mode, videoFailed]);

  // Zero-rerender parallax via ref
  useEffect(() => {
    if (reducedMotion || isLowEnd || !isFinePointer) return;

    let rafId = 0;
    let nextX = 0;
    let nextY = 0;

    const commit = () => {
      if (parallaxRef.current) {
        parallaxRef.current.style.transform = `translate3d(${nextX}px, ${nextY}px, 0)`;
      }
      rafId = 0;
    };

    const handlePointer = (e: PointerEvent) => {
      nextX = ((e.clientX / window.innerWidth) - 0.5) * 4;
      nextY = ((e.clientY / window.innerHeight) - 0.5) * 4;
      if (!rafId) rafId = requestAnimationFrame(commit);
    };

    window.addEventListener("pointermove", handlePointer, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointer);
    };
  }, [reducedMotion, isLowEnd, isFinePointer]);

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-0 z-0 overflow-hidden bg-void",
        reducedMotion && "bg-paused"
      )}
    >
      {/* MODE 1: CUSTOM VIDEO — Pre-blurred tiny ambient fill + 720p faststart contain */}
      {mode === "custom-video" && (
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={siteConfig.background.blurPosterSrc}
            alt=""
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover brightness-[0.42] scale-105"
          />

          <div
            ref={parallaxRef}
            className="absolute inset-0 will-change-transform"
            style={{
              maskImage:
                "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 72%, rgba(0,0,0,0.45) 92%, rgba(0,0,0,0) 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 72%, rgba(0,0,0,0.45) 92%, rgba(0,0,0,0) 100%)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={siteConfig.background.posterSrc}
              alt=""
              fetchPriority="high"
              decoding="async"
              className={cn("absolute inset-0 h-full w-full opacity-95", fitClass)}
              style={{ objectPosition: siteConfig.background.position }}
            />

            {!videoFailed && (
              <video
                ref={videoRef}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster={siteConfig.background.posterSrc}
                onError={() => setVideoFailed(true)}
                className={cn("relative h-full w-full opacity-95", fitClass)}
                style={{ objectPosition: siteConfig.background.position }}
              >
                <source src={siteConfig.background.videoSrc} type="video/mp4" />
              </video>
            )}
          </div>
        </div>
      )}

      {/* MODE 2: CUSTOM IMAGE */}
      {mode === "custom-image" && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={siteConfig.background.imageSrc}
          alt=""
          fetchPriority="high"
          className={cn("h-full w-full opacity-90", fitClass)}
          style={{ objectPosition: siteConfig.background.position }}
        />
      )}

      {/* Subtle cyan/violet edge aurora */}
      {!isLowEnd && (
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(circle at 12% 18%, rgba(0, 229, 255, 0.14), transparent 42%), radial-gradient(circle at 88% 24%, rgba(139, 92, 246, 0.14), transparent 42%)",
          }}
        />
      )}

      {/* Readability gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(5, 6, 8, 0.1) 0%, rgba(5, 6, 8, 0.36) 52%, rgba(5, 6, 8, 0.9) 100%)",
        }}
      />
      <div className="absolute inset-0 scanlines-overlay opacity-15" />
    </div>
  );
}
