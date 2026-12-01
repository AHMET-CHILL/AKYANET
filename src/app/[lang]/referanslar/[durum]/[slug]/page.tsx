import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/i18n/client";
import { notFound } from "next/navigation";
import { PageClosing } from "@/components/page-closing";
import { SectorSolutions } from "@/components/sector-solutions";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ZoomLink } from "@/components/zoom-link";
import { referenceDetails } from "@/lib/reference-details";
import { referenceBySlug, referenceGroups, referenceHref, references, statusSlug, type Step } from "@/lib/references";
import fam from "../../../cozumler/[slug]/page.module.css";
import brand from "../../../markalar/[slug]/page.module.css";
import list from "../../page.module.css";
import styles from "./page.module.css";
import { JsonLd } from "@/components/json-ld";
import { pageMeta } from "@/lib/site";
import { breadcrumb, caseStudy, graph, webPage } from "@/lib/schema";
import { absolute } from "@/lib/site";
import { getLocale } from "@/i18n/server";
import { familiesIn, referencesIn } from "@/i18n/data";
import { homeTx, referenceText } from "@/i18n/home";
import { overlay } from "@/i18n/overlay";
import type { Locale } from "@/i18n/config";

type Params = Promise<{ durum: string; slug: string }>;
const STEPS: Step[] = ["Tasarlıyoruz", "Kuruyoruz", "Ölçüyoruz"];

export function generateStaticParams() {
  return references.map((r) => ({ durum: statusSlug(r), slug: r.slug }));
}

async function load(params: Params) {
  const { durum, slug } = await params;
  const ref = referenceBySlug(slug);
  const locale = await getLocale();
  const detail = overlay(locale, "reference-details", referenceDetails)[slug];
  if (!ref || !detail || statusSlug(ref) !== durum) notFound();
  return { ref, detail, locale };
}

const refUi = (locale: Locale) =>
  ({
    tr: {
      verimetLink: "Verimet akıllı PDU çözümlerini inceleyin",
      references: "Referanslar",
      completed: "Tamamlanan projeler",
      ongoing: "Devam eden projeler",
      summary: "Proje özeti",
      did: "Bu projede ne yaptık",
      solutions: "Bu projede kullanılan çözüm alanları",
      others: "Diğer projeler",
      all: "Tüm referansları görün",
      gallery: "galerisi",
      fieldView: "sahadan görünüm",
      close: "Projenizi birlikte değerlendirelim",
      closeText: "Benzer bir proje için saha ihtiyacınızı, mevcut altyapınızı ve hedeflerinizi birlikte değerlendirelim.",
      action: "Bizimle iletişime geçin",
    },
    en: {
      verimetLink: "Explore Verimet smart PDU solutions",
      references: "References",
      completed: "Completed projects",
      ongoing: "Ongoing projects",
      summary: "Project summary",
      did: "What we delivered",
      solutions: "Solution areas used in this project",
      others: "Other projects",
      all: "View all references",
      gallery: "gallery",
      fieldView: "site view",
      close: "Let’s assess your project together",
      closeText: "Let’s assess your site requirements, existing infrastructure and goals for a similar project.",
      action: "Contact us",
    },
    it: {
      verimetLink: "Scoprite le soluzioni PDU intelligenti Verimet",
      references: "Referenze",
      completed: "Progetti completati",
      ongoing: "Progetti in corso",
      summary: "Sintesi del progetto",
      did: "Cosa abbiamo realizzato",
      solutions: "Aree di soluzione utilizzate nel progetto",
      others: "Altri progetti",
      all: "Vedi tutte le referenze",
      gallery: "galleria",
      fieldView: "vista del sito",
      close: "Valutiamo insieme il vostro progetto",
      closeText: "Valutiamo esigenze del sito, infrastruttura esistente e obiettivi per un progetto simile.",
      action: "Contattateci",
    },
  })[locale];

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { ref, detail, locale } = await load(params);
  const localized = referencesIn(locale).find((r) => r.slug === ref.slug) ?? ref;
  return pageMeta({
    title: `${localized.title} | ${refUi(locale).references} | AKYA Group`,
    description: detail.lead,
    path: referenceHref(ref),
    image: ref.image,
    locale,
  });
}

/*
 * Proje sayfası: www.akya.net/referanslar/[durum]/[proje] içeriği. Kart bu
 * çerçeveye büyür. Sıra: açılış (fotoğraf, logo, durum, ad), proje özeti, yapılan
 * işler üç adıma göre, projeye özel vurgu (RTÜK'te Verimet), galeri, kullanılan
 * çözüm alanları, diğer projeler, kapanış.
 */
