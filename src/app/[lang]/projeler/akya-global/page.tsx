import type { Metadata } from "next";
import { Link } from "@/i18n/client";
import { GlobalGrid } from "@/components/global-grid";
import { GlobalHero } from "@/components/global-hero";
import { JsonLd } from "@/components/json-ld";
import { PageClosing } from "@/components/page-closing";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { GLOBAL_PATH, globalIntro, globalProjects, globalStats, globalWorks } from "@/lib/global";
import { breadcrumb, graph, itemList, webPage } from "@/lib/schema";
import { pageMeta } from "@/lib/site";
import base from "../page.module.css";
import styles from "./page.module.css";
import { getLocale } from "@/i18n/server";
import { catalogSectorsIn, countryName, projectsIn } from "@/i18n/data";
import { overlay } from "@/i18n/overlay";
import { catalogSectors, catalogWorks } from "@/lib/catalog";
import type { Locale } from "@/i18n/config";

const globalUi = (locale: Locale) =>
  ({
    tr: {
      projects: "Projeler",
      introTitle: globalIntro.title,
      introText: globalIntro.text,
      lead: `${globalIntro.text} Türkiye dışında ${globalStats[0].value} ülkede yürüttüğümüz projeler ve işler.`,
      stats: globalStats.map((s) => s.label),
      review: "Projeleri inceleyin",
      discuss: "Projenizi konuşalım",
      heading: "Yurt dışındaki projelerimiz",
      gridText: `Haritadaki numaralar alttaki listeyle aynı; birinin üzerine gelince projenin ülkeleri öne çıkar. En altta katalogdaki ${globalWorks.length} diğer iş.`,
      close: "Yurt dışındaki projenizi konuşalım",
      closeText:
        "Sahadaki ihtiyacı, mevcut altyapıyı ve teslim koşullarını birlikte değerlendirerek uygulanabilir kapsamı oluşturalım.",
    },
    en: {
      projects: "Projects",
      introTitle: "Türkiye-based delivery to global standards",
      introText: "AKYA builds measurable, sustainable and secure digital systems for field teams, software teams and management.",
      lead: `AKYA builds measurable, sustainable and secure digital systems for field teams, software teams and management. Projects and work we have delivered in ${globalStats[0].value} countries outside Türkiye.`,
      stats: ["countries outside Türkiye", "international projects", "other work", "regions"],
      review: "Explore projects",
      discuss: "Discuss your project",
      heading: "Our international projects",
      gridText: `The numbers on the map match the list below; hover over one to highlight the project's countries. At the bottom, ${globalWorks.length} other works from the catalogue.`,
      close: "Let’s discuss your international project",
      closeText: "Let’s assess site requirements, existing infrastructure and delivery conditions to define a practical scope.",
    },
    it: {
      projects: "Progetti",
      introTitle: "Consegne dalla Turchia secondo standard globali",
      introText: "AKYA realizza sistemi digitali misurabili, sostenibili e sicuri per team sul campo, software e direzione.",
      lead: `AKYA realizza sistemi digitali misurabili, sostenibili e sicuri per team sul campo, team software e direzione. Progetti e lavori realizzati in ${globalStats[0].value} paesi oltre alla Turchia.`,
      stats: ["paesi oltre alla Turchia", "progetti internazionali", "altri lavori", "regioni"],
      review: "Esplora i progetti",
      discuss: "Parliamo del vostro progetto",
      heading: "I nostri progetti internazionali",
      gridText: `I numeri sulla mappa corrispondono all’elenco sottostante; passando sopra un numero si evidenziano i paesi del progetto. In fondo, altri ${globalWorks.length} lavori dal catalogo.`,
      close: "Parliamo del vostro progetto internazionale",
      closeText:
        "Valutiamo esigenze del sito, infrastruttura esistente e condizioni di consegna per definire un ambito concreto.",
    },
  })[locale];

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return pageMeta({ title: "AKYA Global | AKYA Group", description: globalUi(locale).lead, path: GLOBAL_PATH, locale });
}

