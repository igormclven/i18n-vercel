import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { FormattingPreview } from "@/components/formatting-preview";
import { RequestSummary } from "@/components/request-summary";
import type { CountryInfo } from "@/lib/country";

export async function HomeContent({ country }: { country: CountryInfo }) {
  const t = await getTranslations("home");

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      <section className="relative overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--card)] px-5 py-10 shadow-2xl shadow-violet-950/5 sm:px-10 sm:py-14">
        <div className="lab-grid pointer-events-none absolute inset-0" />
        <div className="relative max-w-3xl">
          <span className="lab-chip">{t("eyebrow")}</span>
          <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-6xl">{t("title")}</h1>
          <p className="mt-5 max-w-2xl text-base leading-8 lab-muted sm:text-lg">{t("subtitle")}</p>
          <Link
            href="/laboratorio"
            className="mt-7 inline-flex rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
          >
            {t("openLab")} →
          </Link>
        </div>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <RequestSummary country={country} />
        <FormattingPreview />
      </div>

      <section className="lab-card mt-6 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <h2 className="text-lg font-bold">{t("compatibilityTitle")}</h2>
          <p className="mt-1 text-sm leading-6 lab-muted">{t("compatibilityText")}</p>
        </div>
        <code className="lab-code shrink-0" dir="ltr">
          /es/mx
        </code>
      </section>
    </div>
  );
}
