import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CatalogGrid } from "@/components/catalog-grid";
import { PageClosing } from "@/components/page-closing";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WorldFootprint } from "@/components/world-footprint";
import { catalogIntro, catalogSectors, catalogStats, visibleProjects } from "@/lib/catalog";
import fam from "../cozumler/[slug]/page.module.css";
import styles from "./page.module.css";

const LEAD = "Sahadan buluta, sensörden yapay zekâya: dört kıtada teslim edilen projeler ve arkalarındaki kurumlar.";

export const metadata: Metadata = { title: "Projeler | AKYA Group", description: LEAD };

/*
 * Projeler: AKYA Group Proje Kataloğu'nun sitedeki karşılığı. Başlık ve
 * katalogdaki rakamlar, üç yetkinlik, sektöre göre süzülebilen 20 proje,
 * veri merkezi referanslarına geçiş, kapanış.
 */
export default function ProjectsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className={styles.head} aria-labelledby="projeler-baslik">
          <h1 id="projeler-baslik" className={styles.title}>
            Projelerimiz
          </h1>
          <p className={styles.lead}>{LEAD}</p>
          <dl className={styles.stats}>
            {catalogStats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={fam.block} aria-labelledby="yetkinlik-baslik">
          <h2 id="yetkinlik-baslik" className={styles.subTitle}>
            {catalogIntro.title}
          </h2>
          <ul className={styles.pillars}>
            {catalogIntro.pillars.map((p) => (
              <li key={p.name}>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={fam.block} aria-labelledby="dunya-baslik">
          <h2 id="dunya-baslik" className={fam.blockTitle}>
            16 ülkede proje referansı
          </h2>
          <WorldFootprint />
        </section>

        <section className={fam.block} aria-labelledby="liste-baslik">
          <h2 id="liste-baslik" className={fam.blockTitle}>
            Yirmi proje, yirmi kurum
          </h2>
          <Suspense fallback={null}>
            <CatalogGrid projects={visibleProjects} sectors={catalogSectors} />
          </Suspense>
        </section>

        <section className={fam.block} aria-labelledby="vm-baslik">
          <div className={styles.bridge}>
            <div>
              <h2 className={styles.bridgeTitle}>Ar-Ge portföyümüz</h2>
              <p>Grup şirketlerimizle yürüttüğümüz Ar-Ge projeleri ve teknolojilerimizin kullanıldığı sektörler.</p>
            </div>
            <Link href="/projeler/ar-ge-portfoyu" className={fam.primary}>
              Ar-Ge portföyünü görün
            </Link>
          </div>
          <div className={styles.bridge}>
            <div>
              <h2 id="vm-baslik" className={styles.bridgeTitle}>
                Veri merkezi referanslarımız
              </h2>
              <p>RTÜK, Türk Telekom, Çevre ve Şehircilik Bakanlığı ve PTT veri merkezlerinde yaptığımız işler.</p>
            </div>
            <Link href="/referanslar" className={fam.primary}>
              Referansları görün
            </Link>
          </div>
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
