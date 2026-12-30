import { parseAcceptLanguage } from "@/lib/negotiation";

export type CountrySource = "url" | "vercel" | "cloudflare" | "accept-language" | "none";

export type CountryInfo = {
  code: string | null;
  source: CountrySource;
};

const regionNames = new Intl.DisplayNames(["en"], { type: "region" });

export function normalizeCountryCode(value: string | null | undefined): string | null {
  const normalized = value?.trim().toUpperCase() ?? "";
  if (!/^[A-Z]{2}$/.test(normalized)) return null;

  try {
    const name = regionNames.of(normalized);
    if (!name || name === normalized || name === "Unknown Region") return null;
    return normalized;
  } catch {
    return null;
  }
}

export function isCountryCode(value: string): boolean {
  return normalizeCountryCode(value) !== null;
}

function detectAcceptLanguageRegion(header: string | null): string | null {
  for (const tag of parseAcceptLanguage(header ?? "")) {
    try {
      const region = new Intl.Locale(tag).region;
      if (region) return normalizeCountryCode(region);
    } catch {
      continue;
    }
  }

  return null;
}

export function detectCountry(headers: Headers): CountryInfo {
  const vercel = normalizeCountryCode(headers.get("x-vercel-ip-country"));
  if (vercel) return { code: vercel, source: "vercel" };

  const cloudflare = normalizeCountryCode(headers.get("cf-ipcountry"));
  if (cloudflare) return { code: cloudflare, source: "cloudflare" };

  const region = detectAcceptLanguageRegion(headers.get("accept-language"));
  if (region) return { code: region, source: "accept-language" };

  return { code: null, source: "none" };
}
