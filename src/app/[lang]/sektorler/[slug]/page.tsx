import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Link } from "@/i18n/client";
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
import fam from "../../cozumler/[slug]/page.module.css";
import dir from "../../cozumler/page.module.css";
import styles from "./page.module.css";
import { JsonLd } from "@/components/json-ld";
import { pageMeta } from "@/lib/site";
import { breadcrumb, graph, webPage } from "@/lib/schema";
import { ClosingBackdrop } from "@/components/closing-backdrop";
import { getLocale } from "@/i18n/server";
import { familiesIn, groupName, referencesIn, sectorsIn } from "@/i18n/data";
import { referenceText } from "@/i18n/home";
import { overlay } from "@/i18n/overlay";
import { insightsIn } from "@/i18n/insights";
import type { Locale } from "@/i18n/config";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return sectors.map((s) => ({ slug: s.slug }));
}

async function load(params: Params) {
  const { slug } = await params;
  const locale = await getLocale();
  const sector = sectorsIn(locale).find((s) => s.slug === slug);
  const detail = overlay(locale, "sector-details", sectorDetails)[slug];
  if (!sector || !detail) notFound();
  return { sector, detail, locale };
}

const sectorUi = (locale: Locale) =>
  ({
    tr: {
      sectors: "Sektörler",
      evaluate: "Projenizi değerlendirelim",
      solutions: "Bu sektörde sunduğumuz çözümler",
      field: "Sahada",
      others: "Diğer sektörler",
      insights: "Sektörle ilişkili değerlendirmeler",
      contact: "İletişime geçin",
      closingText: "İhtiyaçlarınızı, risklerinizi ve gelişim hedeflerinizi ölçülebilir bir mühendislik planına dönüştürelim.",
    },
    en: {
      sectors: "Sectors",
      evaluate: "Discuss your project",
      solutions: "Solutions we provide for this sector",
      field: "In the field",
      others: "Other sectors",
      insights: "Related technical insights",
      contact: "Contact us",
      closingText: "Let’s turn your needs, risks and development goals into a measurable engineering plan.",
    },
    it: {
      sectors: "Settori",
      evaluate: "Parliamo del vostro progetto",
      solutions: "Soluzioni per questo settore",
      field: "Sul campo",
      others: "Altri settori",
      insights: "Approfondimenti tecnici correlati",
      contact: "Contattateci",
      closingText: "Trasformiamo esigenze, rischi e obiettivi di sviluppo in un piano ingegneristico misurabile.",
    },
  })[locale];

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { sector, detail, locale } = await load(params);
  const description = detail.lead;
  return pageMeta({ title: `${sector.name} | AKYA Group`, description, path: `/sektorler/${sector.slug}`, locale });
}

/*
 * Sektör sayfası: www.akya.net/sektorler/[slug] içeriği, alan sayfalarıyla aynı
 * dilde. Sıra: açılış (yanında bu sektörde sunulan çözümler), sektörel
 * yaklaşım, bu sektördeki çözüm alanları (saha fotoğraflarıyla), çalışma
 * yaklaşımı, sahada (varsa), diğer sektörler, ilişkili teknik içgörüler (canlıdaki
 * "Sektörle ilişkili değerlendirmeler"), kapanış.
 */
