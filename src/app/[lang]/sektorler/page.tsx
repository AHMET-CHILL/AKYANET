import type { Metadata } from "next";
import { Link } from "@/i18n/client";
import { SectorExplorer } from "@/components/sector-explorer";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { explorerGroups } from "@/lib/sector-view";
import fam from "../cozumler/[slug]/page.module.css";
import styles from "./page.module.css";
import { JsonLd } from "@/components/json-ld";
import { pageMeta } from "@/lib/site";
import { breadcrumb, graph, webPage } from "@/lib/schema";
import { ClosingBackdrop } from "@/components/closing-backdrop";
import { getLocale } from "@/i18n/server";
import { familiesIn, groupName, referencesIn, sectorsIn, subTitle } from "@/i18n/data";

/* Başlık ve giriş cümlesi canlı sitedeki /sektorler sayfasıyla aynı */
const TITLE = "Kritik operasyonlar için sektör odaklı dijital çözümler";
const LEAD =
  "Her sektörün risk, regülasyon ve operasyon dinamiklerini dikkate alarak uygulanabilir teknoloji çözümleri tasarlarız.";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const copy = pageCopy(locale);
  return pageMeta({ title: `${copy.navTitle} | AKYA Group`, description: copy.lead, path: "/sektorler", locale });
}

/*
 * Sektörler: ziyaretçi sektörünü seçer; sağda o sektörün kapsam diyagramı
 * (çalışılan alanlar yanar), tanımı, öne çıkan çözümleri ve sahadaki projeleri
 * değişir. Altta kapanış.
 */
export default async function SectorsPage() {
  const locale = await getLocale();
  const copy = pageCopy(locale);
  const sectors = new Map(sectorsIn(locale).map((sector) => [sector.slug, sector]));
  const families = new Map(familiesIn(locale).map((family) => [family.slug, family]));
  const localizedReferences = referencesIn(locale);
  const referenceTitles = new Map(referencesIn("tr").map((reference, i) => [reference.title, localizedReferences[i].title]));
  const groups = explorerGroups().map((group) => ({
    ...group,
    title: groupName(group.title, locale),
    sectors: group.sectors.map((sector) => ({
      ...sector,
      name: sectors.get(sector.slug)?.name ?? sector.name,
      lead: sectors.get(sector.slug)?.summary ?? sector.lead,
      solutions: sector.solutions.map((solution) => ({ ...solution, name: families.get(solution.slug)?.name ?? solution.name })),
      highlights: sector.highlights.map((highlight) => {
        const slug = highlight.href.split("/").at(-1)!;
        return { ...highlight, title: subTitle(slug, highlight.title, locale) };
      }),
      projects: sector.projects.map((title) => referenceTitles.get(title) ?? title),
    })),
  }));
  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd
          data={graph(webPage("/sektorler", copy.navTitle, copy.lead, "CollectionPage"), breadcrumb([[copy.navTitle, "/sektorler"]]))}
        />
        <section className={styles.head} aria-labelledby="sektorler-baslik">
          <h1 id="sektorler-baslik" className={styles.title}>
            {copy.title}
          </h1>
          <p className={styles.lead}>{copy.lead}</p>
        </section>

        <SectorExplorer groups={groups} />

        <section className={fam.closingWrap} aria-labelledby="kapanis-baslik">
          <div className={fam.closing}>
            <ClosingBackdrop />
            <div>
              <h2 id="kapanis-baslik" className={fam.closingTitle}>
                {copy.closingTitle}
              </h2>
              <p className={fam.closingText}>
                {copy.closingText}
              </p>
            </div>
            <div className={fam.closingActions}>
              <Link href="/iletisim" className={fam.primary}>
                {copy.cta}
              </Link>
              <a href="tel:+903125112222" className={fam.phone}>
                0312 511 22 22
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

function pageCopy(locale: "tr" | "en" | "it") {
  if (locale === "en") return { navTitle: "Sectors", title: "Sector-focused digital solutions for critical operations", lead: "We design practical technology solutions around each sector's risks, regulations and operational dynamics.", closingTitle: "Let's plan the right infrastructure for your sector", closingText: "Let's turn your needs, risks and growth goals into a measurable engineering plan.", cta: "Contact us" };
  if (locale === "it") return { navTitle: "Settori", title: "Soluzioni digitali specifiche per le operazioni critiche", lead: "Progettiamo soluzioni tecnologiche concrete considerando rischi, normative e dinamiche operative di ogni settore.", closingTitle: "Progettiamo insieme l'infrastruttura giusta per il vostro settore", closingText: "Trasformiamo esigenze, rischi e obiettivi di crescita in un piano ingegneristico misurabile.", cta: "Contattateci" };
  return { navTitle: "Sektörler", title: TITLE, lead: LEAD, closingTitle: "Sektörünüz için doğru altyapıyı birlikte planlayalım", closingText: "İhtiyaçlarınızı, risklerinizi ve gelişim hedeflerinizi ölçülebilir bir mühendislik planına dönüştürelim.", cta: "İletişime geçin" };
}
