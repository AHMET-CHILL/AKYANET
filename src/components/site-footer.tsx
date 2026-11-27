import Image from "next/image";
import Link from "next/link";
import { brands } from "@/lib/brands";
import { footer } from "@/lib/contact";
import { sectors } from "@/lib/sectors";
import { solutionFamilies } from "@/lib/solutions";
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
export function SiteFooter() {
  const cols = [
    {
      title: "Çözümler",
      items: [
        ...solutionFamilies.map((f) => ({ name: f.name, href: `/cozumler/${f.slug}` })),
        { name: "Tüm çözüm alanları", href: "/cozumler" },
      ],
    },
    {
      title: "Sektörler",
      items: [
        ...sectors.map((s) => ({ name: s.name, href: `/sektorler/${s.slug}` })),
        { name: "Tüm sektörler", href: "/sektorler" },
      ],
    },
    { title: "Kurumsal", items: footer.company.map((c) => ({ name: c.name, href: c.href })) },
  ];

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.main}>
          <div className={styles.brandBlock}>
            <Link href="/" aria-label="AKYA Group ana sayfa" className={styles.logo}>
              <AkyaLogo />
            </Link>
            <p className={styles.tagline}>{footer.tagline}</p>
            <SocialLinks mail />
          </div>

          <nav className={styles.cols} aria-label="Site haritası">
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
            <Link href="/markalar">Grup şirketlerimiz</Link>
          </h2>
          <ul className={styles.brands}>
            {brands.map((b) => (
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
                  <span className={styles.srOnly}>(yeni sekmede açılır)</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <div className={styles.bottom}>
          <p className={styles.copy}>{footer.copyright}</p>
          <a href="#" className={styles.toTop}>
            Başa dön
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10 16V4M5.5 8.5 10 4l4.5 4.5" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
