import type { Metadata } from "next";
import Link from "next/link";
import { BrandList } from "@/components/brand-cards";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { brands } from "@/lib/brands";
import fam from "../cozumler/[slug]/page.module.css";
import styles from "../sektorler/page.module.css";
import { JsonLd } from "@/components/json-ld";
import { pageMeta } from "@/lib/site";
import { breadcrumb, graph, webPage } from "@/lib/schema";
import { ClosingBackdrop } from "@/components/closing-backdrop";

const LEAD =
  "AKYA Group çatısı altında tarımdan sağlığa, yazılımdan veri merkezi müşavirliğine farklı alanlarda çalışan beş marka.";

export const metadata: Metadata = pageMeta({ title: "Markalar | AKYA Group", description: LEAD, path: "/markalar" });

/*
 * Markalar: başlık, beş marka satırı (logo, alan, ad, ne yaptığı, sitesi,
 * fotoğraf; tıklayınca fotoğraf marka sayfasının çerçevesine büyür), kapanış. akya.net'te bu sayfanın karşılığı yok.
 */
export default function BrandsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd data={graph(webPage("/markalar", "Markalar", LEAD, "CollectionPage"), breadcrumb([["Markalar", "/markalar"]]))} />
        <section className={styles.head} aria-labelledby="markalar-baslik">
          <h1 id="markalar-baslik" className={styles.title}>
            Grup şirketlerimiz
          </h1>
          <p className={styles.lead}>{LEAD}</p>
        </section>

        <section className={`${fam.block} ${styles.flush}`} aria-label="Markalar">
          <BrandList brands={brands} />
        </section>

        <section className={fam.closingWrap} aria-labelledby="kapanis-baslik">
          <div className={fam.closing}>
            <ClosingBackdrop />
            <div>
              <h2 id="kapanis-baslik" className={fam.closingTitle}>
                Projenizi birlikte değerlendirelim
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
