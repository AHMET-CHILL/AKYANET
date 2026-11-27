import type { Metadata } from "next";
import { InsightCards } from "@/components/insight-cards";
import { PageClosing } from "@/components/page-closing";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { insights, insightsPage } from "@/lib/insights";
import fam from "../cozumler/[slug]/page.module.css";
import styles from "../referanslar/page.module.css";

export const metadata: Metadata = { title: `${insightsPage.title} | AKYA Group`, description: insightsPage.lead };

/* Teknik içgörüler: canlıdaki /teknik-icgoruler; başlık, 8 yazı kartı, kapanış */
export default function InsightsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className={styles.head} aria-labelledby="icgoruler-baslik">
          <h1 id="icgoruler-baslik" className={styles.title}>
            {insightsPage.title}
          </h1>
          <p className={styles.lead}>{insightsPage.lead}</p>
        </section>
        <section className={fam.block} aria-label="Yazılar">
          <InsightCards items={insights} />
        </section>
        <PageClosing title={insightsPage.closingTitle} text={insightsPage.closingText} />
      </main>
      <SiteFooter />
    </>
  );
}
