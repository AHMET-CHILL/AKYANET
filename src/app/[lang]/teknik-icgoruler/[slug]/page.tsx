import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/i18n/client";
import { notFound } from "next/navigation";
import { InsightCards } from "@/components/insight-cards";
import { PageClosing } from "@/components/page-closing";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { insightBySlug, insights, insightsPage } from "@/lib/insights";
import fam from "../../cozumler/[slug]/page.module.css";
import brand from "../../markalar/[slug]/page.module.css";
import styles from "./page.module.css";
import { JsonLd } from "@/components/json-ld";
import { pageMeta } from "@/lib/site";
import { article, breadcrumb, graph, webPage } from "@/lib/schema";
import { isoDate } from "@/lib/site-index";
import { getLocale } from "@/i18n/server";
import { insightBySlugIn } from "@/i18n/insights";
import { familiesIn } from "@/i18n/data";
import type { Locale } from "@/i18n/config";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return insights.map((i) => ({ slug: i.slug }));
}

async function load(params: Params) {
  const { slug } = await params;
  const locale = await getLocale();
  const a = insightBySlugIn(slug, locale);
  const raw = insightBySlug(slug);
  if (!a || !raw) notFound();
  return { a, raw, locale };
}

const detailUi = (locale: Locale) => ({
  tr: { page: "Teknik İçgörüler", note: "Teknik not", relatedArea: "İlgili çözüm alanı", similar: "Benzer teknik içgörüler", gallery: "Teknik içerik" },
  en: { page: "Technical insights", note: "Technical note", relatedArea: "Related solution area", similar: "Related technical insights", gallery: "Technical content" },
  it: { page: "Approfondimenti tecnici", note: "Nota tecnica", relatedArea: "Area di soluzione correlata", similar: "Approfondimenti tecnici correlati", gallery: "Contenuto tecnico" },
}[locale]);

const closingIn = (locale: Locale) => locale === "tr" ? insightsPage : locale === "en"
  ? { closingTitle: "Let’s assess your facility’s requirements", closingText: "Let’s create a measurable, practical and sustainable engineering approach for your critical infrastructure." }
  : { closingTitle: "Valutiamo le esigenze del vostro impianto", closingText: "Creiamo un approccio ingegneristico misurabile, concreto e sostenibile per la vostra infrastruttura critica." };

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { a, raw, locale } = await load(params);
  const t = detailUi(locale);
  return pageMeta({
    title: `${a.title} | ${t.page} | AKYA Group`,
    description: a.lead,
    path: `/teknik-icgoruler/${a.slug}`,
    image: a.cover,
    type: "article",
    published: isoDate(raw.date),
    locale,
  });
}

/*
 * Teknik içgörü yazısı: canlıdaki /teknik-icgoruler/[yazı] içeriği. Kart bu
 * çerçeveye büyür. Sıra: açılış (kapak, etiket, tarih, başlık, giriş), yazı
 * gövdesi (bölümler, maddeler), teknik not, ilgili çözüm alanı, benzer yazılar,
 * kapanış.
 */
export default async function InsightPage({ params }: { params: Params }) {
  const { a, raw, locale } = await load(params);
  const t = detailUi(locale);
  const closing = closingIn(locale);
  const family = a.family ? familiesIn(locale).find((item) => item.slug === a.family) : undefined;
  const related = a.related.map((s) => insightBySlugIn(s, locale)).filter((x) => !!x);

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
              date: isoDate(raw.date),
              section: a.tag,
            }),
            breadcrumb([
              [t.page, "/teknik-icgoruler"],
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
                <Link href="/teknik-icgoruler">{t.page}</Link> / {a.tag} · {a.date}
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
            <aside className={styles.note} aria-label={t.note}>
              <p className={styles.noteLabel}>{t.note}</p>
              <p>{a.note}</p>
            </aside>
          )}

          {family && (
            <p className={styles.family}>
              {t.relatedArea}: <Link href={`/cozumler/${family.slug}`}>{family.name}</Link>
            </p>
          )}
        </article>

        {related.length > 0 && (
          <section className={fam.block} aria-labelledby="benzer-baslik">
            <h2 id="benzer-baslik" className={fam.blockTitle}>
              {t.similar}
            </h2>
            <InsightCards items={related} compact />
          </section>
        )}

        <PageClosing title={closing.closingTitle} text={closing.closingText} />
      </main>
      <SiteFooter />
    </>
  );
}
