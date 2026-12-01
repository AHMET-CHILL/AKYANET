import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/i18n/client";
import { SolutionsDirectory, type DirectoryGroup } from "@/components/solutions-directory";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { referenceHref, references } from "@/lib/references";
import { sectorGroups } from "@/lib/sectors";
import { subGroups } from "@/lib/solution-menu";
import { solutionGroups } from "@/lib/solutions";
import fam from "./[slug]/page.module.css";
import styles from "./page.module.css";
import { JsonLd } from "@/components/json-ld";
import { pageMeta } from "@/lib/site";
import { breadcrumb, graph, webPage } from "@/lib/schema";
import { ClosingBackdrop } from "@/components/closing-backdrop";
import { getLocale } from "@/i18n/server";
import { familiesIn, groupName, referencesIn, sectorsIn, subTitle } from "@/i18n/data";
import { referenceText } from "@/i18n/home";

/* Başlık ve giriş cümlesi canlı sitedeki /cozumler sayfasıyla aynı */
const TITLE = "Dijital altyapıdan sürdürülebilirlik analizine uçtan uca çözümler";
const LEAD =
  "Akya, kritik tesis mühendisliği, dijital altyapı ve sürdürülebilirlik başlıklarını ölçülebilir proje çıktılarıyla ele alır.";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const copy = pageCopy(locale);
  return pageMeta({ title: `${copy.navTitle} | AKYA Group`, description: copy.lead, path: "/cozumler", locale });
}

const GROUP_IDS = ["dijital-altyapilar", "kritik-tesis-muhendisligi", "surdurulebilirlik-ve-analiz"];

/*
 * Çözüm alanları dizini: 8 alan ve 61 alt çözümün hepsi tek sayfada, aranabilir.
 * Sıra: başlık ve arama, üç grup (yapışkan grup çubuğuyla), sektörden başlama,
 * sahadan projeler, kapanış. 3B yok (yalnız ana sayfadaki halkada).
 */
export default async function SolutionsPage() {
  const locale = await getLocale();
  const copy = pageCopy(locale);
  const families = familiesIn(locale);
  const sectors = sectorsIn(locale);
  const translatedReferences = new Map(referencesIn(locale).map((reference) => [reference.slug, reference.title]));
  const groups: DirectoryGroup[] = solutionGroups.map((g, i) => ({
    id: GROUP_IDS[i],
    title: groupName(g, locale),
    families: families
      .filter((f) => f.group === g)
      .map((f) => ({
        slug: f.slug,
        name: f.name,
        summary: f.summary,
        image: f.image,
        count: f.subs.length,
        subGroups: subGroups(f.slug).map((subGroup) => ({
          ...subGroup,
          title: subGroup.title ? groupName(subGroup.title, locale) : null,
          subs: subGroup.subs.map((sub) => ({ ...sub, title: subTitle(sub.slug, sub.title, locale) })),
        })),
      })),
  }));
  const total = families.reduce((n, f) => n + f.subs.length, 0);

  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd data={graph(webPage("/cozumler", copy.navTitle, copy.lead, "CollectionPage"), breadcrumb([[copy.navTitle, "/cozumler"]]))} />
        <SolutionsDirectory groups={groups} title={copy.title} lead={copy.lead} total={total} />

        <section className={fam.block} aria-labelledby="sektor-baslik">
          <h2 id="sektor-baslik" className={fam.blockTitle}>
            {copy.startSector}
          </h2>
          <div className={styles.sectors}>
            {sectorGroups.map((g) => (
              <div key={g.title}>
                <h3 className={styles.sectorGroup}>{groupName(g.title, locale)}</h3>
                <ul>
                  {g.slugs.map((slug) => {
                    const s = sectors.find((x) => x.slug === slug)!;
                    return (
                      <li key={slug}>
                        <Link href={`/sektorler/${slug}`}>{s.name}</Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className={fam.block} aria-labelledby="sahada-baslik">
          <h2 id="sahada-baslik" className={fam.blockTitle}>
            {copy.field}
          </h2>
          <ul className={styles.projects}>
            {references.map((r) => {
              const translated = referenceText(r, locale);
              return (
              <li key={r.slug} className={styles.project}>
                <div className={styles.projectImage}>
                  <Image src={r.image} alt={r.title} fill sizes="(max-width: 900px) 100vw, 25vw" />
                </div>
                <span className={styles.status} data-status={r.status === "Tamamlandı" ? "done" : "ongoing"}>
                  {translated.status}
                </span>
                <h3 className={styles.projectTitle}>
                  <Link href={referenceHref(r)}>{translatedReferences.get(r.slug) ?? r.title}</Link>
                </h3>
                <p className={styles.projectFamilies}>
                  {r.families.map((slug, i) => {
                    const f = families.find((family) => family.slug === slug);
                    return f ? (
                      <span key={slug}>
                        {i > 0 && ", "}
                        <Link href={`/cozumler/${slug}`}>{f.name}</Link>
                      </span>
                    ) : null;
                  })}
                </p>
              </li>
              );
            })}
          </ul>
        </section>

        <section className={fam.closingWrap} aria-labelledby="kapanis-baslik">
          <div className={fam.closing}>
            <ClosingBackdrop />
            <div>
              <h2 id="kapanis-baslik" className={fam.closingTitle}>
                {copy.closingTitle}
              </h2>
              <p className={fam.closingText}>
                {copy.closingText}
              </p>
            </div>
            <div className={fam.closingActions}>
              <Link href="/iletisim" className={fam.primary}>
                {copy.cta}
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

function pageCopy(locale: "tr" | "en" | "it") {
  if (locale === "en")
    return {
      navTitle: "Solutions",
      title: "End-to-end solutions from digital infrastructure to sustainability analysis",
      lead: "AKYA addresses critical facility engineering, digital infrastructure and sustainability through measurable project outcomes.",
      startSector: "Start with your sector",
      field: "In the field",
      closingTitle: "Let's identify the right solution together",
      closingText: "Let's assess your site requirements, existing infrastructure and goals together to define a practical solution scope.",
      cta: "Discuss your project",
    };
  if (locale === "it")
    return {
      navTitle: "Soluzioni",
      title: "Soluzioni complete, dall'infrastruttura digitale all'analisi di sostenibilità",
      lead: "AKYA affronta l'ingegneria degli impianti critici, l'infrastruttura digitale e la sostenibilità con risultati di progetto misurabili.",
      startSector: "Partite dal vostro settore",
      field: "Sul campo",
      closingTitle: "Individuiamo insieme la soluzione giusta",
      closingText: "Valutiamo insieme le esigenze del sito, l'infrastruttura esistente e gli obiettivi per definire una soluzione concreta.",
      cta: "Parliamo del vostro progetto",
    };
  return { navTitle: "Çözümler", title: TITLE, lead: LEAD, startSector: "Sektörünüzden başlayın", field: "Sahada", closingTitle: "Aradığınız çözümü birlikte belirleyelim", closingText: "Saha ihtiyacınızı, mevcut altyapınızı ve hedeflerinizi birlikte değerlendirerek uygulanabilir çözüm kapsamını oluşturalım.", cta: "Projenizi konuşalım" };
}
