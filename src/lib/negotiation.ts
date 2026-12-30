import { match } from "@formatjs/intl-localematcher";

import { defaultLocale, isLocale, locales, type Locale } from "@/lib/locale";

export type ResolutionInput = {
  pathnameLocale?: string;
  cookieLocale?: string;
  acceptLanguage?: string;
};

export type ResolutionResult = {
  locale: Locale;
  reason: "path" | "cookie" | "header" | "default";
};

export function parseAcceptLanguage(header = ""): string[] {
  return header
    .split(",")
    .map((part, index) => {
      const [tagPart, ...parameters] = part.trim().split(";");
      const tag = tagPart?.trim() ?? "";
      const qualityParameter = parameters.find((parameter) => /^q\s*=/i.test(parameter.trim()));
      const quality = qualityParameter ? Number(qualityParameter.split("=")[1]) : 1;

      return { tag, quality, index };
    })
    .filter(({ tag, quality }) => {
      if (!tag || tag === "*" || !Number.isFinite(quality) || quality <= 0) {
        return false;
      }

      try {
        new Intl.Locale(tag);
        return true;
      } catch {
        return false;
      }
    })
    .sort((left, right) => right.quality - left.quality || left.index - right.index)
    .map(({ tag }) => tag);
}

export function resolveLocale(input: ResolutionInput): ResolutionResult {
  if (isLocale(input.pathnameLocale)) {
    return { locale: input.pathnameLocale, reason: "path" };
  }

  if (isLocale(input.cookieLocale)) {
    return { locale: input.cookieLocale, reason: "cookie" };
  }

  const requested = parseAcceptLanguage(input.acceptLanguage);
  if (requested.length > 0) {
    const locale = match(requested, locales, "", {
      algorithm: "best fit",
    });
    if (isLocale(locale)) return { locale, reason: "header" };
  }

  return { locale: defaultLocale, reason: "default" };
}