export default async function ReferencePage({ params }: { params: Params }) {
  const { ref, detail, locale } = await load(params);
  const t = refUi(locale);
  const translated = referenceText(ref, locale);
  const localized = referencesIn(locale).find((r) => r.slug === ref.slug) ?? ref;
  const group = referenceGroups.find((g) => g.slug === statusSlug(ref))!;
  const others = references.filter((r) => r.slug !== ref.slug);
  const families = ref.families.flatMap((s) => {
    const f = familiesIn(locale).find((family) => family.slug === s);
    return f ? [{ slug: f.slug, name: f.name }] : [];
  });

  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd
          data={graph(
            webPage(referenceHref(ref), localized.title, detail.lead, "WebPage", { primaryImageOfPage: absolute(ref.image) }),
            caseStudy(referenceHref(ref), localized.title, detail.lead, { image: ref.image, client: translated.client }),
            breadcrumb([
              [t.references, "/referanslar"],
              [ref.status === "Tamamlandı" ? t.completed : t.ongoing, `/referanslar/${group.slug}`],
              [localized.title, referenceHref(ref)],
            ]),
          )}
        />
        <section className={brand.hero}>
          <div className={brand.frame}>
            <Image src={ref.image} alt="" fill priority quality={90} sizes="100vw" className={brand.img} />
            <span className={brand.shade} />
            <div className={brand.content}>
              <p className={styles.crumbs}>
                <Link href="/referanslar">{t.references}</Link> /{" "}
                <Link href={`/referanslar/${group.slug}`}>{ref.status === "Tamamlandı" ? t.completed : t.ongoing}</Link>
              </p>
              <span className={styles.logoChip}>
                <Image src={ref.logo.src} alt={ref.client} width={ref.logo.w} height={ref.logo.h} />
              </span>
              <h1 className={brand.name}>{localized.title}</h1>
              <p className={brand.summary}>{detail.lead}</p>
              <p className={styles.status} data-status={ref.status === "Tamamlandı" ? "done" : "ongoing"}>
                {translated.status}
              </p>
            </div>
          </div>
        </section>

        <section className={fam.intro} aria-labelledby="ozet-baslik">
          <h2 id="ozet-baslik" className={fam.introTitle}>
            {detail.summary.title ?? t.summary}
          </h2>
          <div className={fam.introBody}>
            {detail.summary.paragraphs.map((p, i) => (
              // Kısa paragraf öne çıkar; uzun paragraf normal okuma boyutunda kalır
              <p key={i} className={p.length < 240 ? fam.introFirst : styles.long}>
                {p}
              </p>
            ))}
          </div>
        </section>

        <section className={`${fam.block} ${styles.afterIntro}`} aria-labelledby="isler-baslik">
          <h2 id="isler-baslik" className={fam.blockTitle}>
            {t.did}
          </h2>
          <div className={styles.steps}>
            {STEPS.map((step, stepIndex) => {
              const works = detail.works.filter((w) => w.step === step);
              if (!works.length) return null;
              return (
                <div key={step} className={styles.step}>
                  <h3 className={styles.stepName}>
                    {locale === "tr"
                      ? step
                      : [homeTx[locale].stepNames.design, homeTx[locale].stepNames.build, homeTx[locale].stepNames.measure][
                          stepIndex
                        ]}
                  </h3>
                  <ul>
                    {works.map((w) => (
                      <li key={w.title}>
                        <h4>{w.title}</h4>
                        <p>{w.text}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {detail.extra && (
          <section className={fam.block} aria-labelledby="vurgu-baslik">
            <div className={styles.extra}>
              <Image src="/brand/verimet-logo.png" alt="Verimet" width={425} height={170} className={styles.extraLogo} />
              <div>
                <p className={styles.extraLabel}>{detail.extra.label}</p>
                <h2 id="vurgu-baslik" className={styles.extraTitle}>
                  {detail.extra.title}
                </h2>
                <p className={styles.extraText}>{detail.extra.text}</p>
                <Link href="/cozumler/veri-merkezi/verimet" className={styles.extraLink}>
                  {t.verimetLink}
                </Link>
              </div>
            </div>
          </section>
        )}

        {detail.gallery.length > 1 && (
          <section className={brand.gallery} aria-label={`${localized.title} ${t.gallery}`}>
            <ul>
              {detail.gallery.map((src) => (
                <li key={src}>
                  <Image src={src} alt={`${localized.title} ${t.fieldView}`} fill sizes="(max-width: 900px) 80vw, 34vw" />
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className={fam.block} aria-label={t.solutions}>
          <div className={styles.solutions}>
            <SectorSolutions sector={localized.title} items={families} title={t.solutions} />
          </div>
        </section>

        <section className={fam.block} aria-labelledby="diger-baslik">
          <h2 id="diger-baslik" className={fam.blockTitle}>
            {t.others}
          </h2>
          <ul className={styles.others}>
            {others.map((r) => {
              const otherLocalized = referencesIn(locale).find((item) => item.slug === r.slug) ?? r;
              const otherText = referenceText(r, locale);
              return (
                <li key={r.slug}>
                  <ZoomLink href={referenceHref(r)} src={r.image} className={styles.other}>
                    <span className={styles.otherPhoto} data-photo>
                      <Image src={r.image} alt="" fill sizes="(max-width: 900px) 100vw, 30vw" />
                    </span>
                    <span className={styles.otherStatus} data-status={r.status === "Tamamlandı" ? "done" : "ongoing"}>
                      {otherText.status}
                    </span>
                    <span className={styles.otherTitle}>{otherLocalized.title}</span>
                  </ZoomLink>
                </li>
              );
            })}
          </ul>
          <Link href="/referanslar" className={list.all}>
            {t.all}
          </Link>
        </section>

        <PageClosing title={t.close} text={t.closeText} action={t.action} />
      </main>
      <SiteFooter />
    </>
  );
}
