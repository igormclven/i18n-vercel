import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";

export default async function LocalizedNotFound() {
  const t = await getTranslations("notFound");

  return (
    <div className="mx-auto grid min-h-[60vh] max-w-3xl place-items-center px-4 py-16 text-center sm:px-6">
      <div className="lab-card w-full p-8 sm:p-12">
        <p className="font-mono text-sm font-bold lab-accent">404</p>
        <h1 className="mt-3 text-3xl font-black sm:text-4xl">{t("title")}</h1>
        <p className="mt-3 leading-7 lab-muted">{t("description")}</p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-bold text-white"
        >
          {t("action")}
        </Link>
      </div>
    </div>
  );
}
