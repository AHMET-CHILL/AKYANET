import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { emailDisclaimer } from "@/lib/about";
import styles from "../page.module.css";
import { JsonLd } from "@/components/json-ld";
import { pageMeta } from "@/lib/site";
import { breadcrumb, graph, webPage } from "@/lib/schema";

export const metadata: Metadata = pageMeta({
  title: `${emailDisclaimer.title} | AKYA Group`,
  description: emailDisclaimer.lead,
  path: "/hakkimizda/e-posta-disclaimer",
});

/* Canlıdaki /hakkimizda/e-posta-disclaimer sayfası, aynı adres ve metin */
export default function EmailDisclaimerPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd
          data={graph(
            webPage("/hakkimizda/e-posta-disclaimer", emailDisclaimer.title, emailDisclaimer.lead),
            breadcrumb([
              ["Hakkımızda", "/hakkimizda"],
              [emailDisclaimer.title, "/hakkimizda/e-posta-disclaimer"],
            ]),
          )}
        />
        <article className={styles.doc}>
          <p className={styles.crumbs}>
            <Link href="/hakkimizda">Hakkımızda</Link>
          </p>
          <h1 className={styles.docTitle}>{emailDisclaimer.title}</h1>
          <p className={styles.docLead}>{emailDisclaimer.lead}</p>
          <h2 className={styles.docHeading}>{emailDisclaimer.heading}</h2>
          {emailDisclaimer.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
