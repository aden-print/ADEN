import { siFacebook, siInstagram, siTiktok } from "simple-icons";
import type { SocialPlatform } from "@/config/site";
import { cn } from "@/lib/utils";

interface BrandIconProps {
  platform: SocialPlatform;
  className?: string;
  size?: number;
}

const SIMPLE_ICON_MAP: Record<SocialPlatform, { path: string }> = {
  instagram: { path: siInstagram.path },
  tiktok: { path: siTiktok.path },
  facebook: { path: siFacebook.path },
};

export function BrandIcon({ platform, className, size = 20 }: BrandIconProps) {
  const icon = SIMPLE_ICON_MAP[platform];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <path d={icon.path} />
    </svg>
  );
}
