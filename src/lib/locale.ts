export const locales = ["en", "es", "fr", "zh-Hans", "ar", "he"] as const;

export type Locale = (typeof locales)[number];
export type Direction = "ltr" | "rtl";

export const defaultLocale: Locale = "en";

export const localeMeta: Record<
  Locale,
  { label: string; englishLabel: string; direction: Direction; currency: string }
> = {
  en: {
    label: "English",
    englishLabel: "English",
    direction: "ltr",
    currency: "USD",
  },
  es: {
    label: "Español",
    englishLabel: "Spanish",
    direction: "ltr",
    currency: "EUR",
  },
  fr: {
    label: "Français",
    englishLabel: "French",
    direction: "ltr",
    currency: "EUR",
  },
  "zh-Hans": {
    label: "简体中文",
    englishLabel: "Simplified Chinese",
    direction: "ltr",
    currency: "CNY",
  },
  ar: {
    label: "العربية",
    englishLabel: "Arabic",
    direction: "rtl",
    currency: "AED",
  },
  he: {
    label: "עברית",
    englishLabel: "Hebrew",
    direction: "rtl",
    currency: "ILS",
  },
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && locales.includes(value as Locale);
}

export function getDirection(locale: Locale): Direction {
  return localeMeta[locale].direction;
}

export function normalizeLegacyLocale(value: string): Locale | null {
  if (isLocale(value)) return value;
  if (value.toLowerCase() === "cn") return "zh-Hans";

  try {
    const parsed = new Intl.Locale(value);
    const language = parsed.language.toLowerCase();
    if (language === "zh") return "zh-Hans";
    return locales.find((locale) => locale.toLowerCase() === language) ?? null;
  } catch {
    return null;
  }
}

export function normalizeLegacyPathname(pathname: string): string {
  const segments = pathname.split("/").filter(Boolean);
  const first = segments[0];
  if (!first) return pathname;

  const normalized = normalizeLegacyLocale(first);
  if (!normalized || normalized === first) return pathname;

  return `/${[normalized, ...segments.slice(1)].join("/")}`;
}
