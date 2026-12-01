import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Link } from "@/i18n/client";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { solutionDetails } from "@/lib/solution-details";
import { subGroups } from "@/lib/solution-menu";
import { familyBySlug, solutionFamilies } from "@/lib/solutions";
import fam from "../page.module.css";
import styles from "./page.module.css";
import { JsonLd } from "@/components/json-ld";
import { pageMeta } from "@/lib/site";
import { breadcrumb, graph, service, webPage } from "@/lib/schema";
import { ClosingBackdrop } from "@/components/closing-backdrop";
import { getLocale } from "@/i18n/server";
import { familiesIn, groupName, subTitle } from "@/i18n/data";
import { overlay } from "@/i18n/overlay";
import type { Locale } from "@/i18n/config";

type Params = Promise<{ slug: string; sub: string }>;

export function generateStaticParams() {
  return solutionFamilies.flatMap((f) => f.subs.map((s) => ({ slug: f.slug, sub: s.slug })));
}

async function load(params: Params) {
  const locale = await getLocale();
  const { slug, sub } = await params;
  const rawFamily = familyBySlug(slug);
  const rawItem = rawFamily?.subs.find((s) => s.slug === sub);
  const rawDetail = solutionDetails[`${slug}/${sub}`];
  if (!rawFamily || !rawItem || !rawDetail) notFound();
  const ui = subPageUi(locale);
  if (locale === "tr") return { family: rawFamily, item: rawItem, detail: rawDetail, locale, ui };
  const familyData = familiesIn(locale).find((family) => family.slug === slug)!;
  const itemData = familyData.subs.find((entry) => entry.slug === sub)!;
  const family = { ...rawFamily, name: familyData.name, summary: familyData.summary };
  const item = { ...rawItem, title: itemData.title };
  const detail = overlay(locale, "solution-details", solutionDetails)[`${slug}/${sub}`];
  return { family, item, detail, locale, ui };
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { family, item, detail, locale } = await load(params);
  return pageMeta({
    title: `${item.title} | ${family.name} | AKYA Group`,
    description: detail.lead,
    path: `/cozumler/${family.slug}/${item.slug}`,
    image: family.image,
    locale,
  });
}

/*
 * Alt çözüm sayfası: www.akya.net/cozumler/[aile]/[alt] içeriği, alan sayfasıyla
 * aynı dilde. Sıra: hero (alanın saha fotoğrafıyla), çözüm tanımı, kapsam,
 * teslim çıktıları ve kullanım alanları, entegrasyonlar, alanın diğer alt
 * çözümleri, kapanış.
 */
