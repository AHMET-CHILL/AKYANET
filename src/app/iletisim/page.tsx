import type { Metadata } from "next";
import { ContactStudio } from "@/components/contact-studio";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { contact } from "@/lib/contact";

export const metadata: Metadata = {
  title: "İletişim | AKYA Group",
  description: contact.lead,
};

/** İletişim: "Projeniz mi var?" formu ve formla birlikte kurulan 3B sahne (contact-studio.tsx) */
export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <ContactStudio />
      </main>
      <SiteFooter />
    </>
  );
}
