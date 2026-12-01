import type { Metadata } from "next";
import { ContactStudio } from "@/components/contact-studio";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { JsonLd } from "@/components/json-ld";
import { localizePath } from "@/i18n/config";
import { dict } from "@/i18n/dict";
import { getLocale } from "@/i18n/server";
import { pageMeta } from "@/lib/site";
import { breadcrumb, graph, ORG_ID, webPage } from "@/lib/schema";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = dict[locale];
  return pageMeta({ title: `${t.nav.contact} | AKYA Group`, description: t.contact.lead, path: "/iletisim", locale });
}

/** İletişim: "Projeniz mi var?" formu ve formla birlikte kurulan 3B sahne (contact-studio.tsx) */
export default async function ContactPage() {
  const locale = await getLocale();
  const t = dict[locale];
  const path = localizePath("/iletisim", locale);
  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd
          data={graph(
            webPage(path, t.nav.contact, t.contact.lead, "ContactPage", { about: { "@id": ORG_ID } }),
            breadcrumb([[t.nav.contact, path]]),
          )}
        />
        <ContactStudio />
      </main>
      <SiteFooter />
    </>
  );
}