/*
 * AKYA Global: proje kataloğundaki Türkiye dışı işler. Açılışta tam ekran
 * lacivert harita: Ankara'dan ülkelere yaylar ve işler arasında dönen bir
 * tur; başlık, rakamlar ve düğmeler solda, harita sağda. Sonra projeler tek büyük haritada numaralı işaretler ve altında numaralı liste, diğer işler, kapanış. Ana sayfadaki "AKYA Global" kartı buraya gelir.
 */
export default async function GlobalPage() {
  const locale = await getLocale();
  const t = globalUi(locale);
  const projectMap = new Map(projectsIn(locale).map((project) => [project.slug, project]));
  const localizedProjects = globalProjects.map((item) => {
    const project = projectMap.get(item.key);
    return {
      ...item,
      title: project?.title ?? item.title,
      client: project?.client ?? item.client,
      place: project?.location ?? item.place,
      countries: item.countries.map((country) => ({ ...country, name: countryName(country.name, locale) })),
    };
  });
  // Diğer işler: iş, kurum ve yer adı katalog çevirisinden (catalogWorks ile aynı sıra)
  const trWorks = Object.values(catalogWorks).flat();
  const txWorks = Object.values(overlay(locale, "catalog-works", catalogWorks)).flat();
  const workTx = (field: "work" | "org" | "place", value: string | undefined) => {
    const i = value === undefined ? -1 : trWorks.findIndex((w) => w[field] === value);
    return i < 0 ? value : (txWorks[i][field] ?? value);
  };
  const sectorNames = new Map(catalogSectors.map((s, i) => [s.name, catalogSectorsIn(locale)[i].name]));
  const visibleWorks =
    locale === "tr"
      ? globalWorks
      : globalWorks.map((w) => ({
          ...w,
          title: workTx("work", w.title)!,
          client: workTx("org", w.client)!,
          place: workTx("place", w.place),
          sector: w.sector && sectorNames.get(w.sector),
          countries: w.countries.map((country) => ({ ...country, name: countryName(country.name, locale) })),
        }));
  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd
          data={graph(
            webPage(GLOBAL_PATH, "AKYA Global", t.lead, "CollectionPage", {
              mainEntity: itemList(localizedProjects.map((p) => [p.title, p.href!])),
            }),
            breadcrumb([
              [t.projects, "/projeler"],
              ["AKYA Global", GLOBAL_PATH],
            ]),
          )}
        />
        <GlobalHero items={[...localizedProjects, ...visibleWorks]}>
          <div className={styles.intro}>
            <p className={styles.crumbs}>
              <Link href="/projeler">{t.projects}</Link> / AKYA Global
            </p>
            <h1 className={styles.title}>AKYA Global</h1>
            <p className={styles.lead}>
              <strong>{t.introTitle}.</strong> {t.introText}
            </p>
          </div>
          <div className={styles.side}>
            <dl className={styles.stats}>
              {globalStats.map((s, index) => (
                <div key={s.label}>
                  <dt>{t.stats[index]}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
            <div className={styles.actions}>
              <a href="#yurtdisi" className={styles.primary}>
                {t.review}
              </a>
              <Link href="/iletisim" className={styles.secondary}>
                {t.discuss}
              </Link>
            </div>
          </div>
        </GlobalHero>

        <section id="yurtdisi" className={base.section} aria-labelledby="yurtdisi-baslik">
          <div className={base.sectionHead}>
            <h2 id="yurtdisi-baslik" className={base.h2}>
              {t.heading}
            </h2>
            <p className={base.intro}>{t.gridText}</p>
          </div>
          <GlobalGrid projects={localizedProjects} works={visibleWorks} />
        </section>

        <PageClosing title={t.close} text={t.closeText} />
      </main>
      <SiteFooter />
    </>
  );
}
