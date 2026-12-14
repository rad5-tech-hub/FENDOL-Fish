/**
 * Shared URL builders and sanitizers for Fendol Fish storefront.
 */

export function getSafeRedirectPath(
  raw: string | null | undefined,
  fallback = "/market"
): string {
  if (!raw) return fallback;
  const trimmed = raw.trim();
  // Only allow single-leading-slash relative paths (blocks protocol-relative //evil.com)
  if (!trimmed.startsWith("/") || trimmed.startsWith("//")) {
    return fallback;
  }
  return trimmed;
}

export function buildAuthUrl(
  route: "/login" | "/signup",
  options?: {
    redirect?: string | null;
    ref?: string | null;
  }
): string {
  const params = new URLSearchParams();
  const safeRedirect =
    options?.redirect && options.redirect.startsWith("/") && !options.redirect.startsWith("//")
      ? options.redirect
      : null;

  if (safeRedirect) {
    params.set("redirect", safeRedirect);
  }
  const cleanRef = options?.ref?.trim();
  if (cleanRef) {
    params.set("ref", cleanRef.toUpperCase());
  }

  const qs = params.toString();
  return qs ? `${route}?${qs}` : route;
}

/**
 * Extracts a normalized uppercase referral code whether the user enters
 * a bare code (e.g. "FEND-CTO-2695") or pastes a full referral URL
 * (e.g. "https://fendolfish.com/ref/FEND-CTO-2695" or "?ref=FEND-CTO-2695").
 */
export function extractReferralCode(raw: string): string {
  const trimmed = (raw || "").trim();
  if (!trimmed) return "";

  if (/^https?:\/\//i.test(trimmed) || trimmed.includes("/") || trimmed.includes("?")) {
    try {
      const normalized = /^https?:\/\//i.test(trimmed)
        ? trimmed
        : `https://fendolfish.com/${trimmed.replace(/^\/+/, "")}`;
      const url = new URL(normalized);
      const fromQuery =
        url.searchParams.get("ref") || url.searchParams.get("referralCode");
      if (fromQuery?.trim()) {
        return fromQuery.trim().toUpperCase();
      }
      const match = url.pathname.match(/\/(?:ref|refer)\/([^/?#]+)/i);
      if (match?.[1]) {
        return decodeURIComponent(match[1]).trim().toUpperCase();
      }
    } catch {
      // Fall through to raw uppercase normalization
    }
  }

  return trimmed.toUpperCase();
}
