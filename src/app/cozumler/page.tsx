import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SolutionsDirectory, type DirectoryGroup } from "@/components/solutions-directory";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { referenceHref, references } from "@/lib/references";
import { sectorGroups, sectors } from "@/lib/sectors";
import { subGroups } from "@/lib/solution-menu";
import { familyBySlug, solutionFamilies, solutionGroups } from "@/lib/solutions";
import fam from "./[slug]/page.module.css";
import styles from "./page.module.css";
import { JsonLd } from "@/components/json-ld";
import { pageMeta } from "@/lib/site";
import { breadcrumb, graph, webPage } from "@/lib/schema";
import { ClosingBackdrop } from "@/components/closing-backdrop";

/* Başlık ve giriş cümlesi canlı sitedeki /cozumler sayfasıyla aynı */
const TITLE = "Dijital altyapıdan sürdürülebilirlik analizine uçtan uca çözümler";
const LEAD =
  "Akya, kritik tesis mühendisliği, dijital altyapı ve sürdürülebilirlik başlıklarını ölçülebilir proje çıktılarıyla ele alır.";

export const metadata: Metadata = pageMeta({ title: "Çözümler | AKYA Group", description: LEAD, path: "/cozumler" });

const GROUP_IDS = ["dijital-altyapilar", "kritik-tesis-muhendisligi", "surdurulebilirlik-ve-analiz"];

/*
 * Çözüm alanları dizini: 8 alan ve 61 alt çözümün hepsi tek sayfada, aranabilir.
 * Sıra: başlık ve arama, üç grup (yapışkan grup çubuğuyla), sektörden başlama,
 * sahadan projeler, kapanış. 3B yok (yalnız ana sayfadaki halkada).
 */
export default function SolutionsPage() {
  const groups: DirectoryGroup[] = solutionGroups.map((g, i) => ({
    id: GROUP_IDS[i],
    title: g,
    families: solutionFamilies
      .filter((f) => f.group === g)
      .map((f) => ({
        slug: f.slug,
        name: f.name,
        summary: f.summary,
        image: f.image,
        count: f.subs.length,
        subGroups: subGroups(f.slug),
      })),
  }));
  const total = solutionFamilies.reduce((n, f) => n + f.subs.length, 0);

  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd data={graph(webPage("/cozumler", "Çözümler", LEAD, "CollectionPage"), breadcrumb([["Çözümler", "/cozumler"]]))} />
        <SolutionsDirectory groups={groups} title={TITLE} lead={LEAD} total={total} />

        <section className={fam.block} aria-labelledby="sektor-baslik">
          <h2 id="sektor-baslik" className={fam.blockTitle}>
            Sektörünüzden başlayın
          </h2>
          <div className={styles.sectors}>
            {sectorGroups.map((g) => (
              <div key={g.title}>
                <h3 className={styles.sectorGroup}>{g.title}</h3>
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
            Sahada
          </h2>
          <ul className={styles.projects}>
            {references.map((r) => (
              <li key={r.slug} className={styles.project}>
                <div className={styles.projectImage}>
                  <Image src={r.image} alt={r.title} fill sizes="(max-width: 900px) 100vw, 25vw" />
                </div>
                <span className={styles.status} data-status={r.status === "Tamamlandı" ? "done" : "ongoing"}>
                  {r.status}
                </span>
                <h3 className={styles.projectTitle}>
                  <Link href={referenceHref(r)}>{r.title}</Link>
                </h3>
                <p className={styles.projectFamilies}>
                  {r.families.map((slug, i) => {
                    const f = familyBySlug(slug);
                    return f ? (
                      <span key={slug}>
                        {i > 0 && ", "}
                        <Link href={`/cozumler/${slug}`}>{f.name}</Link>
                      </span>
                    ) : null;
                  })}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className={fam.closingWrap} aria-labelledby="kapanis-baslik">
          <div className={fam.closing}>
            <ClosingBackdrop />
            <div>
              <h2 id="kapanis-baslik" className={fam.closingTitle}>
                Aradığınız çözümü birlikte belirleyelim
              </h2>
              <p className={fam.closingText}>
                Saha ihtiyacınızı, mevcut altyapınızı ve hedeflerinizi birlikte değerlendirerek uygulanabilir çözüm kapsamını
                oluşturalım.
              </p>
            </div>
            <div className={fam.closingActions}>
              <Link href="/iletisim" className={fam.primary}>
                Projenizi konuşalım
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
