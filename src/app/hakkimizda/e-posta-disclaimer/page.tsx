import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { emailDisclaimer } from "@/lib/about";
import styles from "../page.module.css";

export const metadata: Metadata = { title: `${emailDisclaimer.title} | AKYA Group`, description: emailDisclaimer.lead };

/* Canlıdaki /hakkimizda/e-posta-disclaimer sayfası, aynı adres ve metin */
export default function EmailDisclaimerPage() {
  return (
    <>
      <SiteHeader />
      <main>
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
