import { describe, expect, it } from "vitest";

import { parseAcceptLanguage, resolveLocale } from "@/lib/negotiation";

describe("Accept-Language parsing", () => {
  it("sorts by quality and keeps stable order", () => {
    expect(parseAcceptLanguage("en;q=0.5,es-MX;q=0.9,fr;q=0.9")).toEqual(["es-MX", "fr", "en"]);
  });

  it("discards invalid, wildcard and zero-quality entries", () => {
    expect(parseAcceptLanguage("*,es;q=0,not_a_locale,fr;q=0.8")).toEqual(["fr"]);
  });
});

describe("locale resolution", () => {
  it("prefers the pathname over cookie and header", () => {
    expect(
      resolveLocale({
        pathnameLocale: "ar",
        cookieLocale: "es",
        acceptLanguage: "fr",
      }),
    ).toEqual({ locale: "ar", reason: "path" });
  });

  it("prefers the cookie over the header", () => {
    expect(resolveLocale({ cookieLocale: "es", acceptLanguage: "fr" })).toEqual({
      locale: "es",
      reason: "cookie",
    });
  });

  it("negotiates the best matching header locale", () => {
    expect(resolveLocale({ acceptLanguage: "es-MX,es;q=0.9,en;q=0.8" })).toEqual({
      locale: "es",
      reason: "header",
    });
  });

  it("falls back to English when no input matches", () => {
    expect(resolveLocale({})).toEqual({ locale: "en", reason: "default" });
    expect(resolveLocale({ acceptLanguage: "ja" })).toEqual({
      locale: "en",
      reason: "default",
    });
  });
});
