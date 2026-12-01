import type { Metadata } from "next";
import { InsightCards } from "@/components/insight-cards";
import { PageClosing } from "@/components/page-closing";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { insightsPage } from "@/lib/insights";
import fam from "../cozumler/[slug]/page.module.css";
import styles from "../referanslar/page.module.css";
import { JsonLd } from "@/components/json-ld";
import { pageMeta } from "@/lib/site";
import { breadcrumb, graph, webPage } from "@/lib/schema";
import { getLocale } from "@/i18n/server";
import { insightsIn } from "@/i18n/insights";
import type { Locale } from "@/i18n/config";

const pageIn = (locale: Locale) => ({
  tr: insightsPage,
  en: { title: "Technical insights", lead: "Technical assessments, application notes and engineering perspectives on data centres, digital infrastructure, testing, analysis and sustainability.", closingTitle: "Let’s assess your facility’s requirements", closingText: "Let’s create a measurable, practical and sustainable engineering approach for your critical infrastructure.", articles: "Articles" },
  it: { title: "Approfondimenti tecnici", lead: "Valutazioni tecniche, note applicative e contenuti ingegneristici su data center, infrastrutture digitali, test, analisi e sostenibilità.", closingTitle: "Valutiamo le esigenze del vostro impianto", closingText: "Creiamo un approccio ingegneristico misurabile, concreto e sostenibile per la vostra infrastruttura critica.", articles: "Articoli" },
}[locale]);

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = pageIn(locale);
  return pageMeta({ title: `${t.title} | AKYA Group`, description: t.lead, path: "/teknik-icgoruler", locale });
}

/* Teknik içgörüler: canlıdaki /teknik-icgoruler; başlık, 8 yazı kartı, kapanış */
export default async function InsightsPage() {
  const locale = await getLocale();
  const t = pageIn(locale);
  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd
          data={graph(
            webPage("/teknik-icgoruler", t.title, t.lead, "CollectionPage"),
            breadcrumb([[t.title, "/teknik-icgoruler"]]),
          )}
        />
        <section className={styles.head} aria-labelledby="icgoruler-baslik">
          <h1 id="icgoruler-baslik" className={styles.title}>
            {t.title}
          </h1>
          <p className={styles.lead}>{t.lead}</p>
        </section>
        <section className={fam.block} aria-label={"articles" in t ? t.articles : "Yazılar"}>
          <InsightCards items={insightsIn(locale)} />
        </section>
        <PageClosing title={t.closingTitle} text={t.closingText} />
      </main>
      <SiteFooter />
    </>
  );
}
