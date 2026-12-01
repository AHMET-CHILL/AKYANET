import type { Metadata } from "next";
import { Link } from "@/i18n/client";
import { Suspense } from "react";
import { CatalogGrid } from "@/components/catalog-grid";
import { PageClosing } from "@/components/page-closing";
import { SectionNav } from "@/components/section-nav";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WorldFootprint } from "@/components/world-footprint";
import { visibleProjects } from "@/lib/catalog";
import styles from "./page.module.css";
import { JsonLd } from "@/components/json-ld";
import { pageMeta } from "@/lib/site";
import { breadcrumb, graph, itemList, webPage } from "@/lib/schema";

const LEAD = "Sahadan buluta, sensörden yapay zekâya: dört kıtada teslim edilen projeler ve arkalarındaki kurumlar.";

import { getLocale } from "@/i18n/server";
import { catalogSectorsIn, projectsIn } from "@/i18n/data";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const copy = pageCopy(locale);
  return pageMeta({ title: `${copy.navTitle} | AKYA Group`, description: copy.lead, path: "/projeler", locale });
}

/*
 * Projeler: AKYA Group Proje Kataloğu'nun sitedeki karşılığı. Okuma düzeni:
 * her bölüm bir başlık ve ne yapılacağını söyleyen tek cümleyle açılır;
 * sayfa içi çubuk bölümler arasında yol gösterir. Sıra: başlık ve rakamlar,
 * üç çalışma alanı, ülkeler (harita), sektöre göre süzülen 20 proje,
 * Ar-Ge portföyü ve veri merkezi referansları, kapanış.
 */
