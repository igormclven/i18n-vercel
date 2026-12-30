import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

import { Link } from "@/i18n/navigation";
import { isLocale } from "@/lib/locale";

type PageProps = {
  params: Promise<{ locale: string }>;
};

const routingExample = `export const routing = defineRouting({
  locales: ["en", "es", "fr", "zh-Hans", "ar", "he"],
  defaultLocale: "en",
  localePrefix: "always",
});`;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const t = await getTranslations({ locale, namespace: "guide" });
  return {
    title: t("title"),
    description: t("subtitle"),
    alternates: { canonical: `/${locale}/guia` },
  };
}

export default async function GuidePage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = await getTranslations("guide");
  const steps = [
    { title: t("step1Title"), text: t("step1Text") },
    { title: t("step2Title"), text: t("step2Text") },
    { title: t("step3Title"), text: t("step3Text") },
  ];
  const precedence = ["path", "cookie", "header", "default"] as const;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-16">
      <header className="max-w-3xl">
        <span className="lab-chip">{t("eyebrow")}</span>
        <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl">{t("title")}</h1>
        <p className="mt-4 text-base leading-8 lab-muted">{t("subtitle")}</p>
      </header>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <section className="lab-card p-5 sm:p-6">
          <h2 className="text-xl font-bold">{t("stackTitle")}</h2>
          <p className="mt-2 text-sm leading-7 lab-muted">{t("stackText")}</p>
        </section>
        <section className="lab-card p-5 sm:p-6">
          <h2 className="text-xl font-bold">{t("routingTitle")}</h2>
          <p className="mt-2 text-sm leading-7 lab-muted">{t("routingText")}</p>
          <ol className="mt-4 space-y-2 text-sm">
            {precedence.map((key) => (
              <li key={key} className="rounded-xl bg-[var(--accent-soft)] px-3 py-2 font-semibold">
                {t(`precedence.${key}`)}
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section className="mt-6 grid gap-4 md:grid-cols-3">
        {steps.map((step) => (
          <article key={step.title} className="lab-card p-5">
            <h2 className="font-bold">{step.title}</h2>
            <p className="mt-2 text-sm leading-6 lab-muted">{step.text}</p>
          </article>
        ))}
      </section>

      <section className="lab-card mt-6 p-5 sm:p-6">
        <h2 className="text-xl font-bold">{t("codeTitle")}</h2>
        <pre className="lab-code mt-4" dir="ltr">
          <code>{routingExample}</code>
        </pre>
      </section>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <section className="lab-card p-5 sm:p-6">
          <h2 className="text-xl font-bold">{t("addLocaleTitle")}</h2>
          <p className="mt-2 text-sm leading-7 lab-muted">{t("addLocaleText")}</p>
        </section>
        <section className="lab-card p-5 sm:p-6">
          <h2 className="text-xl font-bold">{t("deployTitle")}</h2>
          <p className="mt-2 text-sm leading-7 lab-muted">{t("deployText")}</p>
        </section>
      </div>

      <Link
        href="/"
        className="mt-8 inline-flex rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-bold text-white"
      >
        {t("backHome")} →
      </Link>
    </div>
  );
}
