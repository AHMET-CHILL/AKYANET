import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ProcessSteps } from "@/components/family/process-steps";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { sectorDetails } from "@/lib/sector-details";
import { sectorGroups, sectors } from "@/lib/sectors";
import { referenceHref, references } from "@/lib/references";
import { InsightCards } from "@/components/insight-cards";
import { SectorSolutions } from "@/components/sector-solutions";
import { insights } from "@/lib/insights";
import { sectorSolutions } from "@/lib/sector-view";
import { familyBySlug } from "@/lib/solutions";
import fam from "../../cozumler/[slug]/page.module.css";
import dir from "../../cozumler/page.module.css";
import styles from "./page.module.css";
import { JsonLd } from "@/components/json-ld";
import { pageMeta } from "@/lib/site";
import { breadcrumb, graph, webPage } from "@/lib/schema";
import { ClosingBackdrop } from "@/components/closing-backdrop";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return sectors.map((s) => ({ slug: s.slug }));
}

async function load(params: Params) {
  const { slug } = await params;
  const sector = sectors.find((s) => s.slug === slug);
  const detail = sectorDetails[slug];
  if (!sector || !detail) notFound();
  return { sector, detail };
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { sector, detail } = await load(params);
  return pageMeta({ title: `${sector.name} | AKYA Group`, description: detail.lead, path: `/sektorler/${sector.slug}` });
}

/*
 * Sektör sayfası: www.akya.net/sektorler/[slug] içeriği, alan sayfalarıyla aynı
 * dilde. Sıra: açılış (yanında bu sektörde sunulan çözümler), sektörel
 * yaklaşım, bu sektördeki çözüm alanları (saha fotoğraflarıyla), çalışma
 * yaklaşımı, sahada (varsa), diğer sektörler, ilişkili teknik içgörüler (canlıdaki
 * "Sektörle ilişkili değerlendirmeler"), kapanış.
 */
export default async function SectorPage({ params }: { params: Params }) {
  const { sector, detail } = await load(params);
  const group = sectorGroups.find((g) => g.slugs.includes(sector.slug));
  const families = detail.solutions.map((s) => familyBySlug(s)).filter((f) => !!f);
  const projects = references.filter((r) => r.sectors.includes(sector.slug));
  // Canlı sektör sayfasındaki "Teknik içgörüler" kartları (başlıkla eşleşen yazılar)
  const relatedInsights = detail.insights.flatMap((x) => insights.filter((i) => i.title === x.title));

  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd
          data={graph(
            webPage(`/sektorler/${sector.slug}`, sector.name, detail.lead, "WebPage", {
              about: { "@type": "Thing", name: sector.name },
            }),
            breadcrumb([
              ["Sektörler", "/sektorler"],
              [sector.name, `/sektorler/${sector.slug}`],
            ]),
          )}
        />
        {/* Açılış: solda sektör, sağda haritanın bu sektöre ait satırı (8 alan) */}
        <section className={styles.top} aria-labelledby="sektor-baslik">
          <div className={styles.topText}>
            <p className={styles.crumbs}>
              <Link href="/sektorler">Sektörler</Link>
              {group && <> / {group.title}</>}
            </p>
            <h1 id="sektor-baslik" className={styles.name}>
              {sector.name}
            </h1>
            <p className={styles.lead}>{detail.lead}</p>
            <div className={fam.actions}>
              <Link href="/iletisim" className={fam.primary}>
                Projenizi değerlendirelim
              </Link>
            </div>
          </div>
          <div className={styles.diagram}>
            <SectorSolutions sector={sector.name} items={sectorSolutions(sector.slug)} />
          </div>
        </section>

        <section className={fam.intro} aria-labelledby="yaklasim-baslik">
          <h2 id="yaklasim-baslik" className={fam.introTitle}>
            {detail.approach.title}
          </h2>
          <div className={fam.introBody}>
            <p className={fam.introFirst}>{detail.approach.text}</p>
          </div>
        </section>

        <section className={fam.block} aria-labelledby="cozumler-baslik">
          <h2 id="cozumler-baslik" className={fam.blockTitle}>
            Bu sektörde sunduğumuz çözümler
          </h2>
          <ul className={styles.families}>
            {families.map((f) => (
              <li key={f.slug}>
                <Link href={`/cozumler/${f.slug}`} className={styles.family}>
                  <span className={styles.familyPhoto}>
                    <Image src={f.image} alt="" fill sizes="(max-width: 900px) 100vw, 33vw" />
                  </span>
                  <span className={styles.familyGroup}>{f.group}</span>
                  <span className={styles.familyName}>{f.name}</span>
                  <span className={styles.familyText}>{f.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className={fam.block} aria-labelledby="surec-baslik">
          <h2 id="surec-baslik" className={fam.blockTitle}>
            {detail.process.title}
          </h2>
          <ProcessSteps
            steps={detail.process.steps.map((s) => ({
              name: s.title,
              text: s.text,
            }))}
          />
        </section>

        {projects.length > 0 && (
          <section className={fam.block} aria-labelledby="sahada-baslik">
            <h2 id="sahada-baslik" className={fam.blockTitle}>
              Sahada
            </h2>
            <ul className={dir.projects}>
              {projects.map((r) => (
                <li key={r.slug} className={dir.project}>
                  <div className={dir.projectImage}>
                    <Image src={r.image} alt={r.title} fill sizes="(max-width: 900px) 100vw, 25vw" />
                  </div>
                  <span className={dir.status} data-status={r.status === "Tamamlandı" ? "done" : "ongoing"}>
                    {r.status}
                  </span>
                  <h3 className={dir.projectTitle}>
                    <Link href={referenceHref(r)}>{r.title}</Link>
                  </h3>
                  <p className={dir.projectFamilies}>{r.summary}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className={fam.block} aria-labelledby="diger-baslik">
          <h2 id="diger-baslik" className={styles.otherTitle}>
            Diğer sektörler
          </h2>
          <div className={styles.others}>
            {sectorGroups.map((g) => (
              <div key={g.title}>
                <p className={styles.areaGroupName}>{g.title}</p>
                <ul>
                  {g.slugs.map((slug) => (
                    <li key={slug}>
                      {slug === sector.slug ? (
                        <span aria-current="page">{sectors.find((x) => x.slug === slug)!.name}</span>
                      ) : (
                        <Link href={`/sektorler/${slug}`}>{sectors.find((x) => x.slug === slug)!.name}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {relatedInsights.length > 0 && (
          <section className={fam.block} aria-labelledby="icgoru-baslik">
            <h2 id="icgoru-baslik" className={fam.blockTitle}>
              Sektörle ilişkili değerlendirmeler
            </h2>
            <InsightCards items={relatedInsights} compact />
          </section>
        )}

        <section className={fam.closingWrap} aria-labelledby="kapanis-baslik">
          <div className={fam.closing}>
            <ClosingBackdrop />
            <div>
              <h2 id="kapanis-baslik" className={fam.closingTitle}>
                {detail.cta}
              </h2>
              <p className={fam.closingText}>
                İhtiyaçlarınızı, risklerinizi ve gelişim hedeflerinizi ölçülebilir bir mühendislik planına dönüştürelim.
              </p>
            </div>
            <div className={fam.closingActions}>
              <Link href="/iletisim" className={fam.primary}>
                İletişime geçin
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