export default async function ProjectsPage() {
  const locale = await getLocale();
  const copy = pageCopy(locale);
  const projects = projectsIn(locale).filter((project) => visibleProjects.some((visible) => visible.slug === project.slug));
  const sectors = catalogSectorsIn(locale);
  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd
          data={graph(
            webPage("/projeler", copy.navTitle, copy.lead, "CollectionPage", {
              mainEntity: itemList(projects.map((p) => [p.title, `/projeler/${p.slug}`])),
            }),
            breadcrumb([[copy.navTitle, "/projeler"]]),
          )}
        />
        <header className={styles.head}>
          <h1 className={styles.title}>{copy.title}</h1>
          <p className={styles.lead}>{copy.lead}</p>
          <dl className={styles.stats}>
            {copy.stats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <SectionNav items={copy.sections} label={copy.onPage} />

        <section id="alanlar" className={styles.section} aria-labelledby="alanlar-baslik">
          <div className={styles.sectionHead}>
            <h2 id="alanlar-baslik" className={styles.h2}>
              {copy.areasTitle}
            </h2>
            <p className={styles.intro}>{copy.areasLead}</p>
          </div>
          <ul className={styles.pillars}>
            {copy.pillars.map((p) => (
              <li key={p.name}>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="ulkeler" className={styles.section} aria-labelledby="ulkeler-baslik">
          <div className={styles.sectionHead}>
            <h2 id="ulkeler-baslik" className={styles.h2}>
              {copy.countriesTitle}
            </h2>
            <p className={styles.intro}>{copy.countriesLead}</p>
          </div>
          <WorldFootprint />
        </section>

        <section id="projeler" className={styles.section} aria-labelledby="projeler-baslik">
          <div className={styles.sectionHead}>
            <h2 id="projeler-baslik" className={styles.h2}>
              {copy.allTitle}
            </h2>
            <p className={styles.intro}>
              {copy.allLead(projects.length)}
            </p>
          </div>
          <Suspense fallback={null}>
            <CatalogGrid projects={projects} sectors={sectors} />
          </Suspense>
        </section>

        <section id="diger" className={styles.section} aria-labelledby="diger-baslik">
          <div className={styles.sectionHead}>
            <h2 id="diger-baslik" className={styles.h2}>
              {copy.moreTitle}
            </h2>
            <p className={styles.intro}>
              {copy.moreLead}
            </p>
          </div>
          <ul className={styles.more}>
            <li>
              <Link href="/projeler/akya-global" className={styles.moreCard}>
                <span className={styles.moreTitle}>AKYA Global</span>
                <span className={styles.moreText}>
                  {copy.globalText}
                </span>
                <span className={styles.moreLink}>{copy.globalLink}</span>
              </Link>
            </li>
            <li>
              <Link href="/projeler/ar-ge-portfoyu" className={styles.moreCard}>
                <span className={styles.moreTitle}>{copy.rdTitle}</span>
                <span className={styles.moreText}>
                  {copy.rdText}
                </span>
                <span className={styles.moreLink}>{copy.rdLink}</span>
              </Link>
            </li>
            <li>
              <Link href="/referanslar" className={styles.moreCard}>
                <span className={styles.moreTitle}>{copy.refsTitle}</span>
                <span className={styles.moreText}>
                  {copy.refsText}
                </span>
                <span className={styles.moreLink}>{copy.refsLink}</span>
              </Link>
            </li>
          </ul>
        </section>

        <PageClosing
          title={copy.closingTitle}
          text={copy.closingText}
        />
      </main>
      <SiteFooter />
    </>
  );
}

function pageCopy(locale: "tr" | "en" | "it") {
  const base = { sections: [] as { id: string; label: string }[], stats: [] as { value: string; label: string }[], pillars: [] as { name: string; text: string }[] };
  if (locale === "en") return { ...base, navTitle: "Projects", title: "Our projects", lead: "From field to cloud, sensors to artificial intelligence: projects delivered across four continents and the organisations behind them.", stats: [{ value: "16", label: "countries" }, { value: "4", label: "continents" }, { value: "20", label: "featured projects" }, { value: "50+", label: "organisations and partners" }], sections: [{ id: "alanlar", label: "Our fields" }, { id: "ulkeler", label: "Countries" }, { id: "projeler", label: "All projects" }, { id: "diger", label: "Global, R&D, data centres" }], onPage: "On this page", areasTitle: "We work across three fields", areasLead: "Engineering, software and analysis capabilities come together in one project structure.", pillars: [{ name: "Digital infrastructure", text: "Data centres, low-voltage systems, networks and field installations." }, { name: "Software and monitoring", text: "DCIM, SCADA, integrations, reporting and operational visibility." }, { name: "Testing and sustainability", text: "Thermal and pressure testing, PoE, carbon and water analysis." }], countriesTitle: "Projects in 16 countries", countriesLead: "Choose a country on the map or in the list to see its projects.", allTitle: "All projects", allLead: (n: number) => `${n} projects in our catalogue. Filter by sector and open a card to read the details.`, moreTitle: "AKYA Global, R&D and data centres", moreLead: "Our international work, R&D portfolio and data centre references each have a dedicated page.", globalText: "Projects outside Türkiye across Europe, the Middle East, Africa and the Americas.", globalLink: "View international projects", rdTitle: "Our R&D portfolio", rdText: "R&D projects delivered with our group companies and the sectors using our technologies.", rdLink: "View the R&D portfolio", refsTitle: "Our data centre references", refsText: "Work delivered for RTÜK, Türk Telekom, the Ministry of Environment and PTT data centres.", refsLink: "View references", closingTitle: "Let's assess your project together", closingText: "Let's assess your site requirements, existing infrastructure and goals to define a practical solution scope." };
  if (locale === "it") return { ...base, navTitle: "Progetti", title: "I nostri progetti", lead: "Dal campo al cloud, dai sensori all'intelligenza artificiale: progetti realizzati in quattro continenti e le organizzazioni che li hanno resi possibili.", stats: [{ value: "16", label: "paesi" }, { value: "4", label: "continenti" }, { value: "20", label: "progetti selezionati" }, { value: "50+", label: "enti e partner" }], sections: [{ id: "alanlar", label: "I nostri ambiti" }, { id: "ulkeler", label: "Paesi" }, { id: "projeler", label: "Tutti i progetti" }, { id: "diger", label: "Global, R&S, data center" }], onPage: "In questa pagina", areasTitle: "Operiamo in tre ambiti", areasLead: "Ingegneria, software e analisi si uniscono in un'unica struttura di progetto.", pillars: [{ name: "Infrastruttura digitale", text: "Data center, sistemi a bassa tensione, reti e installazioni in sito." }, { name: "Software e monitoraggio", text: "DCIM, SCADA, integrazioni, reportistica e visibilità operativa." }, { name: "Test e sostenibilità", text: "Test termici e di pressione, PoE, analisi di carbonio e acqua." }], countriesTitle: "Progetti in 16 paesi", countriesLead: "Scegliete un paese sulla mappa o nell'elenco per vedere i relativi progetti.", allTitle: "Tutti i progetti", allLead: (n: number) => `${n} progetti nel nostro catalogo. Filtrate per settore e aprite una scheda per i dettagli.`, moreTitle: "AKYA Global, R&S e data center", moreLead: "I progetti internazionali, il portafoglio R&S e le referenze data center hanno pagine dedicate.", globalText: "Progetti fuori dalla Turchia in Europa, Medio Oriente, Africa e Americhe.", globalLink: "Scoprite i progetti internazionali", rdTitle: "Il nostro portafoglio R&S", rdText: "Progetti R&S realizzati con le società del gruppo e i settori che utilizzano le nostre tecnologie.", rdLink: "Scoprite il portafoglio R&S", refsTitle: "Le nostre referenze data center", refsText: "Interventi realizzati per i data center di RTÜK, Türk Telekom, del Ministero dell'Ambiente e di PTT.", refsLink: "Scoprite le referenze", closingTitle: "Valutiamo insieme il vostro progetto", closingText: "Valutiamo esigenze del sito, infrastruttura esistente e obiettivi per definire una soluzione concreta." };
  return { ...base, navTitle: "Projeler", title: "Projelerimiz", lead: LEAD, stats: [{ value: "16", label: "ülke" }, { value: "4", label: "kıta" }, { value: "20", label: "öne çıkan proje" }, { value: "50+", label: "kurum ve iş ortağı" }], sections: [{ id: "alanlar", label: "Çalışma alanlarımız" }, { id: "ulkeler", label: "Ülkeler" }, { id: "projeler", label: "Tüm projeler" }, { id: "diger", label: "Global, Ar-Ge, veri merkezi" }], onPage: "Bu sayfada", areasTitle: "Üç alanda çalışıyoruz", areasLead: "Mühendislik, yazılım ve analiz kabiliyetleri aynı proje yapısında birleşir.", pillars: [{ name: "Dijital altyapı", text: "Veri merkezi, zayıf akım, ağ ve saha uygulamaları." }, { name: "Yazılım ve izleme", text: "DCIM, SCADA, entegrasyon, raporlama ve operasyonel görünürlük." }, { name: "Test ve sürdürülebilirlik", text: "Termal ve basınç testleri, PoE, karbon ve su analizleri." }], countriesTitle: "16 ülkede projemiz var", countriesLead: "Haritadan ya da listeden bir ülke seçin; o ülkedeki projeler altta açılır.", allTitle: "Tüm projeler", allLead: (n: number) => `Katalogumuzdaki ${n} proje. Bir sektör seçerek listeyi daraltabilir, karta tıklayarak ayrıntıları okuyabilirsiniz.`, moreTitle: "AKYA Global, Ar-Ge ve veri merkezi", moreLead: "Yurt dışı işlerimizin, Ar-Ge portföyümüzün ve veri merkezi referanslarımızın kendi sayfaları var.", globalText: "Türkiye dışındaki projelerimiz: Avrupa, Orta Doğu, Afrika ve Amerika'da yaptığımız işler.", globalLink: "Yurt dışı projeleri görün", rdTitle: "Ar-Ge portföyümüz", rdText: "Grup şirketlerimizle yürüttüğümüz Ar-Ge projeleri ve teknolojilerimizin kullanıldığı sektörler.", rdLink: "Ar-Ge portföyünü görün", refsTitle: "Veri merkezi referanslarımız", refsText: "RTÜK, Türk Telekom, Çevre ve Şehircilik Bakanlığı ve PTT veri merkezlerinde yaptığımız işler.", refsLink: "Referansları görün", closingTitle: "Projenizi birlikte değerlendirelim", closingText: "Saha ihtiyacınızı, mevcut altyapınızı ve hedeflerinizi birlikte değerlendirerek uygulanabilir çözüm kapsamını oluşturalım." };
}
