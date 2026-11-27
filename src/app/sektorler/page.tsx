import type { Metadata } from "next";
import Link from "next/link";
import { SectorExplorer } from "@/components/sector-explorer";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { explorerGroups } from "@/lib/sector-view";
import fam from "../cozumler/[slug]/page.module.css";
import styles from "./page.module.css";
import { JsonLd } from "@/components/json-ld";
import { pageMeta } from "@/lib/site";
import { breadcrumb, graph, webPage } from "@/lib/schema";
import { ClosingBackdrop } from "@/components/closing-backdrop";

/* Başlık ve giriş cümlesi canlı sitedeki /sektorler sayfasıyla aynı */
const TITLE = "Kritik operasyonlar için sektör odaklı dijital çözümler";
const LEAD =
  "Her sektörün risk, regülasyon ve operasyon dinamiklerini dikkate alarak uygulanabilir teknoloji çözümleri tasarlarız.";

export const metadata: Metadata = pageMeta({ title: "Sektörler | AKYA Group", description: LEAD, path: "/sektorler" });

/*
 * Sektörler: ziyaretçi sektörünü seçer; sağda o sektörün kapsam diyagramı
 * (çalışılan alanlar yanar), tanımı, öne çıkan çözümleri ve sahadaki projeleri
 * değişir. Altta kapanış.
 */
export default function SectorsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd
          data={graph(webPage("/sektorler", "Sektörler", LEAD, "CollectionPage"), breadcrumb([["Sektörler", "/sektorler"]]))}
        />
        <section className={styles.head} aria-labelledby="sektorler-baslik">
          <h1 id="sektorler-baslik" className={styles.title}>
            {TITLE}
          </h1>
          <p className={styles.lead}>{LEAD}</p>
        </section>

        <SectorExplorer groups={explorerGroups()} />

        <section className={fam.closingWrap} aria-labelledby="kapanis-baslik">
          <div className={fam.closing}>
            <ClosingBackdrop />
            <div>
              <h2 id="kapanis-baslik" className={fam.closingTitle}>
                Sektörünüz için doğru altyapıyı birlikte planlayalım
              </h2>
              <p className={fam.closingText}>
                İhtiyaçlarınızı, risklerinizi ve gelişim hedeflerinizi ölçülebilir bir mühendislik planına dönüştürelim.
              </p>
            </div>
            <div className={fam.closingActions}>
              <Link href="/iletisim" className={fam.primary}>
                İletişime geçin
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
