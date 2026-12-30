"use client";

import type { ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";

import { Link, usePathname } from "@/i18n/navigation";
import { LocaleSwitcher } from "@/components/locale-switcher";
import type { Locale } from "@/lib/locale";

const navigation = [
  { href: "/", key: "home" },
  { href: "/laboratorio", key: "lab" },
  { href: "/guia", key: "guide" },
] as const;

export function SiteShell({ children }: { children: ReactNode }) {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const t = useTranslations("common");

  return (
    <div className="min-h-screen">
      <a
        href="#main-content"
        className="sr-only z-50 rounded-full bg-[var(--accent)] px-4 py-2 text-white focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
      >
        {t("skip")}
      </a>

      <header className="border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--background)_84%,transparent)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <Link
            href="/"
            locale={locale}
            className="flex items-center gap-3 self-start text-lg font-black tracking-tight"
          >
            <span className="grid size-9 place-items-center rounded-2xl bg-[var(--accent)] text-white">
              i18n
            </span>
            <span>{t("brand")}</span>
          </Link>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <nav
              aria-label={t("brand")}
              className="flex items-center gap-1 overflow-x-auto rounded-full border border-[var(--border)] bg-[var(--card)] p-1"
            >
              {navigation.map((item) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    locale={locale}
                    aria-current={active ? "page" : undefined}
                    className={`whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-semibold transition-colors ${
                      active
                        ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "lab-muted hover:text-[var(--foreground)]"
                    }`}
                  >
                    {t(`nav.${item.key}`)}
                  </Link>
                );
              })}
            </nav>
            <LocaleSwitcher />
          </div>
        </div>
      </header>

      <main id="main-content">{children}</main>

      <footer className="border-t border-[var(--border)] px-4 py-8 text-center text-sm lab-muted sm:px-6">
        {t("footer")}
      </footer>
    </div>
  );
}
