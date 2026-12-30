"use client";

import { useLocale, useTranslations } from "next-intl";

import { localeMeta, type Locale } from "@/lib/locale";
import type { CountryInfo } from "@/lib/country";

export function RequestSummary({ country }: { country: CountryInfo }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("home");
  const regionNames = new Intl.DisplayNames([locale], { type: "region" });
  const countryName = country.code
    ? (regionNames.of(country.code) ?? country.code)
    : t("notDetected");

  const items = [
    { label: t("locale"), value: localeMeta[locale].label },
    {
      label: t("direction"),
      value: localeMeta[locale].direction.toUpperCase(),
    },
    { label: t("country"), value: countryName },
    { label: t("source"), value: t(`sources.${country.source}`) },
  ];

  return (
    <section className="lab-card p-5 sm:p-6" aria-labelledby="request-title">
      <p className="text-xs font-bold uppercase tracking-[0.18em] lab-accent">
        {t("requestEyebrow")}
      </p>
      <h2 id="request-title" className="mt-2 text-xl font-bold">
        {t("requestTitle")}
      </h2>
      <p className="mt-2 text-sm leading-6 lab-muted">{t("requestDescription")}</p>
      <dl className="mt-5 grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--background)_72%,transparent)] p-4"
          >
            <dt className="text-xs font-semibold uppercase tracking-wide lab-muted">
              {item.label}
            </dt>
            <dd className="mt-1 truncate text-sm font-bold" dir="auto">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
