import { NextResponse, type NextRequest } from "next/server";
import { defaultLang, isLang } from "@/lib/i18n";

function preferredLang(request: NextRequest) {
  const header = request.headers.get("accept-language") ?? "";
  const first = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q)
    .find((l) => l.tag.startsWith("de") || l.tag.startsWith("en"));
  return first ? first.tag.slice(0, 2) : defaultLang;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const segment = pathname.split("/")[1];
  if (segment && isLang(segment)) return;

  request.nextUrl.pathname = `/${preferredLang(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Skip API routes, Next.js internals and any file with an extension (sitemap.xml, robots.txt, icon.svg …).
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
