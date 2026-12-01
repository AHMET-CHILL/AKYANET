import type { Metadata } from "next";
import { DEFAULT_LOCALE, LOCALES, LOCALE_INFO, localizePath, type Locale } from "@/i18n/config";
import { contact } from "./contact";

/**
 * Sitenin kimliği: adres, ad, logo, sosyal hesaplar. Arama motorları (metadata,
 * JSON-LD), site haritası, robots ve llms.txt buradan beslenir.
 * Kaynak: yayındaki www.akya.net (kanonik adres www'li; akya.net oraya 308 ile
 * yönleniyor), footer ve Google işletme kaydı (posta kodu, konum).
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.akya.net").replace(/\/$/, "");

export const site = {
  name: "AKYA Group",
  legalName: "AKYA DİJİTAL DÖNÜŞÜM A.Ş.",
  description:
    "Veri merkezi, zayıf akım, DCIM yazılımları, termal ve basınç testleri: kritik tesislerin altyapısını tek ekiple tasarlıyor, kuruyor ve izliyoruz.",
  locale: "tr_TR",
  language: "tr",
  logo: "/brand/akya-kelebek.png",
  /** Paylaşım görseli (1200×630) */
  ogImage: "/og/akya.jpg",
  sameAs: ["https://tr.linkedin.com/company/akya-group", "https://github.com/akya-dev"],
  address: {
    street: "1552. Sokak, Çiğdem Mahallesi, No:1, Kat:4",
    locality: "Çankaya",
    region: "Ankara",
    postalCode: "06530",
    country: "TR",
  },
  geo: { latitude: 39.8832212, longitude: 32.8058129 },
  email: contact.email,
  telephone: "+90-312-511-22-22",
} as const;

export const absolute = (path: string) => (path.startsWith("http") ? path : `${SITE_URL}${path === "/" ? "" : path}`);

/**
 * Kanonik adres ve dil karşılıkları (hreflang). Türkçe adres verilir;
 * x-default Türkçe sürümdür.
 */
export function alternatesFor(path: string, locale: Locale) {
  return {
    canonical: localizePath(path, locale),
    languages: {
      ...Object.fromEntries(LOCALES.map((l) => [LOCALE_INFO[l].html, localizePath(path, l)])),
      "x-default": path,
    },
  };
}

/**
 * Sayfa metadatası: başlık, açıklama, kanonik adres, Open Graph ve X kartı.
 * `locale` verilen (çevrilmiş) sayfada kanonik adres o dilde olur ve üç dilin
 * karşılıkları eklenir. Verilmezse sayfa Türkçe sayılır: henüz çevrilmemiş
 * sayfalar /en ve /it altında da Türkçe sürümü kanonik gösterir.
 * Next, alt sayfadaki openGraph nesnesini üsttekiyle birleştirmez; bu yüzden
 * her sayfa tam nesneyi buradan alır.
 */
export function pageMeta({
  title,
  description,
  path,
  image,
  type = "website",
  published,
  locale,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  published?: string;
  locale?: Locale;
}): Metadata {
  const images = [{ url: image ?? site.ogImage, alt: title }];
  // Dil verilmişse sayfa çevrilmiştir: o dilde kanonik + üç dilin karşılıkları
  const alternates = locale ? alternatesFor(path, locale) : { canonical: path };
  return {
    title,
    description,
    alternates,
    openGraph: {
      title,
      description,
      url: alternates.canonical,
      siteName: site.name,
      locale: LOCALE_INFO[locale ?? DEFAULT_LOCALE].og,
      type,
      images,
      ...(type === "article" && published ? { publishedTime: published } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
