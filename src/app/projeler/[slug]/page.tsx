import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageClosing } from "@/components/page-closing";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { catalogProjectBySlug, catalogSectors, visibleProjects } from "@/lib/catalog";
import fam from "../../cozumler/[slug]/page.module.css";
import grid from "@/components/catalog-grid.module.css";
import { ProjectCard } from "@/components/catalog-grid";
import styles from "../page.module.css";
import page from "./page.module.css";
import { JsonLd } from "@/components/json-ld";
import { pageMeta } from "@/lib/site";
import { breadcrumb, caseStudy, graph, webPage } from "@/lib/schema";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return visibleProjects.map((p) => ({ slug: p.slug }));
}

async function load(params: Params) {
  const p = catalogProjectBySlug((await params).slug);
  if (!p) notFound();
  return p;
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const p = await load(params);
  return pageMeta({ title: `${p.client}: ${p.title} | Projeler | AKYA Group`, description: p.what, path: `/projeler/${p.slug}` });
}

/*
 * Katalog proje sayfası, yukarıdan aşağı tek akışta okunur: proje adı ve
 * kurum satırı; solda sabit künye, sağda tek okuma sütunu (giriş, nasıl
 * çalışır ve alt alta adımlar, kutu içinde faydası); aynı sektördeki diğer
 * projeler, kapanış.
 */
export default async function CatalogProjectPage({ params }: { params: Params }) {
  const p = await load(params);
  const sector = catalogSectors.find((s) => s.slug === p.sector)!;
  const same = visibleProjects.filter((x) => x.sector === p.sector && x.slug !== p.slug);

  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd
          data={graph(
            webPage(`/projeler/${p.slug}`, p.title, p.what),
            caseStudy(`/projeler/${p.slug}`, p.title, p.what, {
              client: p.client,
              location: p.location ?? undefined,
              keywords: p.technology,
              benefit: p.benefit,
            }),
            breadcrumb([
              ["Projeler", "/projeler"],
              [p.title, `/projeler/${p.slug}`],
            ]),
          )}
        />
        <article className={page.page} aria-labelledby="proje-baslik">
          <p className={styles.crumbs}>
            <Link href="/projeler">Projeler</Link> / {sector.name}
          </p>
          <h1 id="proje-baslik" className={page.title}>
            {p.title}
          </h1>
          <p className={page.byline}>{p.client}</p>

          <div className={page.layout}>
            <dl className={page.facts}>
              <div>
                <dt>Sektör</dt>
                <dd>
                  <Link href={`/projeler?sektor=${sector.slug}`}>{sector.name}</Link>
                </dd>
              </div>
              {p.location && (
                <div>
                  <dt>Yer</dt>
                  <dd>{p.location}</dd>
                </div>
              )}
              <div>
                <dt>Teknoloji</dt>
                <dd>{p.technology}</dd>
              </div>
              {p.type && (
                <div>
                  <dt>Tür</dt>
                  <dd>{p.type}</dd>
                </div>
              )}
            </dl>

            <div>
              <p className={page.lead}>{p.what}</p>

              <h2 className={page.h2}>Nasıl çalışır</h2>
              <p className={page.text}>{p.does}</p>
              <ol className={page.steps}>
                {p.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>

              <div className={page.benefit}>
                <h2 className={page.h2}>Faydası</h2>
                <p>{p.benefit}</p>
              </div>
            </div>
          </div>
        </article>

        {same.length > 0 && (
          <section className={fam.block} aria-labelledby="diger-baslik">
            <h2 id="diger-baslik" className={fam.blockTitle}>
              {sector.name} alanındaki diğer projeler
            </h2>
            <ul className={grid.grid}>
              {same.map((x) => (
                <li key={x.slug}>
                  <ProjectCard project={x} />
                </li>
              ))}
            </ul>
            <Link href="/projeler" className={styles.allLink}>
              Tüm projeleri görün
            </Link>
          </section>
        )}

        <PageClosing
          title="Benzer bir proje için birlikte planlayalım"
          text="Saha ihtiyacınızı, mevcut altyapınızı ve hedeflerinizi birlikte değerlendirerek uygulanabilir çözüm kapsamını oluşturalım."
        />
      </main>
      <SiteFooter />
    </>
  );
}
