import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InsightCards } from "@/components/insight-cards";
import { PageClosing } from "@/components/page-closing";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { insightBySlug, insights, insightsPage } from "@/lib/insights";
import { familyBySlug } from "@/lib/solutions";
import fam from "../../cozumler/[slug]/page.module.css";
import brand from "../../markalar/[slug]/page.module.css";
import styles from "./page.module.css";
import { JsonLd } from "@/components/json-ld";
import { pageMeta } from "@/lib/site";
import { article, breadcrumb, graph, webPage } from "@/lib/schema";
import { isoDate } from "@/lib/site-index";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return insights.map((i) => ({ slug: i.slug }));
}

async function load(params: Params) {
  const a = insightBySlug((await params).slug);
  if (!a) notFound();
  return a;
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const a = await load(params);
  return pageMeta({
    title: `${a.title} | Teknik İçgörüler | AKYA Group`,
    description: a.lead,
    path: `/teknik-icgoruler/${a.slug}`,
    image: a.cover,
    type: "article",
    published: isoDate(a.date),
  });
}

/*
 * Teknik içgörü yazısı: canlıdaki /teknik-icgoruler/[yazı] içeriği. Kart bu
 * çerçeveye büyür. Sıra: açılış (kapak, etiket, tarih, başlık, giriş), yazı
 * gövdesi (bölümler, maddeler), teknik not, ilgili çözüm alanı, benzer yazılar,
 * kapanış.
 */
export default async function InsightPage({ params }: { params: Params }) {
  const a = await load(params);
  const family = a.family ? familyBySlug(a.family) : undefined;
  const related = a.related.map((s) => insightBySlug(s)).filter((x) => !!x);

  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd
          data={graph(
            webPage(`/teknik-icgoruler/${a.slug}`, a.title, a.lead),
            article(`/teknik-icgoruler/${a.slug}`, {
              headline: a.title,
              description: a.lead,
              image: a.cover,
              date: isoDate(a.date),
              section: a.tag,
            }),
            breadcrumb([
              ["Teknik İçgörüler", "/teknik-icgoruler"],
              [a.title, `/teknik-icgoruler/${a.slug}`],
            ]),
          )}
        />
        <section className={brand.hero}>
          <div className={brand.frame}>
            <Image src={a.cover} alt="" fill priority quality={90} sizes="100vw" className={brand.img} />
            <span className={brand.shade} />
            <div className={brand.content}>
              <p className={styles.crumbs}>
                <Link href="/teknik-icgoruler">{insightsPage.title}</Link> / {a.tag} · {a.date}
              </p>
              <h1 className={`${brand.name} ${styles.h1}`}>{a.title}</h1>
              <p className={brand.summary}>{a.lead}</p>
            </div>
          </div>
        </section>

        <article className={styles.article}>
          {a.sections.map((s) => (
            <section key={s.title} className={styles.section}>
              <h2>{s.title}</h2>
              {s.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              {s.items.length > 0 && (
                <ul className={styles.items}>
                  {s.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {a.note && (
            <aside className={styles.note} aria-label="Teknik not">
              <p className={styles.noteLabel}>Teknik not</p>
              <p>{a.note}</p>
            </aside>
          )}

          {family && (
            <p className={styles.family}>
              İlgili çözüm alanı: <Link href={`/cozumler/${family.slug}`}>{family.name}</Link>
            </p>
          )}
        </article>

        {related.length > 0 && (
          <section className={fam.block} aria-labelledby="benzer-baslik">
            <h2 id="benzer-baslik" className={fam.blockTitle}>
              Benzer teknik içgörüler
            </h2>
            <InsightCards items={related} compact />
          </section>
        )}

        <PageClosing title={insightsPage.closingTitle} text={insightsPage.closingText} />
      </main>
      <SiteFooter />
    </>
  );
}
