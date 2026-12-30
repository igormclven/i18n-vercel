import { describe, expect, it } from "vitest";

import ar from "../messages/ar.json";
import en from "../messages/en.json";
import es from "../messages/es.json";
import fr from "../messages/fr.json";
import he from "../messages/he.json";
import zhHans from "../messages/zh-Hans.json";

const catalogs = { en, es, fr, "zh-Hans": zhHans, ar, he };

function flattenKeys(value: unknown, prefix = ""): string[] {
  if (typeof value !== "object" || value === null) return [prefix];
  return Object.entries(value).flatMap(([key, child]) =>
    flattenKeys(child, prefix ? `${prefix}.${key}` : key),
  );
}

describe("message catalogs", () => {
  it("has identical key structure in every locale", () => {
    const expected = flattenKeys(en).sort();
    for (const [locale, catalog] of Object.entries(catalogs)) {
      expect(flattenKeys(catalog).sort(), locale).toEqual(expected);
    }
  });

  it("contains no replacement characters", () => {
    for (const [locale, catalog] of Object.entries(catalogs)) {
      expect(JSON.stringify(catalog), locale).not.toContain("\uFFFD");
    }
  });
});
