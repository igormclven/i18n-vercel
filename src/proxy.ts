import { NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";

import { routing } from "@/i18n/routing";
import { defaultLocale, isLocale, normalizeLegacyPathname } from "@/lib/locale";

const handleI18n = createMiddleware(routing);

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const normalizedPathname = normalizeLegacyPathname(pathname);

  if (normalizedPathname !== pathname) {
    const url = request.nextUrl.clone();
    url.pathname = normalizedPathname;
    return NextResponse.redirect(url, 308);
  }

  const firstSegment = pathname.split("/").filter(Boolean)[0];
  if (firstSegment && !isLocale(firstSegment)) {
    const url = request.nextUrl.clone();
    const segments = pathname.split("/").filter(Boolean);
    url.pathname = `/${defaultLocale}/${segments.join("/")}`;
    return NextResponse.rewrite(url);
  }

  return handleI18n(request);
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
