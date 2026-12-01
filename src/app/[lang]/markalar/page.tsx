import type { Metadata } from "next";
import { Link } from "@/i18n/client";
import { BrandList } from "@/components/brand-cards";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import fam from "../cozumler/[slug]/page.module.css";
import styles from "../sektorler/page.module.css";
import { JsonLd } from "@/components/json-ld";
import { pageMeta } from "@/lib/site";
import { breadcrumb, graph, webPage } from "@/lib/schema";
import { ClosingBackdrop } from "@/components/closing-backdrop";
import { getLocale } from "@/i18n/server";
import { brandsIn } from "@/i18n/data";

const LEAD =
  "AKYA Group çatısı altında tarımdan sağlığa, yazılımdan veri merkezi müşavirliğine farklı alanlarda çalışan beş marka.";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const copy = pageCopy(locale);
  return pageMeta({ title: `${copy.navTitle} | AKYA Group`, description: copy.lead, path: "/markalar", locale });
}

/*
 * Markalar: başlık, beş marka satırı (logo, alan, ad, ne yaptığı, sitesi,
 * fotoğraf; tıklayınca fotoğraf marka sayfasının çerçevesine büyür), kapanış. akya.net'te bu sayfanın karşılığı yok.
 */
export default async function BrandsPage() {
  const locale = await getLocale();
  const copy = pageCopy(locale);
  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd data={graph(webPage("/markalar", copy.navTitle, copy.lead, "CollectionPage"), breadcrumb([[copy.navTitle, "/markalar"]]))} />
        <section className={styles.head} aria-labelledby="markalar-baslik">
          <h1 id="markalar-baslik" className={styles.title}>
            {copy.title}
          </h1>
          <p className={styles.lead}>{copy.lead}</p>
        </section>

        <section className={`${fam.block} ${styles.flush}`} aria-label={copy.navTitle}>
          <BrandList brands={brandsIn(locale)} />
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
  if (locale === "en") return { navTitle: "Brands", title: "Our group companies", lead: "Five brands operating across agriculture, healthcare, software and data centre consultancy under AKYA Group.", closingTitle: "Let's assess your project together", closingText: "Let's assess your site requirements, existing infrastructure and goals together to define a practical solution scope.", cta: "Discuss your project" };
  if (locale === "it") return { navTitle: "Marchi", title: "Le società del gruppo", lead: "Cinque marchi attivi nell'agricoltura, nella sanità, nel software e nella consulenza per data center sotto AKYA Group.", closingTitle: "Valutiamo insieme il vostro progetto", closingText: "Valutiamo esigenze del sito, infrastruttura esistente e obiettivi per definire una soluzione concreta.", cta: "Parliamo del vostro progetto" };
  return { navTitle: "Markalar", title: "Grup şirketlerimiz", lead: LEAD, closingTitle: "Projenizi birlikte değerlendirelim", closingText: "Saha ihtiyacınızı, mevcut altyapınızı ve hedeflerinizi birlikte değerlendirerek uygulanabilir çözüm kapsamını oluşturalım.", cta: "Projenizi konuşalım" };
}
