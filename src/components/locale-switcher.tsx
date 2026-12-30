"use client";

import { useLocale, useTranslations } from "next-intl";

import { Link, usePathname } from "@/i18n/navigation";
import { locales, localeMeta, type Locale } from "@/lib/locale";

export function LocaleSwitcher() {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const t = useTranslations("common");

  return (
    <nav
      aria-label={t("language")}
      className="flex max-w-full flex-wrap items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--card)] p-1"
    >
      {locales.map((item) => {
        const active = item === locale;
        return (
          <Link
            key={item}
            href={pathname}
            locale={item}
            hrefLang={item}
            aria-current={active ? "page" : undefined}
            className={`rounded-full px-2.5 py-1.5 text-xs font-semibold transition-colors ${
              active
                ? "bg-[var(--accent)] text-white"
                : "lab-muted hover:bg-[var(--accent-soft)] hover:text-[var(--foreground)]"
            }`}
          >
            {localeMeta[item].label}
          </Link>
        );
      })}
    </nav>
  );
}
