import { describe, expect, it } from "vitest";

import {
  defaultLocale,
  getDirection,
  isLocale,
  locales,
  normalizeLegacyLocale,
  normalizeLegacyPathname,
} from "@/lib/locale";

describe("locale configuration", () => {
  it("defines six unique locales with English as default", () => {
    expect(locales).toHaveLength(6);
    expect(new Set(locales).size).toBe(locales.length);
    expect(defaultLocale).toBe("en");
  });

  it("validates locale values", () => {
    expect(isLocale("es")).toBe(true);
    expect(isLocale("zh-Hans")).toBe(true);
    expect(isLocale("cn")).toBe(false);
    expect(isLocale(undefined)).toBe(false);
  });

  it("assigns RTL only to Arabic and Hebrew", () => {
    expect(getDirection("ar")).toBe("rtl");
    expect(getDirection("he")).toBe("rtl");
    expect(getDirection("en")).toBe("ltr");
    expect(getDirection("zh-Hans")).toBe("ltr");
  });
});

describe("legacy locale normalization", () => {
  it.each([
    ["cn", "zh-Hans"],
    ["en-US", "en"],
    ["es-MX", "es"],
    ["fr-CA", "fr"],
    ["zh-CN", "zh-Hans"],
    ["ar-EG", "ar"],
    ["he-IL", "he"],
  ])("normalizes %s to %s", (input, expected) => {
    expect(normalizeLegacyLocale(input)).toBe(expected);
  });

  it("preserves supported locales and rejects unknown language tags", () => {
    expect(normalizeLegacyLocale("es")).toBe("es");
    expect(normalizeLegacyLocale("not-a-locale")).toBeNull();
  });

  it("normalizes only the first pathname segment", () => {
    expect(normalizeLegacyPathname("/cn/mx")).toBe("/zh-Hans/mx");
    expect(normalizeLegacyPathname("/es-MX/mx")).toBe("/es/mx");
    expect(normalizeLegacyPathname("/es/mx")).toBe("/es/mx");
    expect(normalizeLegacyPathname("/")).toBe("/");
  });
});
