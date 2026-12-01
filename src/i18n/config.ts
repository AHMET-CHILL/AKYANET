/**
 * Site dilleri ve adresler.
 *
 * Türkçe varsayılan dildir ve öneksiz adreslerde durur (/projeler). İngilizce
 * ve İtalyanca kendi önekleriyle, bölüm adları çevrilmiş olarak durur
 * (/en/projects, /it/progetti). İçeride bütün diller aynı rotaları kullanır:
 * proxy, /en/projects adresini /en/projeler rotasına, /projeler adresini
 * /tr/projeler rotasına eşler (src/proxy.ts).
 *
 * Kayıt adları (proje, çözüm, sektör adres kısaltmaları) şimdilik her dilde
 * Türkçe kalır; yalnız bölüm adları çevrilir.
 */

export const LOCALES = ["tr", "en", "it"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "tr";

export const isLocale = (v: string | undefined): v is Locale => !!v && (LOCALES as readonly string[]).includes(v);

/** Dil seçicide görünen ad ve HTML/Open Graph kodları */
export const LOCALE_INFO: Record<Locale, { name: string; short: string; html: string; og: string }> = {
  tr: { name: "Türkçe", short: "TR", html: "tr", og: "tr_TR" },
  en: { name: "English", short: "EN", html: "en", og: "en_GB" },
  it: { name: "Italiano", short: "IT", html: "it", og: "it_IT" },
};

/** Ziyaretçinin seçtiği dil bu çerezde tutulur (otomatik seçimin önüne geçer) */
export const LOCALE_COOKIE = "NEXT_LOCALE";

/** Adres bölümlerinin çevirisi (Türkçe → dil) */
const SEGMENTS: Record<string, Record<Exclude<Locale, "tr">, string>> = {
  cozumler: { en: "solutions", it: "soluzioni" },
  sektorler: { en: "sectors", it: "settori" },
  markalar: { en: "brands", it: "marchi" },
  projeler: { en: "projects", it: "progetti" },
  referanslar: { en: "references", it: "referenze" },
  "teknik-icgoruler": { en: "insights", it: "approfondimenti" },
  hakkimizda: { en: "about", it: "chi-siamo" },
  iletisim: { en: "contact", it: "contatti" },
  "ar-ge-portfoyu": { en: "rd-portfolio", it: "portfolio-ricerca" },
  "e-posta-disclaimer": { en: "email-disclaimer", it: "disclaimer-email" },
  "genel-basvuru": { en: "general-application", it: "candidatura-spontanea" },
  "is-gelistirme-ekibi": { en: "business-development-team", it: "team-sviluppo-commerciale" },
  tamamlanan: { en: "completed", it: "completati" },
  "devam-eden": { en: "ongoing", it: "in-corso" },
};

/** Dil → (çevrilmiş bölüm → Türkçe bölüm) */
const REVERSE: Record<string, Record<string, string>> = { en: {}, it: {} };
for (const [tr, t] of Object.entries(SEGMENTS)) {
  REVERSE.en[t.en] = tr;
  REVERSE.it[t.it] = tr;
}

const splitSuffix = (href: string) => {
  const i = href.search(/[?#]/);
  return i === -1 ? [href, ""] : [href.slice(0, i), href.slice(i)];
};

/**
 * Türkçe site içi adresi verilen dile çevirir: ("/projeler/x", "en") → "/en/projects/x".
 * Dış adresler, "#…" ve dosya adresleri olduğu gibi döner.
 */
export function localizePath(href: string, locale: Locale): string {
  if (locale === DEFAULT_LOCALE || !href.startsWith("/") || href.startsWith("//")) return href;
  const [path, suffix] = splitSuffix(href);
  if (/\.[a-z0-9]+$/i.test(path)) return href; // görsel, pdf vb.
  const target = locale as Exclude<Locale, "tr">;
  const segs = path.split("/").filter(Boolean).map((s) => SEGMENTS[s]?.[target] ?? s);
  return `/${locale}${segs.length ? "/" + segs.join("/") : ""}${suffix}`;
}

/**
 * Ziyaretçinin gördüğü adresten dili ve Türkçe rota adresini çıkarır:
 * "/en/projects/x" → { locale: "en", path: "/projeler/x" }; "/projeler" → { locale: "tr", path: "/projeler" }.
 */
export function parsePath(pathname: string): { locale: Locale; path: string; prefixed: boolean } {
  const segs = pathname.split("/").filter(Boolean);
  const first = segs[0];
  if (first === "en" || first === "it") {
    const rest = segs.slice(1).map((s) => REVERSE[first][s] ?? s);
    return { locale: first, path: "/" + rest.join("/"), prefixed: true };
  }
  if (first === "tr") return { locale: "tr", path: "/" + segs.slice(1).join("/"), prefixed: true };
  return { locale: "tr", path: pathname || "/", prefixed: false };
}

/**
 * Accept-Language başlığından dil: Türkçe isteyen Türkçe, İtalyanca isteyen
 * İtalyanca, İngilizce isteyen İngilizce görür. Desteklenmeyen bir dil (ör.
 * Almanca) isteyen yabancı ziyaretçi İngilizce görür. Başlık hiç yoksa
 * (arama motoru botları çoğunlukla göndermez) Türkçe.
 */
export function negotiate(header: string | null): Locale {
  if (!header) return DEFAULT_LOCALE;
  const langs = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().toLowerCase().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      return { base: tag.split("-")[0], q: q ? Number(q.trim().slice(2)) : 1 };
    })
    .filter((l) => l.base && l.base !== "*" && l.q > 0)
    .sort((a, b) => b.q - a.q);
  for (const l of langs) if (isLocale(l.base)) return l.base;
  return langs.length ? "en" : DEFAULT_LOCALE;
}
