export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Validates external or contact URLs.
 * Allows only https:, mailto:, and tel: protocols, rejecting placeholders,
 * empty strings, fragment-only links ("#"), and unsafe schemes.
 */
export function isValidUrl(rawUrl: string | undefined | null): boolean {
  if (!rawUrl) return false;
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed === "PLACEHOLDER" || trimmed.startsWith("#")) {
    return false;
  }

  if (trimmed.startsWith("mailto:")) {
    const address = trimmed.slice("mailto:".length).trim();
    return address.includes("@") && !address.includes("PLACEHOLDER");
  }

  if (trimmed.startsWith("tel:")) {
    const digits = trimmed.slice("tel:".length).replace(/\D/g, "");
    return digits.length >= 6;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:") return false;
    if (parsed.hostname === "wa.me" && parsed.pathname.includes("NUMERO")) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function getSafeHref(
  url: string | undefined | null,
  isConfigured: boolean
): string | null {
  if (!isConfigured) return null;
  return isValidUrl(url) ? url!.trim() : null;
}
