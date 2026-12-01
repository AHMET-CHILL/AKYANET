import type { Metadata } from "next";
import { Link } from "@/i18n/client";
import { notFound } from "next/navigation";
import { PageClosing } from "@/components/page-closing";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { catalogProjects, visibleProjects } from "@/lib/catalog";
import fam from "../../cozumler/[slug]/page.module.css";
import grid from "@/components/catalog-grid.module.css";
import { ProjectCard } from "@/components/catalog-grid";
import styles from "../page.module.css";
import page from "./page.module.css";
import { JsonLd } from "@/components/json-ld";
import { pageMeta } from "@/lib/site";
import { breadcrumb, caseStudy, graph, webPage } from "@/lib/schema";
import { getLocale } from "@/i18n/server";
import { catalogSectorsIn, projectsIn } from "@/i18n/data";
import { overlay } from "@/i18n/overlay";
import type { Locale } from "@/i18n/config";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return visibleProjects.map((p) => ({ slug: p.slug }));
}

async function load(params: Params) {
  const locale = await getLocale();
  const { slug } = await params;
  const localized = projectsIn(locale).find((project) => project.slug === slug);
  if (!localized) notFound();
  // Başlık, kurum, yer, teknoloji projectsIn'den; anlatım (what, does, steps, benefit, type) Türkçenin birebir çevirisi
  const tx = overlay(locale, "catalog-projects", catalogProjects).find((project) => project.slug === slug)!;
  const p = { ...localized, what: tx.what, does: tx.does, steps: tx.steps, benefit: tx.benefit, type: tx.type };
  return { p, locale };
}

const projectUi = (locale: Locale) =>
  ({
    tr: {
      projects: "Projeler",
      sector: "Sektör",
      place: "Yer",
      technology: "Teknoloji",
      type: "Tür",
      how: "Nasıl çalışır",
      benefit: "Faydası",
      other: "alanındaki diğer projeler",
      all: "Tüm projeleri görün",
      closeTitle: "Benzer bir proje için birlikte planlayalım",
      closeText:
        "Saha ihtiyacınızı, mevcut altyapınızı ve hedeflerinizi birlikte değerlendirerek uygulanabilir çözüm kapsamını oluşturalım.",
    },
    en: {
      projects: "Projects",
      sector: "Sector",
      place: "Location",
      technology: "Technology",
      type: "Type",
      how: "How it works",
      benefit: "Benefit",
      other: "— other projects",
      all: "View all projects",
      closeTitle: "Let’s plan a similar project together",
      closeText:
        "We can assess your site requirements, existing infrastructure and objectives together to define a practical solution scope.",
    },
    it: {
      projects: "Progetti",
      sector: "Settore",
      place: "Luogo",
      technology: "Tecnologia",
      type: "Tipologia",
      how: "Come funziona",
      benefit: "Beneficio",
      other: "— altri progetti",
      all: "Vedi tutti i progetti",
      closeTitle: "Progettiamo insieme un progetto simile",
      closeText:
        "Valutiamo insieme le esigenze del sito, l’infrastruttura esistente e gli obiettivi per definire una soluzione concreta.",
    },
  })[locale];

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { p, locale } = await load(params);
  const t = projectUi(locale);
  const description = p.what;
  return pageMeta({
    title: `${p.client}: ${p.title} | ${t.projects} | AKYA Group`,
    description,
    path: `/projeler/${p.slug}`,
    locale,
  });
}

/*
 * Katalog proje sayfası, yukarıdan aşağı tek akışta okunur: proje adı ve
 * kurum satırı; solda sabit künye, sağda tek okuma sütunu (giriş, nasıl
 * çalışır ve alt alta adımlar, kutu içinde faydası); aynı sektördeki diğer
 * projeler, kapanış.
 */
export default async function CatalogProjectPage({ params }: { params: Params }) {
  const { p, locale } = await load(params);
  const t = projectUi(locale);
  const sector = catalogSectorsIn(locale).find((s) => s.slug === p.sector)!;
  const localizedProjects = projectsIn(locale).filter((x) => visibleProjects.some((visible) => visible.slug === x.slug));
  const same = localizedProjects.filter((x) => x.sector === p.sector && x.slug !== p.slug);
  const description = p.what;
  const { does, steps, benefit } = p;

  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd
          data={graph(
            webPage(`/projeler/${p.slug}`, p.title, description),
            caseStudy(`/projeler/${p.slug}`, p.title, description, {
              client: p.client,
              location: p.location ?? undefined,
              keywords: p.technology,
              benefit,
            }),
            breadcrumb([
              [t.projects, "/projeler"],
              [p.title, `/projeler/${p.slug}`],
            ]),
          )}
        />
        <article className={page.page} aria-labelledby="proje-baslik">
          <p className={styles.crumbs}>
            <Link href="/projeler">{t.projects}</Link> / {sector.name}
          </p>
          <h1 id="proje-baslik" className={page.title}>
            {p.title}
          </h1>
          <p className={page.byline}>{p.client}</p>

          <div className={page.layout}>
            <dl className={page.facts}>
              <div>
                <dt>{t.sector}</dt>
                <dd>
                  <Link href={`/projeler?sektor=${sector.slug}`}>{sector.name}</Link>
                </dd>
              </div>
              {p.location && (
                <div>
                  <dt>{t.place}</dt>
                  <dd>{p.location}</dd>
                </div>
              )}
              <div>
                <dt>{t.technology}</dt>
                <dd>{p.technology}</dd>
              </div>
              {p.type && (
                <div>
                  <dt>{t.type}</dt>
                  <dd>{p.type}</dd>
                </div>
              )}
            </dl>

            <div>
              <p className={page.lead}>{description}</p>

              <h2 className={page.h2}>{t.how}</h2>
              <p className={page.text}>{does}</p>
              <ol className={page.steps}>
                {steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>

              <div className={page.benefit}>
                <h2 className={page.h2}>{t.benefit}</h2>
                <p>{benefit}</p>
              </div>
            </div>
          </div>
        </article>

        {same.length > 0 && (
          <section className={fam.block} aria-labelledby="diger-baslik">
            <h2 id="diger-baslik" className={fam.blockTitle}>
              {sector.name} {t.other}
            </h2>
            <ul className={grid.grid}>
              {same.map((x) => (
                <li key={x.slug}>
                  <ProjectCard project={x} />
                </li>
              ))}
            </ul>
            <Link href="/projeler" className={styles.allLink}>
              {t.all}
            </Link>
          </section>
        )}

        <PageClosing title={t.closeTitle} text={t.closeText} />
      </main>
      <SiteFooter />
    </>
  );
}
