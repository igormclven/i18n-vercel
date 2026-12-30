"use client";

import { useState } from "react";
import { useFormatter, useLocale, useTranslations } from "next-intl";

import { localeMeta, type Locale } from "@/lib/locale";

const referenceDate = new Date("2026-12-29T12:00:00.000Z");

export function FormattingPreview() {
  const [count, setCount] = useState(3);
  const locale = useLocale() as Locale;
  const t = useTranslations("home");
  const format = useFormatter();
  const currency = localeMeta[locale].currency;

  const formatted = [
    {
      label: t("date"),
      value: format.dateTime(referenceDate, { dateStyle: "long", timeZone: "UTC" }),
    },
    {
      label: t("number"),
      value: format.number(1234567.89, {
        maximumFractionDigits: 2,
      }),
    },
    {
      label: t("currency"),
      value: format.number(1234.5, {
        style: "currency",
        currency,
        currencyDisplay: "symbol",
      }),
    },
  ];

  return (
    <section className="lab-card p-5 sm:p-6" aria-labelledby="format-title">
      <p className="text-xs font-bold uppercase tracking-[0.18em] lab-accent">
        {t("formatEyebrow")}
      </p>
      <h2 id="format-title" className="mt-2 text-xl font-bold">
        {t("formatTitle")}
      </h2>
      <p className="mt-2 text-sm leading-6 lab-muted">{t("formatDescription")}</p>

      <div className="mt-5 rounded-2xl border border-[var(--border)] bg-[var(--accent-soft)] p-5">
        <p className="text-2xl font-black" aria-live="polite">
          {t("items", { count })}
        </p>
        <div className="mt-4 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCount((value) => Math.max(0, value - 1))}
            disabled={count === 0}
            className="rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-sm font-bold disabled:opacity-40"
            aria-label={t("decrease")}
          >
            −
          </button>
          <output className="min-w-10 text-center font-mono text-sm font-bold">{count}</output>
          <button
            type="button"
            onClick={() => setCount((value) => Math.min(12, value + 1))}
            disabled={count === 12}
            className="rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-sm font-bold disabled:opacity-40"
            aria-label={t("increase")}
          >
            +
          </button>
        </div>
      </div>

      <dl className="mt-4 grid gap-3 sm:grid-cols-3">
        {formatted.map((item) => (
          <div key={item.label} className="rounded-2xl border border-[var(--border)] p-4">
            <dt className="text-xs font-semibold uppercase tracking-wide lab-muted">
              {item.label}
            </dt>
            <dd className="mt-2 text-sm font-bold" dir="auto">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
