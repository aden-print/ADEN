export type SocialPlatform = "instagram" | "tiktok" | "facebook";

export type BackgroundMode = "custom-video" | "custom-image" | "original-fx";

export interface SocialItem {
  id: string;
  platform: SocialPlatform;
  label: string;
  url: string;
  handle: string;
  accent: string;
  isConfigured: boolean;
}

export interface SiteConfig {
  siteUrl: string;
  identity: {
    name: string;
    bio: string;
    location: string;
    customLogoPath: string | null;
  };
  background: {
    mode: BackgroundMode;
    videoSrc: string;
    posterSrc: string;
    blurPosterSrc: string;
    imageSrc: string;
    fit: "contain" | "cover";
    position: string;
  };
  interests: string[];
  socials: SocialItem[];
}

export const siteConfig: SiteConfig = {
  siteUrl: "https://aden.digital",

  identity: {
    name: "ADEN",
    bio: "He sacrifices THE ROOOOK!!",
    location: "Perú",
    customLogoPath: "/brand/aden-logo.png",
  },

  background: {
    mode: "custom-video",
    videoSrc: "/media/bg-optimized.mp4",
    posterSrc: "/media/bg-poster.webp",
    blurPosterSrc: "/media/bg-poster-blur.webp",
    imageSrc: "/media/bg-poster.webp",
    fit: "contain",
    position: "center top",
  },

  interests: ["ANIME", "TECH", "MÚSICA", "GAMING"],

  socials: [
    {
      id: "instagram",
      platform: "instagram",
      label: "Instagram",
      url: "https://www.instagram.com/ramoscovenasaldair/",
      handle: "@ramoscovenasaldair",
      accent: "#E1306C",
      isConfigured: true,
    },
    {
      id: "tiktok",
      platform: "tiktok",
      label: "TikTok",
      url: "https://www.tiktok.com/@elninjajatori",
      handle: "@elninjajatori",
      accent: "#00E5FF",
      isConfigured: true,
    },
    {
      id: "facebook",
      platform: "facebook",
      label: "Facebook",
      url: "https://www.facebook.com/profile.php?id=100013396502079",
      handle: "",
      accent: "#2563EB",
      isConfigured: true,
    },
  ],
};
