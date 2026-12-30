import { describe, expect, it } from "vitest";

import { detectCountry, isCountryCode, normalizeCountryCode } from "@/lib/country";

describe("country codes", () => {
  it("normalizes ISO alpha-2 codes", () => {
    expect(normalizeCountryCode(" mx ")).toBe("MX");
    expect(normalizeCountryCode("us")).toBe("US");
    expect(isCountryCode("FR")).toBe(true);
  });

  it("rejects malformed and unknown codes", () => {
    expect(normalizeCountryCode("MEX")).toBeNull();
    expect(normalizeCountryCode("ZZ")).toBeNull();
    expect(normalizeCountryCode(null)).toBeNull();
  });
});

describe("country detection", () => {
  it("prefers Vercel over Cloudflare and Accept-Language", () => {
    const headers = new Headers({
      "x-vercel-ip-country": "mx",
      "cf-ipcountry": "fr",
      "accept-language": "es-ES",
    });
    expect(detectCountry(headers)).toEqual({ code: "MX", source: "vercel" });
  });

  it("uses Cloudflare when Vercel is absent", () => {
    const headers = new Headers({ "cf-ipcountry": "DE" });
    expect(detectCountry(headers)).toEqual({ code: "DE", source: "cloudflare" });
  });

  it("uses an Accept-Language region before giving up", () => {
    const headers = new Headers({ "accept-language": "es-MX,es;q=0.9" });
    expect(detectCountry(headers)).toEqual({
      code: "MX",
      source: "accept-language",
    });
  });

  it("does not invent a country", () => {
    expect(detectCountry(new Headers({ "accept-language": "en" }))).toEqual({
      code: null,
      source: "none",
    });
  });
});
