import type { Metadata } from "next";
import Link from "next/link";
import { NotFoundFinder } from "@/components/not-found-finder";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { brands } from "@/lib/brands";
import { visibleProjects } from "@/lib/catalog";
import { contact } from "@/lib/contact";
import { references } from "@/lib/references";
import { sectors } from "@/lib/sectors";
import { sitePages } from "@/lib/site-index";
import { solutionFamilies } from "@/lib/solutions";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Sayfa bulunamadı | AKYA Group",
  description: "Aradığınız sayfa bulunamadı. Sitede arayın ya da çözümler, sektörler, projeler ve iletişim sayfalarına gidin.",
};

const subCount = solutionFamilies.reduce((n, f) => n + f.subs.length, 0);

/** Sitenin ana bölümleri: kaybolan ziyaretçinin gidebileceği yerler */
const DESTINATIONS = [
  {
    href: "/cozumler",
    title: "Çözümler",
    text: `${solutionFamilies.length} alan, ${subCount} çözüm: veri merkezi, DCIM, zayıf akım, test ve analiz.`,
  },
  { href: "/sektorler", title: "Sektörler", text: `${sectors.length} sektörde hangi çözümleri sunduğumuz.` },
  { href: "/projeler", title: "Projeler", text: `16 ülkede ${visibleProjects.length} proje ve Ar-Ge portföyümüz.` },
  {
    href: "/referanslar",
    title: "Referanslar",
    text: `${references.length} veri merkezi referansı: RTÜK, Türk Telekom, PTT ve diğerleri.`,
  },
  { href: "/markalar", title: "Markalar", text: `${brands.length} markamız ve çalıştıkları alanlar.` },
  { href: "/iletisim", title: "İletişim", text: `${contact.phone} · ${contact.email}` },
];

/**
 * 404: Bulunamayan her adres buraya düşer. Ziyaretçiyi ana sayfaya atmak
 * yerine aradığı sayfayı bulmasına yardım eder: adresten tahmin edilen
 * sayfalar, site içi arama, ana bölümler. Next 404 durum kodunu ve
 * "noindex" etiketini kendisi ekler.
 */
export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className={styles.page}>
        <div className={styles.main}>
          <div className={styles.head}>
            <p className={styles.code}>404</p>
            <h1 className={styles.title}>Bu sayfayı bulamadık</h1>
            <p className={styles.lead}>
              Adres yanlış yazılmış ya da sayfa taşınmış olabilir. Aradığınız sayfa büyük ihtimalle aşağıda; bulamazsanız bize
              yazın, yardımcı olalım.
            </p>
            <div className={styles.actions}>
              <Link href="/" className={styles.primary}>
                Ana sayfaya dönün
              </Link>
              <Link href="/iletisim" className={styles.secondary}>
                Bize yazın
              </Link>
            </div>
          </div>

          <NotFoundFinder pages={sitePages()} />
        </div>

        <section className={styles.more} aria-labelledby="bolumler-baslik">
          <h2 id="bolumler-baslik" className={styles.moreTitle}>
            Sitede neler var
          </h2>
          <ul className={styles.cards}>
            {DESTINATIONS.map((d) => (
              <li key={d.href}>
                <Link href={d.href} className={styles.card}>
                  <span className={styles.cardTitle}>{d.title}</span>
                  <span className={styles.cardText}>{d.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
