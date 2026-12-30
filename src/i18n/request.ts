import { hasLocale } from "next-intl";
import { getRequestConfig as createGetRequestConfig } from "next-intl/server";

import { routing } from "@/i18n/routing";

const getRequestConfig = createGetRequestConfig(async ({ requestLocale }) => {
  const requestedLocale = await requestLocale;
  const locale = hasLocale(routing.locales, requestedLocale)
    ? requestedLocale
    : routing.defaultLocale;

  const [englishMessages, localizedMessages] = await Promise.all([
    import(`../../messages/${routing.defaultLocale}.json`),
    locale === routing.defaultLocale
      ? Promise.resolve(null)
      : import(`../../messages/${locale}.json`),
  ]);

  return {
    locale,
    messages: {
      ...englishMessages.default,
      ...localizedMessages?.default,
    },
  };
});

export default getRequestConfig;