export default async function SectorPage({ params }: { params: Params }) {
  const { sector, detail, locale } = await load(params);
  const t = sectorUi(locale);
  const group = sectorGroups.find((g) => g.slugs.includes(sector.slug));
  const localizedFamilies = familiesIn(locale);
  const families = detail.solutions.map((s) => localizedFamilies.find((f) => f.slug === s)).filter((f) => !!f);
  const diagramItems = sectorSolutions(sector.slug).map((item) => ({
    ...item,
    name: localizedFamilies.find((family) => family.slug === item.slug)?.name ?? item.name,
  }));
  const projects = references.filter((r) => r.sectors.includes(sector.slug));
  // Canlı sektör sayfasındaki "Teknik içgörüler" kartları (başlıkla eşleşen yazılar)
  const relatedInsights = sectorDetails[sector.slug].insights
    .flatMap((x) => insights.filter((i) => i.title === x.title))
    .map((i) => insightsIn(locale).find((x) => x.slug === i.slug)!);
  const description = detail.lead;
  const process = detail.process;

  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd
          data={graph(
            webPage(`/sektorler/${sector.slug}`, sector.name, description, "WebPage", {
              about: { "@type": "Thing", name: sector.name },
            }),
            breadcrumb([
              [t.sectors, "/sektorler"],
              [sector.name, `/sektorler/${sector.slug}`],
            ]),
          )}
        />
        {/* Açılış: solda sektör, sağda haritanın bu sektöre ait satırı (8 alan) */}
        <section className={styles.top} aria-labelledby="sektor-baslik">
          <div className={styles.topText}>
            <p className={styles.crumbs}>
              <Link href="/sektorler">{t.sectors}</Link>
              {group && <> / {groupName(group.title, locale)}</>}
            </p>
            <h1 id="sektor-baslik" className={styles.name}>
              {sector.name}
            </h1>
            <p className={styles.lead}>{description}</p>
            <div className={fam.actions}>
              <Link href="/iletisim" className={fam.primary}>
                {t.evaluate}
              </Link>
            </div>
          </div>
          <div className={styles.diagram}>
            <SectorSolutions sector={sector.name} items={diagramItems} />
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
            {t.solutions}
          </h2>
          <ul className={styles.families}>
            {families.map((f) => (
              <li key={f.slug}>
                <Link href={`/cozumler/${f.slug}`} className={styles.family}>
                  <span className={styles.familyPhoto}>
                    <Image src={f.image} alt="" fill sizes="(max-width: 900px) 100vw, 33vw" />
                  </span>
                  <span className={styles.familyGroup}>{groupName(f.group, locale)}</span>
                  <span className={styles.familyName}>{f.name}</span>
                  <span className={styles.familyText}>{f.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className={fam.block} aria-labelledby="surec-baslik">
          <h2 id="surec-baslik" className={fam.blockTitle}>
            {process.title}
          </h2>
          <ProcessSteps
            steps={process.steps.map((s) => ({
              name: s.title,
              text: s.text,
            }))}
          />
        </section>

        {projects.length > 0 && (
          <section className={fam.block} aria-labelledby="sahada-baslik">
            <h2 id="sahada-baslik" className={fam.blockTitle}>
              {t.field}
            </h2>
            <ul className={dir.projects}>
              {projects.map((r) => {
                const translated = referenceText(r, locale);
                const localized = referencesIn(locale).find((item) => item.slug === r.slug) ?? r;
                return (
                  <li key={r.slug} className={dir.project}>
                    <div className={dir.projectImage}>
                      <Image src={r.image} alt={localized.title} fill sizes="(max-width: 900px) 100vw, 25vw" />
                    </div>
                    <span className={dir.status} data-status={r.status === "Tamamlandı" ? "done" : "ongoing"}>
                      {translated.status}
                    </span>
                    <h3 className={dir.projectTitle}>
                      <Link href={referenceHref(r)}>{localized.title}</Link>
                    </h3>
                    <p className={dir.projectFamilies}>{translated.summary}</p>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        <section className={fam.block} aria-labelledby="diger-baslik">
          <h2 id="diger-baslik" className={styles.otherTitle}>
            {t.others}
          </h2>
          <div className={styles.others}>
            {sectorGroups.map((g) => (
              <div key={g.title}>
                <p className={styles.areaGroupName}>{groupName(g.title, locale)}</p>
                <ul>
                  {g.slugs.map((slug) => (
                    <li key={slug}>
                      {slug === sector.slug ? (
                        <span aria-current="page">{sectorsIn(locale).find((x) => x.slug === slug)!.name}</span>
                      ) : (
                        <Link href={`/sektorler/${slug}`}>{sectorsIn(locale).find((x) => x.slug === slug)!.name}</Link>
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
              {t.insights}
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
              <p className={fam.closingText}>{t.closingText}</p>
            </div>
            <div className={fam.closingActions}>
              <Link href="/iletisim" className={fam.primary}>
                {t.contact}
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
