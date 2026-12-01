import type { Metadata } from "next";
import Link from "next/link";
import { GlobalGrid } from "@/components/global-grid";
import { GlobalHero } from "@/components/global-hero";
import { JsonLd } from "@/components/json-ld";
import { PageClosing } from "@/components/page-closing";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { GLOBAL_PATH, globalIntro, globalProjects, globalStats, globalWorks } from "@/lib/global";
import { breadcrumb, graph, itemList, webPage } from "@/lib/schema";
import { pageMeta } from "@/lib/site";
import base from "../page.module.css";
import styles from "./page.module.css";

const LEAD = `${globalIntro.text} Türkiye dışında ${globalStats[0].value} ülkede yürüttüğümüz projeler ve işler.`;

export const metadata: Metadata = pageMeta({ title: "AKYA Global | AKYA Group", description: LEAD, path: GLOBAL_PATH });

/*
 * AKYA Global: proje kataloğundaki Türkiye dışı işler. Açılışta tam ekran
 * lacivert harita: Ankara'dan ülkelere yaylar ve işler arasında dönen bir
 * tur; başlık, rakamlar ve düğmeler solda, harita sağda. Sonra projeler tek büyük haritada numaralı işaretler ve altında numaralı liste, diğer işler, kapanış. Ana sayfadaki "AKYA Global" kartı buraya gelir.
 */
export default function GlobalPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd
          data={graph(
            webPage(GLOBAL_PATH, "AKYA Global", LEAD, "CollectionPage", {
              mainEntity: itemList(globalProjects.map((p) => [p.title, p.href!])),
            }),
            breadcrumb([
              ["Projeler", "/projeler"],
              ["AKYA Global", GLOBAL_PATH],
            ]),
          )}
        />
        <GlobalHero items={[...globalProjects, ...globalWorks]}>
          <div className={styles.intro}>
            <p className={styles.crumbs}>
              <Link href="/projeler">Projeler</Link> / AKYA Global
            </p>
            <h1 className={styles.title}>AKYA Global</h1>
            <p className={styles.lead}>
              <strong>{globalIntro.title}.</strong> {globalIntro.text}
            </p>
          </div>
          <div className={styles.side}>
            <dl className={styles.stats}>
              {globalStats.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
            <div className={styles.actions}>
              <a href="#yurtdisi" className={styles.primary}>
                Projeleri inceleyin
              </a>
              <Link href="/iletisim" className={styles.secondary}>
                Projenizi konuşalım
              </Link>
            </div>
          </div>
        </GlobalHero>

        <section id="yurtdisi" className={base.section} aria-labelledby="yurtdisi-baslik">
          <div className={base.sectionHead}>
            <h2 id="yurtdisi-baslik" className={base.h2}>
              Yurt dışındaki projelerimiz
            </h2>
            <p className={base.intro}>
              Haritadaki numaralar alttaki listeyle aynı; birinin üzerine gelince projenin ülkeleri öne çıkar. En altta
              katalogdaki {globalWorks.length} diğer iş.
            </p>
          </div>
          <GlobalGrid projects={globalProjects} works={globalWorks} />
        </section>

        <PageClosing
          title="Yurt dışındaki projenizi konuşalım"
          text="Sahadaki ihtiyacı, mevcut altyapıyı ve teslim koşullarını birlikte değerlendirerek uygulanabilir kapsamı oluşturalım."
        />
      </main>
      <SiteFooter />
    </>
  );
}
