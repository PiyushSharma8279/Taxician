import { NextResponse, type NextRequest } from "next/server";
import { defaultLang, isLang } from "@/lib/i18n";

/**
 * German is served without a prefix (techcodence.de/services/seo-agentur), English under /en.
 * Unprefixed paths are rewritten to the /de route; visible /de/... URLs redirect to the clean one.
 */
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const segment = url.pathname.split("/")[1];

  if (segment === defaultLang) {
    url.pathname = url.pathname.slice(defaultLang.length + 1) || "/";
    return NextResponse.redirect(url, 308);
  }
  if (segment && isLang(segment)) return;

  url.pathname = `/${defaultLang}${url.pathname === "/" ? "" : url.pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip API routes, Next.js internals, generated images and any file with an extension.
  matcher: ["/((?!api|_next|.*opengraph-image|.*\\..*).*)"],
};
