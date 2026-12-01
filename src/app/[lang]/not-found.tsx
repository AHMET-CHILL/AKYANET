import type { Metadata } from "next";
import { Link } from "@/i18n/client";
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
import { getLocale } from "@/i18n/server";
import type { Locale } from "@/i18n/config";
import { sitePagesIn } from "@/i18n/site-pages";

const notFoundUi = (locale: Locale) => ({
  tr: { title: "Sayfa bulunamadı", description: "Aradığınız sayfa bulunamadı. Sitede arayın ya da çözümler, sektörler, projeler ve iletişim sayfalarına gidin.", heading: "Bu sayfayı bulamadık", lead: "Adres yanlış yazılmış ya da sayfa taşınmış olabilir. Aradığınız sayfa büyük ihtimalle aşağıda; bulamazsanız bize yazın, yardımcı olalım.", home: "Ana sayfaya dönün", write: "Bize yazın", sections: "Sitede neler var", names: ["Çözümler", "Sektörler", "Projeler", "Referanslar", "Markalar", "İletişim"], texts: [`${solutionFamilies.length} alan, ${subCount} çözüm: veri merkezi, DCIM, zayıf akım, test ve analiz.`, `${sectors.length} sektörde hangi çözümleri sunduğumuz.`, `16 ülkede ${visibleProjects.length} proje ve Ar-Ge portföyümüz.`, `${references.length} veri merkezi referansı: RTÜK, Türk Telekom, PTT ve diğerleri.`, `${brands.length} markamız ve çalıştıkları alanlar.`, `${contact.phone} · ${contact.email}`] },
  en: { title: "Page not found", description: "The requested page could not be found. Search the site or visit solutions, sectors, projects and contact pages.", heading: "We couldn’t find this page", lead: "The address may be incorrect or the page may have moved. Use the search or choose a section below; contact us if you still need help.", home: "Return to homepage", write: "Contact us", sections: "Explore the site", names: ["Solutions", "Sectors", "Projects", "References", "Brands", "Contact"], texts: [`${solutionFamilies.length} areas and ${subCount} solutions across data centres, DCIM, low-voltage systems, testing and analysis.`, `Solutions for ${sectors.length} sectors.`, `${visibleProjects.length} projects across 16 countries and our R&D portfolio.`, `${references.length} data centre and critical infrastructure references.`, `${brands.length} brands and their specialist fields.`, `${contact.phone} · ${contact.email}`] },
  it: { title: "Pagina non trovata", description: "La pagina richiesta non è stata trovata. Cercate nel sito o visitate soluzioni, settori, progetti e contatti.", heading: "Non abbiamo trovato questa pagina", lead: "L’indirizzo potrebbe essere errato o la pagina potrebbe essere stata spostata. Usate la ricerca o scegliete una sezione; contattateci se vi serve aiuto.", home: "Torna alla homepage", write: "Contattateci", sections: "Esplora il sito", names: ["Soluzioni", "Settori", "Progetti", "Referenze", "Marchi", "Contatti"], texts: [`${solutionFamilies.length} aree e ${subCount} soluzioni per data center, DCIM, bassa tensione, test e analisi.`, `Soluzioni per ${sectors.length} settori.`, `${visibleProjects.length} progetti in 16 paesi e il nostro portafoglio R&S.`, `${references.length} referenze per data center e infrastrutture critiche.`, `${brands.length} marchi e i relativi ambiti specialistici.`, `${contact.phone} · ${contact.email}`] },
}[locale]);

export async function generateMetadata(): Promise<Metadata> {
  const t = notFoundUi(await getLocale());
  return { title: `${t.title} | AKYA Group`, description: t.description };
}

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
export default async function NotFound() {
  const locale = await getLocale();
  const t = notFoundUi(locale);
  const destinations = DESTINATIONS.map((destination, index) => ({ ...destination, title: t.names[index], text: t.texts[index] }));
  return (
    <>
      <SiteHeader />
      <main className={styles.page}>
        <div className={styles.main}>
          <div className={styles.head}>
            <p className={styles.code}>404</p>
            <h1 className={styles.title}>{t.heading}</h1>
            <p className={styles.lead}>{t.lead}</p>
            <div className={styles.actions}>
              <Link href="/" className={styles.primary}>
                {t.home}
              </Link>
              <Link href="/iletisim" className={styles.secondary}>
                {t.write}
              </Link>
            </div>
          </div>

          <NotFoundFinder pages={locale === "tr" ? sitePages() : sitePagesIn(locale)} />
        </div>

        <section className={styles.more} aria-labelledby="bolumler-baslik">
          <h2 id="bolumler-baslik" className={styles.moreTitle}>
            {t.sections}
          </h2>
          <ul className={styles.cards}>
            {destinations.map((d) => (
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
