import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CatalogGrid } from "@/components/catalog-grid";
import { PageClosing } from "@/components/page-closing";
import { SectionNav } from "@/components/section-nav";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WorldFootprint } from "@/components/world-footprint";
import { catalogIntro, catalogSectors, catalogStats, visibleProjects } from "@/lib/catalog";
import styles from "./page.module.css";
import { JsonLd } from "@/components/json-ld";
import { pageMeta } from "@/lib/site";
import { breadcrumb, graph, itemList, webPage } from "@/lib/schema";

const LEAD = "Sahadan buluta, sensörden yapay zekâya: dört kıtada teslim edilen projeler ve arkalarındaki kurumlar.";

export const metadata: Metadata = pageMeta({ title: "Projeler | AKYA Group", description: LEAD, path: "/projeler" });

const SECTIONS = [
  { id: "alanlar", label: "Çalışma alanlarımız" },
  { id: "ulkeler", label: "Ülkeler" },
  { id: "projeler", label: "Tüm projeler" },
  { id: "diger", label: "Global, Ar-Ge, veri merkezi" },
];

/*
 * Projeler: AKYA Group Proje Kataloğu'nun sitedeki karşılığı. Okuma düzeni:
 * her bölüm bir başlık ve ne yapılacağını söyleyen tek cümleyle açılır;
 * sayfa içi çubuk bölümler arasında yol gösterir. Sıra: başlık ve rakamlar,
 * üç çalışma alanı, ülkeler (harita), sektöre göre süzülen 20 proje,
 * Ar-Ge portföyü ve veri merkezi referansları, kapanış.
 */
export default function ProjectsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd
          data={graph(
            webPage("/projeler", "Projeler", LEAD, "CollectionPage", {
              mainEntity: itemList(visibleProjects.map((p) => [p.title, `/projeler/${p.slug}`])),
            }),
            breadcrumb([["Projeler", "/projeler"]]),
          )}
        />
        <header className={styles.head}>
          <h1 className={styles.title}>Projelerimiz</h1>
          <p className={styles.lead}>{LEAD}</p>
          <dl className={styles.stats}>
            {catalogStats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <SectionNav items={SECTIONS} label="Bu sayfada" />

        <section id="alanlar" className={styles.section} aria-labelledby="alanlar-baslik">
          <div className={styles.sectionHead}>
            <h2 id="alanlar-baslik" className={styles.h2}>
              Üç alanda çalışıyoruz
            </h2>
            <p className={styles.intro}>{catalogIntro.title}</p>
          </div>
          <ul className={styles.pillars}>
            {catalogIntro.pillars.map((p) => (
              <li key={p.name}>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="ulkeler" className={styles.section} aria-labelledby="ulkeler-baslik">
          <div className={styles.sectionHead}>
            <h2 id="ulkeler-baslik" className={styles.h2}>
              16 ülkede projemiz var
            </h2>
            <p className={styles.intro}>Haritadan ya da listeden bir ülke seçin; o ülkedeki projeler altta açılır.</p>
          </div>
          <WorldFootprint />
        </section>

        <section id="projeler" className={styles.section} aria-labelledby="projeler-baslik">
          <div className={styles.sectionHead}>
            <h2 id="projeler-baslik" className={styles.h2}>
              Tüm projeler
            </h2>
            <p className={styles.intro}>
              Katalogumuzdaki {visibleProjects.length} proje. Bir sektör seçerek listeyi daraltabilir, karta tıklayarak projenin
              ayrıntılarını okuyabilirsiniz.
            </p>
          </div>
          <Suspense fallback={null}>
            <CatalogGrid projects={visibleProjects} sectors={catalogSectors} />
          </Suspense>
        </section>

        <section id="diger" className={styles.section} aria-labelledby="diger-baslik">
          <div className={styles.sectionHead}>
            <h2 id="diger-baslik" className={styles.h2}>
              AKYA Global, Ar-Ge ve veri merkezi
            </h2>
            <p className={styles.intro}>
              Yurt dışı işlerimizin, Ar-Ge portföyümüzün ve veri merkezi referanslarımızın kendi sayfaları var.
            </p>
          </div>
          <ul className={styles.more}>
            <li>
              <Link href="/projeler/akya-global" className={styles.moreCard}>
                <span className={styles.moreTitle}>AKYA Global</span>
                <span className={styles.moreText}>
                  Türkiye dışındaki projelerimiz: Avrupa, Orta Doğu, Afrika ve Amerika&apos;da yaptığımız işler haritada.
                </span>
                <span className={styles.moreLink}>Yurt dışı projeleri görün</span>
              </Link>
            </li>
            <li>
              <Link href="/projeler/ar-ge-portfoyu" className={styles.moreCard}>
                <span className={styles.moreTitle}>Ar-Ge portföyümüz</span>
                <span className={styles.moreText}>
                  Grup şirketlerimizle yürüttüğümüz Ar-Ge projeleri ve teknolojilerimizin kullanıldığı sektörler.
                </span>
                <span className={styles.moreLink}>Ar-Ge portföyünü görün</span>
              </Link>
            </li>
            <li>
              <Link href="/referanslar" className={styles.moreCard}>
                <span className={styles.moreTitle}>Veri merkezi referanslarımız</span>
                <span className={styles.moreText}>
                  RTÜK, Türk Telekom, Çevre ve Şehircilik Bakanlığı ve PTT veri merkezlerinde yaptığımız işler.
                </span>
                <span className={styles.moreLink}>Referansları görün</span>
              </Link>
            </li>
          </ul>
        </section>

        <PageClosing
          title="Projenizi birlikte değerlendirelim"
          text="Saha ihtiyacınızı, mevcut altyapınızı ve hedeflerinizi birlikte değerlendirerek uygulanabilir çözüm kapsamını oluşturalım."
        />
      </main>
      <SiteFooter />
    </>
  );
}
