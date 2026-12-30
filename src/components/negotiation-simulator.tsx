"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";

import { resolveLocale } from "@/lib/negotiation";
import { locales, localeMeta } from "@/lib/locale";

const selectClassName =
  "mt-2 w-full rounded-2xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm font-semibold text-[var(--foreground)]";

export function NegotiationSimulator() {
  const [pathnameLocale, setPathnameLocale] = useState("");
  const [cookieLocale, setCookieLocale] = useState("");
  const [acceptLanguage, setAcceptLanguage] = useState("es-MX,es;q=0.9,en-US;q=0.8");
  const t = useTranslations("lab");

  const result = useMemo(
    () =>
      resolveLocale({
        pathnameLocale: pathnameLocale || undefined,
        cookieLocale: cookieLocale || undefined,
        acceptLanguage,
      }),
    [acceptLanguage, cookieLocale, pathnameLocale],
  );

  return (
    <section className="lab-card p-5 sm:p-6" aria-labelledby="negotiation-title">
      <h2 id="negotiation-title" className="text-xl font-bold">
        {t("negotiationTitle")}
      </h2>
      <p className="mt-2 text-sm leading-6 lab-muted">{t("negotiationDescription")}</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold">
          {t("pathname")}
          <select
            value={pathnameLocale}
            onChange={(event) => setPathnameLocale(event.target.value)}
            className={selectClassName}
          >
            <option value="">{t("noPrefix")}</option>
            {locales.map((locale) => (
              <option key={locale} value={locale}>
                {localeMeta[locale].label}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm font-semibold">
          {t("cookie")}
          <select
            value={cookieLocale}
            onChange={(event) => setCookieLocale(event.target.value)}
            className={selectClassName}
          >
            <option value="">{t("noCookie")}</option>
            {locales.map((locale) => (
              <option key={locale} value={locale}>
                {localeMeta[locale].label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="mt-4 block text-sm font-semibold">
        {t("header")}
        <input
          value={acceptLanguage}
          onChange={(event) => setAcceptLanguage(event.target.value)}
          dir="ltr"
          className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 font-mono text-xs text-[var(--foreground)]"
        />
      </label>

      <div className="mt-5 grid gap-3 rounded-2xl border border-[var(--border)] bg-[var(--accent-soft)] p-4 sm:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide lab-muted">{t("result")}</p>
          <p className="mt-1 text-lg font-black" aria-live="polite">
            {localeMeta[result.locale].label}
          </p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wide lab-muted">{t("reason")}</p>
          <p className="mt-1 text-lg font-black">{t(`reasons.${result.reason}`)}</p>
        </div>
      </div>
    </section>
  );
}
