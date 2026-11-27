import type { Metadata } from "next";
import { ContactStudio } from "@/components/contact-studio";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { contact } from "@/lib/contact";
import { JsonLd } from "@/components/json-ld";
import { pageMeta } from "@/lib/site";
import { breadcrumb, graph, ORG_ID, webPage } from "@/lib/schema";

export const metadata: Metadata = pageMeta({ title: "İletişim | AKYA Group", description: contact.lead, path: "/iletisim" });

/** İletişim: "Projeniz mi var?" formu ve formla birlikte kurulan 3B sahne (contact-studio.tsx) */
export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd
          data={graph(
            webPage("/iletisim", "İletişim", contact.lead, "ContactPage", { about: { "@id": ORG_ID } }),
            breadcrumb([["İletişim", "/iletisim"]]),
          )}
        />
        <ContactStudio />
      </main>
      <SiteFooter />
    </>
  );
}
