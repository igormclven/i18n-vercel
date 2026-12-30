"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";

import { previewCountries } from "@/lib/countries";
import type { Locale } from "@/lib/locale";

export function CountryPreview() {
  const [country, setCountry] = useState<string>("MX");
  const locale = useLocale() as Locale;
  const t = useTranslations("lab");
  const regionNames = new Intl.DisplayNames([locale], { type: "region" });

  return (
    <section className="lab-card p-5 sm:p-6" aria-labelledby="country-title">
      <h2 id="country-title" className="text-xl font-bold">
        {t("countryTitle")}
      </h2>
      <p className="mt-2 text-sm leading-6 lab-muted">{t("countryDescription")}</p>

      <label htmlFor="country-preview" className="mt-5 block text-sm font-semibold">
        {t("selectCountry")}
      </label>
      <select
        id="country-preview"
        value={country}
        onChange={(event) => setCountry(event.target.value)}
        className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm font-semibold text-[var(--foreground)]"
      >
        {previewCountries.map((code) => (
          <option key={code} value={code}>
            {regionNames.of(code)} ({code})
          </option>
        ))}
      </select>

      <div className="mt-5 flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--accent-soft)] p-4">
        <Image
          src={`/flags/${country.toLowerCase()}.svg`}
          alt=""
          width={56}
          height={38}
          className="h-auto w-14 rounded-md shadow-sm"
        />
        <div dir="auto">
          <p className="text-lg font-black">{regionNames.of(country)}</p>
          <p className="font-mono text-xs lab-muted">{country}</p>
        </div>
      </div>
    </section>
  );
}
