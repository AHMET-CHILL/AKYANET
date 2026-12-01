import type { Metadata } from "next";
import { Link } from "@/i18n/client";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { aboutIn } from "@/i18n/about";
import styles from "../page.module.css";
import { JsonLd } from "@/components/json-ld";
import { pageMeta } from "@/lib/site";
import { breadcrumb, graph, webPage } from "@/lib/schema";
import { getLocale } from "@/i18n/server";
import type { Locale } from "@/i18n/config";

const disclaimerIn = (locale: Locale) => {
  const { emailDisclaimer, ui } = aboutIn(locale);
  return { about: ui.page, ...emailDisclaimer };
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = disclaimerIn(locale);
  return pageMeta({ title: `${t.title} | AKYA Group`, description: t.lead, path: "/hakkimizda/e-posta-disclaimer", locale });
}

/* Canlıdaki /hakkimizda/e-posta-disclaimer sayfası, aynı adres ve metin */
export default async function EmailDisclaimerPage() {
  const locale = await getLocale();
  const t = disclaimerIn(locale);
  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd
          data={graph(
            webPage("/hakkimizda/e-posta-disclaimer", t.title, t.lead),
            breadcrumb([
              [t.about, "/hakkimizda"],
              [t.title, "/hakkimizda/e-posta-disclaimer"],
            ]),
          )}
        />
        <article className={styles.doc}>
          <p className={styles.crumbs}>
            <Link href="/hakkimizda">{t.about}</Link>
          </p>
          <h1 className={styles.docTitle}>{t.title}</h1>
          <p className={styles.docLead}>{t.lead}</p>
          <h2 className={styles.docHeading}>{t.heading}</h2>
          {t.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
