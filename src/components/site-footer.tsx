import Image from "next/image";
import { Link } from "@/i18n/client";
import { brandsIn, familiesIn, sectorsIn } from "@/i18n/data";
import { dict } from "@/i18n/dict";
import { getLocale } from "@/i18n/server";
import { AkyaLogo } from "./akya-logo";
import { SocialLinks } from "./social-links";
import styles from "./site-footer.module.css";

/**
 * Footer, okunuş sırasıyla:
 *  1. Kurum ve site haritası: solda logo ve slogan, sağda menüyle aynı sütunlar
 *     (Çözümler, Sektörler, Kurumsal).
 *  2. Grup şirketleri: beş marka, hero'daki görselleriyle küçük ve eşit
 *     kutular hâlinde (site başladığı markalarla biter).
 *  3. Telif ve başa dön.
 * Logonun altında sosyal hesaplar ve e-posta simgeleri.
 * İletişim bilgileri hemen üstteki "Projeniz mi var?" bölümünde olduğu için
 * burada tekrarlanmaz.
 */
export async function SiteFooter() {
  const locale = await getLocale();
  const { nav, footer: t } = dict[locale];
  const cols = [
    {
      title: nav.solutions,
      items: [
        ...familiesIn(locale).map((f) => ({ name: f.name, href: `/cozumler/${f.slug}` })),
        { name: nav.allSolutionsShort, href: "/cozumler" },
      ],
    },
    {
      title: nav.sectors,
      items: [
        ...sectorsIn(locale).map((s) => ({ name: s.name, href: `/sektorler/${s.slug}` })),
        { name: nav.allSectors, href: "/sektorler" },
      ],
    },
    {
      title: t.corporate,
      items: [
        { name: nav.about, href: "/hakkimizda" },
        { name: nav.projects, href: "/projeler" },
        { name: nav.references, href: "/referanslar" },
        { name: t.insights, href: "/teknik-icgoruler" },
        { name: t.careers, href: "/iletisim/genel-basvuru" },
        { name: t.businessDevelopment, href: "/iletisim/is-gelistirme-ekibi" },
        { name: nav.contact, href: "/iletisim" },
        { name: t.emailDisclaimer, href: "/hakkimizda/e-posta-disclaimer" },
      ],
    },
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.main}>
          <div className={styles.brandBlock}>
            <Link href="/" aria-label={nav.home} className={styles.logo}>
              <AkyaLogo />
            </Link>
            <p className={styles.tagline}>{t.tagline}</p>
            <SocialLinks mail />
          </div>

          <nav className={styles.cols} aria-label={t.sitemap}>
            {cols.map((c) => (
              <div key={c.title}>
                <h2 className={styles.colTitle}>{c.title}</h2>
                <ul className={styles.list}>
                  {c.items.map((it) => (
                    <li key={it.href}>
                      <Link href={it.href} className={styles.link}>
                        {it.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <section className={styles.group} aria-labelledby="grup-baslik">
          <h2 id="grup-baslik" className={styles.colTitle}>
            <Link href="/markalar">{t.group}</Link>
          </h2>
          <ul className={styles.brands}>
            {brandsIn(locale).map((b) => (
              <li key={b.slug}>
                <a href={b.site} target="_blank" rel="noopener noreferrer" className={styles.brand}>
                  <span className={styles.thumb}>
                    <Image src={b.hero} alt="" fill sizes="56px" quality={75} />
                  </span>
                  <span className={styles.brandText}>
                    <span className={styles.brandName}>{b.name}</span>
                    <span className={styles.brandField}>{b.field}</span>
                  </span>
                  <svg className={styles.external} viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M8 4H4.5v11.5H16V12M11 4h5v5M16 4l-7 7" />
                  </svg>
                  <span className={styles.srOnly}>{t.newTab}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <div className={styles.bottom}>
          <p className={styles.copy}>© 2026 AKYA DİJİTAL DÖNÜŞÜM A.Ş. {t.rights}</p>
          <a href="#" className={styles.toTop}>
            {t.toTop}
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10 16V4M5.5 8.5 10 4l4.5 4.5" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
