import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, LOCALE_COOKIE, isLocale, localizePath, negotiate, parsePath } from "@/i18n/config";

/**
 * Dil yönlendirmesi.
 *
 * Neden `middleware.ts` (proxy.ts değil): Next 16'da proxy yalnız Node.js
 * ortamında çalışır; site Cloudflare Workers'ta OpenNext ile yayınlanıyor ve
 * OpenNext'in resmen desteklediği Edge ara katmanıdır (Node ara katmanı orada
 * "deneysel, desteklenmiyor"). Next'in geçiş belgesi Edge gerekiyorsa
 * middleware'de kalmayı söylüyor.
 *
 * - /en/projects → içeride /en/projeler rotası. Bölüm adı Türkçe yazılmışsa
 *   (/en/projeler) çevrilmiş adrese yönlenir.
 * - /tr/… → öneksiz Türkçe adrese yönlenir.
 * - Öneksiz adres (Türkçe): ziyaretçi daha önce bayraktan dil seçtiyse (çerez)
 *   ya da tarayıcısı İngilizce/İtalyanca istiyorsa o dile yönlenir; yoksa
 *   içeride /tr rotasına eşlenir. Botlar ve sayfa içi veri istekleri yönlenmez.
 */
const BOT = /bot|crawl|spider|slurp|facebookexternalhit|embedly|preview|lighthouse|headless/i;

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const { locale, path, prefixed } = parsePath(pathname);

  if (prefixed && locale === DEFAULT_LOCALE) {
    return NextResponse.redirect(new URL(path + search, request.url), 308);
  }

  if (prefixed) {
    const canonical = localizePath(path, locale);
    if (canonical !== pathname) return NextResponse.redirect(new URL(canonical + search, request.url), 308);
    return NextResponse.rewrite(new URL(`/${locale}${path === "/" ? "" : path}${search}`, request.url));
  }

  // Öneksiz (Türkçe) adres: ilk ziyarette tercih edilen dile yönlendir
  const isPageLoad = request.method === "GET" && !request.headers.has("rsc") && !request.headers.has("next-router-prefetch");
  const isBot = BOT.test(request.headers.get("user-agent") ?? "");
  if (isPageLoad && !isBot) {
    const saved = request.cookies.get(LOCALE_COOKIE)?.value;
    const wanted = isLocale(saved) ? saved : negotiate(request.headers.get("accept-language"));
    if (wanted !== DEFAULT_LOCALE) {
      const res = NextResponse.redirect(new URL(localizePath(path, wanted) + search, request.url), 307);
      res.headers.set("Vary", "Accept-Language, Cookie");
      return res;
    }
  }

  return NextResponse.rewrite(new URL(`/${DEFAULT_LOCALE}${path === "/" ? "" : path}${search}`, request.url));
}

export const config = {
  // _next, dosyalar (nokta içeren adresler: görseller, robots.txt, sitemap.xml, llms.txt) hariç
  matcher: ["/((?!_next|.*\\..*).*)"],
};
