import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

import { HomeContent } from "@/components/home-content";
import { normalizeCountryCode } from "@/lib/country";
import { isLocale } from "@/lib/locale";

type PageProps = {
  params: Promise<{ locale: string; country: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const t = await getTranslations({ locale, namespace: "home" });
  return {
    title: t("title"),
    description: t("subtitle"),
    robots: { index: false, follow: true },
    alternates: { canonical: `/${locale}` },
  };
}

export default async function LegacyCountryPage({ params }: PageProps) {
  const { locale, country } = await params;
  if (!isLocale(locale)) notFound();

  const code = normalizeCountryCode(country);
  if (!code) notFound();

  return <HomeContent country={{ code, source: "url" }} />;
}
