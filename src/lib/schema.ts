import { localizePath, parsePath } from "@/i18n/config";
import { solutionFamilies } from "./solutions";
import { absolute, SITE_URL, site } from "./site";

/**
 * JSON-LD (schema.org). Kuruluş ve web sitesi bir kez, kök düzende tanımlanır;
 * sayfalar onlara @id ile bağlanır (Google'ın önerdiği "bağlı grafik").
 */
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

type Node = Record<string, unknown>;

export const organization: Node = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: site.name,
  legalName: site.legalName,
  url: absolute("/"),
  logo: { "@type": "ImageObject", url: absolute(site.logo) },
  image: absolute(site.ogImage),
  description: site.description,
  email: site.email,
  telephone: site.telephone,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  location: {
    "@type": "Place",
    geo: { "@type": "GeoCoordinates", latitude: site.geo.latitude, longitude: site.geo.longitude },
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    telephone: site.telephone,
    email: site.email,
    areaServed: "TR",
    availableLanguage: ["tr"],
  },
  sameAs: site.sameAs,
  knowsAbout: solutionFamilies.map((f) => f.name),
};

export const website: Node = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: absolute("/"),
  name: site.name,
  inLanguage: site.language,
  publisher: { "@id": ORG_ID },
};

/** Sayfanın kendisi: WebPage (ya da AboutPage, ContactPage, CollectionPage...) */
export function webPage(path: string, name: string, description: string, type = "WebPage", extra: Node = {}): Node {
  return {
    "@type": type,
    "@id": `${absolute(path)}#webpage`,
    url: absolute(path),
    name,
    description,
    inLanguage: parsePath(path).locale,
    isPartOf: { "@id": WEBSITE_ID },
    ...extra,
  };
}

/** Sayfa yolu: [["Projeler", "/projeler"], ["KoçSistem", "/projeler/..."]] (ana sayfa kendiliğinden eklenir) */
export function breadcrumb(items: [string, string][]): Node {
  // Kırıntıların dili ilk adresin dilinden (/en/… → İngilizce ana sayfa)
  const locale = items.length ? parsePath(items[0][1]).locale : "tr";
  const home = { tr: "Ana sayfa", en: "Home", it: "Home" }[locale];
  const all: [string, string][] = [[home, localizePath("/", locale)], ...items];
  return {
    "@type": "BreadcrumbList",
    itemListElement: all.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: absolute(path),
    })),
  };
}

/** Bir hizmet (çözüm ailesi ya da alt çözüm) */
export function service(path: string, name: string, description: string, category?: string, image?: string): Node {
  return {
    "@type": "Service",
    "@id": `${absolute(path)}#service`,
    name,
    description,
    url: absolute(path),
    serviceType: category ?? name,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "Türkiye" },
    ...(image ? { image: absolute(image) } : {}),
  };
}

/** Birden çok düğümü tek <script> içinde @graph olarak verir */
export const graph = (...nodes: Node[]) => ({ "@context": "https://schema.org", "@graph": nodes });

/** Sık sorulan sorular (ana sayfadaki SSS) */
export function faqPage(items: { q: string; a: string }[]): Node {
  return {
    "@type": "FAQPage",
    "@id": `${absolute("/")}#faq`,
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** Sıralı bağlantı listesi: [ad, yol] */
export function itemList(items: [string, string][]): Node {
  return {
    "@type": "ItemList",
    numberOfItems: items.length,
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, url: absolute(path) })),
  };
}

/** Proje ya da referans: AKYA Group'un yaptığı iş (CreativeWork; schema.org'da "proje" türü yok) */
export function caseStudy(
  path: string,
  name: string,
  description: string,
  o: { client?: string; location?: string; keywords?: string; benefit?: string; image?: string } = {},
): Node {
  return {
    "@type": "CreativeWork",
    "@id": `${absolute(path)}#work`,
    name,
    description,
    url: absolute(path),
    inLanguage: site.language,
    creator: { "@id": ORG_ID },
    ...(o.client ? { funder: { "@type": "Organization", name: o.client } } : {}),
    ...(o.location ? { contentLocation: { "@type": "Place", name: o.location } } : {}),
    ...(o.keywords ? { keywords: o.keywords } : {}),
    ...(o.benefit ? { abstract: o.benefit } : {}),
    ...(o.image ? { image: absolute(o.image) } : {}),
  };
}

/** Teknik içgörü yazısı */
export function article(
  path: string,
  a: { headline: string; description: string; image?: string; date?: string; section?: string },
): Node {
  return {
    "@type": "TechArticle",
    "@id": `${absolute(path)}#article`,
    headline: a.headline,
    description: a.description,
    url: absolute(path),
    mainEntityOfPage: { "@id": `${absolute(path)}#webpage` },
    inLanguage: site.language,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    ...(a.image ? { image: absolute(a.image) } : {}),
    ...(a.date ? { datePublished: a.date } : {}),
    ...(a.section ? { articleSection: a.section } : {}),
  };
}
