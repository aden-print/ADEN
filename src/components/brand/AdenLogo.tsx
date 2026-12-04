import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface AdenLogoProps {
  className?: string;
  size?: number;
  monochrome?: boolean;
  showWordmark?: boolean;
  wordmarkClassName?: string;
}

/**
 * ADEN Brand Logo
 * - If `siteConfig.identity.customLogoPath` is set (e.g. "/brand/aden-logo.svg"),
 *   it renders that asset untouched.
 * - Otherwise, it renders the futuristic geometric A + D isotipo SVG.
 */
export function AdenLogo({
  className,
  size = 36,
  monochrome = false,
  showWordmark = false,
  wordmarkClassName,
}: AdenLogoProps) {
  const customPath = siteConfig.identity.customLogoPath;

  return (
    <span className={cn("inline-flex items-center gap-3 select-none", className)}>
      {customPath ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={customPath}
          alt={`${siteConfig.identity.name} logo`}
          width={size}
          height={size}
          className={cn(
            "object-contain shrink-0 brightness-0 invert",
            monochrome
              ? "opacity-85"
              : "drop-shadow-[0_0_10px_rgba(0,229,255,0.38)]"
          )}
          style={{ width: size, height: size }}
        />
      ) : (
        <svg
          width={size}
          height={size}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden={!showWordmark}
          role={showWordmark ? undefined : "img"}
          aria-label={showWordmark ? undefined : "ADEN isotipo"}
          className="shrink-0"
        >
          {/* Outer octagonal HUD frame */}
          <path
            d="M14 4H50L60 14V50L50 60H14L4 50V14L14 4Z"
            stroke={monochrome ? "currentColor" : "rgba(0, 229, 255, 0.35)"}
            strokeWidth="1.5"
            fill={monochrome ? "none" : "rgba(9, 13, 20, 0.85)"}
          />
          {/* Corner micro-ticks */}
          <path
            d="M4 20V14L14 4H20M44 4H50L60 14V20M60 44V50L50 60H44M20 60H14L4 50V44"
            stroke={monochrome ? "currentColor" : "#00E5FF"}
            strokeWidth="2"
            strokeLinecap="square"
          />
          {/* Geometric 'A' */}
          <path
            d="M15 47L26.5 17H32.5L36.5 27.5"
            stroke={monochrome ? "currentColor" : "#EAF0F6"}
            strokeWidth="3.2"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <path
            d="M20.5 36.5H33.5"
            stroke={monochrome ? "currentColor" : "#00E5FF"}
            strokeWidth="2.8"
            strokeLinecap="square"
          />
          {/* Interlocked Geometric 'D' */}
          <path
            d="M33 17H42.5L49.5 24V40L42.5 47H33V31"
            stroke={monochrome ? "currentColor" : "#8B5CF6"}
            strokeWidth="3.2"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          {/* Core cyber node */}
          <rect
            x="30.5"
            y="29.5"
            width="4"
            height="4"
            fill={monochrome ? "currentColor" : "#00E5FF"}
          />
        </svg>
      )}

      {showWordmark && (
        <span
          className={cn(
            "font-display font-bold tracking-[0.26em] text-ice",
            wordmarkClassName
          )}
        >
          ADEN
        </span>
      )}
    </span>
  );
}
