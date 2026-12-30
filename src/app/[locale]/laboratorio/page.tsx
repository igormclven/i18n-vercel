import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

import { CountryPreview } from "@/components/country-preview";
import { NegotiationSimulator } from "@/components/negotiation-simulator";
import { getDirection, isLocale } from "@/lib/locale";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const t = await getTranslations({ locale, namespace: "lab" });
  return {
    title: t("title"),
    description: t("subtitle"),
    alternates: { canonical: `/${locale}/laboratorio` },
  };
}

export default async function LabPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = await getTranslations("lab");

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      <header className="max-w-3xl">
        <span className="lab-chip">{t("eyebrow")}</span>
        <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl">{t("title")}</h1>
        <p className="mt-4 text-base leading-8 lab-muted">{t("subtitle")}</p>
      </header>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <NegotiationSimulator />
        <CountryPreview />
      </div>

      <section className="lab-card mt-6 p-5 sm:p-6" aria-labelledby="direction-title">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="direction-title" className="text-xl font-bold">
            {t("directionTitle")}
          </h2>
          <span className="lab-chip">{getDirection(locale).toUpperCase()}</span>
        </div>
        <p className="mt-2 text-sm leading-6 lab-muted">{t("directionDescription")}</p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div dir="ltr" className="rounded-2xl border border-[var(--border)] p-5 text-start">
            <p className="text-xs font-bold uppercase tracking-wide lab-accent">{t("ltr")}</p>
            <p className="mt-3 leading-7">{t("sample")}</p>
          </div>
          <div
            dir="rtl"
            className="rounded-2xl border border-[var(--border)] bg-[var(--accent-soft)] p-5 text-start"
          >
            <p className="text-xs font-bold uppercase tracking-wide lab-accent">{t("rtl")}</p>
            <p className="mt-3 leading-7">{t("sample")}</p>
          </div>
        </div>
      </section>

      <section className="lab-card mt-6 p-5 sm:p-6">
        <h2 className="text-xl font-bold">{t("fallbackTitle")}</h2>
        <p className="mt-2 text-sm leading-6 lab-muted">{t("fallbackDescription")}</p>
      </section>
    </div>
  );
}
