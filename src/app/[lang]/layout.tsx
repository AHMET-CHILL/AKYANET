import type { Metadata, Viewport } from "next";
import { Geologica } from "next/font/google";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { LOCALES, LOCALE_INFO, isLocale } from "@/i18n/config";
import { LocaleProvider } from "@/i18n/client";
import { dict } from "@/i18n/dict";
import { getLocale } from "@/i18n/server";
import { graph, organization, website } from "@/lib/schema";
import { SITE_URL, alternatesFor, site } from "@/lib/site";
import "../globals.css";

const geologica = Geologica({
  variable: "--font-geologica",
  subsets: ["latin", "latin-ext"],
});

/** Üç dil derlemede üretilir; adresler middleware ile eşlenir (src/middleware.ts) */
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = dict[locale].meta;
  return {
    metadataBase: new URL(SITE_URL),
    title: t.title,
    description: t.description,
    applicationName: site.name,
    publisher: site.legalName,
    alternates: alternatesFor("/", locale),
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    openGraph: {
      title: t.title,
      description: t.description,
      url: alternatesFor("/", locale).canonical,
      siteName: site.name,
      locale: LOCALE_INFO[locale].og,
      type: "website",
      images: [{ url: site.ogImage, width: 1200, height: 630, alt: site.name }],
    },
    twitter: { card: "summary_large_image", title: t.title, description: t.description, images: [site.ogImage] },
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={LOCALE_INFO[lang].html} className={geologica.variable}>
      <body>
        <JsonLd data={graph(organization, website)} />
        <LocaleProvider locale={lang}>{children}</LocaleProvider>
      </body>
    </html>
  );
}