export default async function SolutionSubPage({ params }: { params: Params }) {
  const { family, item, detail, locale, ui } = await load(params);
  const groups = subGroups(family.slug).map((group) => ({
    ...group,
    title: group.title ? groupName(group.title, locale) : null,
    subs: group.subs.map((sub) => ({ ...sub, title: subTitle(sub.slug, sub.title, locale) })),
  }));

  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd
          data={graph(
            webPage(`/cozumler/${family.slug}/${item.slug}`, item.title, detail.lead),
            service(`/cozumler/${family.slug}/${item.slug}`, item.title, detail.lead, family.name),
            breadcrumb([
              [ui.solutions, "/cozumler"],
              [family.name, `/cozumler/${family.slug}`],
              [item.title, `/cozumler/${family.slug}/${item.slug}`],
            ]),
          )}
        />
        <section className={fam.hero}>
          <div className={`${fam.frame} ${styles.frame}`}>
            <div className={fam.text}>
              <nav className={styles.crumbs} aria-label={ui.location}>
                <Link href="/cozumler">{ui.solutions}</Link>
                <span aria-hidden="true">/</span>
                <Link href={`/cozumler/${family.slug}`}>{family.name}</Link>
              </nav>
              <h1 className={styles.name}>{item.title}</h1>
              <p className={fam.lead}>{detail.lead}</p>
              <div className={fam.actions}>
                <Link href="/iletisim" className={fam.primary}>
                  {ui.getInfo}
                </Link>
                <a href="#kapsam" className={styles.secondary}>
                  {ui.viewScope}
                </a>
              </div>
            </div>
            <div className={styles.photo}>
              <Image src={family.image} alt="" fill priority sizes="(max-width: 900px) 100vw, 50vw" quality={85} />
            </div>
          </div>
        </section>

        <section className={fam.intro} aria-labelledby="tanim-baslik">
          <h2 id="tanim-baslik" className={fam.introTitle}>
            {detail.def.title ?? ui.definition}
          </h2>
          <div className={fam.introBody}>
            {detail.def.paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? fam.introFirst : undefined}>
                {p}
              </p>
            ))}
          </div>
        </section>

        <section id="kapsam" className={fam.scope} aria-labelledby="kapsam-baslik">
          <div className={fam.scopeFrame}>
            <h2 id="kapsam-baslik" className={`${fam.scopeTitle} ${styles.titleTight}`}>
              {detail.labels?.scope ?? ui.scope}
            </h2>
            {detail.scope.title && <p className={styles.sub}>{detail.scope.title}</p>}
            <ul className={styles.scope}>
              {detail.scope.items.map((s) => (
                <li key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`${fam.block} ${styles.pair}`} aria-label={ui.outputsAndUses}>
          {detail.deliverables.items.length > 0 && (
            <div>
              <h2 className={styles.pairTitle}>{detail.labels?.deliverables ?? ui.deliverables}</h2>
              {detail.deliverables.title && <p className={styles.sub}>{detail.deliverables.title}</p>}
              <ul className={styles.lines}>
                {detail.deliverables.items.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          )}
          {detail.uses.items.length > 0 && (
            <div>
              <h2 className={styles.pairTitle}>{ui.useCases}</h2>
              {detail.uses.title && <p className={styles.sub}>{detail.uses.title}</p>}
              <ul className={styles.lines}>
                {detail.uses.items.map((u) => (
                  <li key={u}>{u}</li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {detail.integrations.items.length > 0 && (
          <section className={fam.block} aria-labelledby="entegrasyon-baslik">
            <h2 id="entegrasyon-baslik" className={styles.pairTitle}>
              {ui.technicalIntegrations}
            </h2>
            {detail.integrations.title && <p className={styles.sub}>{detail.integrations.title}</p>}
            <ul className={styles.tags}>
              {detail.integrations.items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
        )}

        <section className={fam.block} aria-labelledby="diger-baslik">
          <h2 id="diger-baslik" className={fam.blockTitle}>
            {ui.otherSolutions(family.name)}
          </h2>
          <div className={styles.others}>
            {groups.map((g) => (
              <div key={g.title ?? "tek"} className={styles.otherGroup}>
                {g.title && <h3>{g.title}</h3>}
                <ul>
                  {g.subs.map((s) => (
                    <li key={s.slug}>
                      {s.slug === item.slug ? (
                        <span aria-current="page">{s.title}</span>
                      ) : (
                        <Link href={`/cozumler/${family.slug}/${s.slug}`}>{s.title}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Link href={`/cozumler/${family.slug}`} className={styles.back}>
            {ui.back(family.name)}
          </Link>
        </section>

        <section className={fam.closingWrap} aria-labelledby="kapanis-baslik">
          <div className={fam.closing}>
            <ClosingBackdrop />
            <div>
              <h2 id="kapanis-baslik" className={fam.closingTitle}>
                {ui.closingTitle}
              </h2>
              <p className={fam.closingText}>{ui.closingText}</p>
            </div>
            <div className={fam.closingActions}>
              <Link href="/iletisim" className={fam.primary}>
                {ui.cta}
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

function subPageUi(locale: Locale) {
  if (locale === "en")
    return {
      solutions: "Solutions",
      location: "Breadcrumb",
      getInfo: "Request information",
      viewScope: "View scope",
      definition: "Solution overview",
      scope: "Service and product scope",
      deliverables: "Deliverables",
      outputsAndUses: "Deliverables and use cases",
      useCases: "Use cases",
      technicalIntegrations: "Technical integrations",
      otherSolutions: (name: string) => `Other ${name} solutions`,
      back: (name: string) => `Back to ${name}`,
      closingTitle: "Let's adapt this solution to your project",
      closingText: "Let's assess your site requirements, existing infrastructure and goals to define a practical solution scope.",
      cta: "Discuss your project",
    };
  if (locale === "it")
    return {
      solutions: "Soluzioni",
      location: "Percorso",
      getInfo: "Richiedete informazioni",
      viewScope: "Scoprite l'ambito",
      definition: "Panoramica della soluzione",
      scope: "Ambito di servizi e prodotti",
      deliverables: "Risultati",
      outputsAndUses: "Risultati e ambiti di utilizzo",
      useCases: "Ambiti di utilizzo",
      technicalIntegrations: "Integrazioni tecniche",
      otherSolutions: (name: string) => `Altre soluzioni ${name}`,
      back: (name: string) => `Torna a ${name}`,
      closingTitle: "Adattiamo questa soluzione al vostro progetto",
      closingText: "Valutiamo esigenze del sito, infrastruttura esistente e obiettivi per definire una soluzione concreta.",
      cta: "Parliamo del vostro progetto",
    };
  return {
    solutions: "Çözümler",
    location: "Konum",
    getInfo: "Teklif veya bilgi alın",
    viewScope: "Kapsamı görün",
    definition: "Çözüm tanımı",
    scope: "Hizmet ve ürün kapsamı",
    deliverables: "Teslim çıktıları",
    outputsAndUses: "Teslim çıktıları ve kullanım alanları",
    useCases: "Kullanım alanları",
    technicalIntegrations: "Teknik entegrasyonlar",
    otherSolutions: (name: string) => `${name} alanındaki diğer çözümler`,
    back: (name: string) => `${name} sayfasına dönün`,
    closingTitle: "Bu çözümü projenize uyarlayalım",
    closingText:
      "Saha ihtiyacınızı, mevcut altyapınızı ve hedeflerinizi birlikte değerlendirerek uygulanabilir çözüm kapsamını oluşturalım.",
    cta: "Projenizi konuşalım",
  };
}
