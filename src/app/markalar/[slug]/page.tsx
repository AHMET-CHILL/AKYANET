import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { BrandCards } from "@/components/brand-cards";
import { brandDetails } from "@/lib/brand-details";
import { brandBySlug, brands } from "@/lib/brands";
import fam from "../../cozumler/[slug]/page.module.css";
import styles from "./page.module.css";

export function generateStaticParams() {
  return brands.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: PageProps<"/markalar/[slug]">): Promise<Metadata> {
  const brand = brandBySlug((await params).slug);
  return brand ? { title: `${brand.name} | AKYA Group`, description: brand.summary } : {};
}

/*
 * Marka sayfası: ana sayfadaki (veya /markalar'daki) kart bu çerçeveye büyür.
 * Çerçeveden sonra: markanın kendi cümlesi (sitesinden alıntı), faaliyet
 * alanları, görseller, sitesine bağlantı, diğer markalar, kapanış.
 * Menü, beyaz boşluk ve lacivert çerçeve adresten bağımsızdır; gezinmede anında açılır.
 * Adrese bağlı içerik (params) Suspense içinde çerçeveye akar.
 */
export default function BrandPage({ params }: PageProps<"/markalar/[slug]">) {
  return (
    <>
      <SiteHeader />
      <main>
        {/* Ana sayfadaki kart bu çerçeveye büyüyerek buraya geçer; ölçü, köşe ve gölge birebir aynı. */}
        <section className={styles.hero}>
          <div className={styles.frame}>
            <Suspense fallback={null}>
              <BrandHero params={params} />
            </Suspense>
          </div>
        </section>
        <Suspense fallback={null}>
          <BrandStory params={params} />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}

async function BrandHero({ params }: { params: PageProps<"/markalar/[slug]">["params"] }) {
  const brand = brandBySlug((await params).slug);
  if (!brand) notFound();

  return (
    <>
      <Image src={brand.hero} alt="" fill priority quality={90} sizes="100vw" className={styles.img} />
      <span className={styles.shade} />
      <div className={styles.content}>
        <p className={styles.field}>{brand.field}</p>
        <h1 className={styles.name}>{brand.name}</h1>
        <p className={styles.summary}>{brand.summary}</p>
        <div className={styles.actions}>
          <a href={brand.site} target="_blank" rel="noopener noreferrer" className={styles.primary}>
            Sitesini ziyaret edin
          </a>
          <Link href="/markalar" className={styles.secondary}>
            Tüm markalar
          </Link>
        </div>
      </div>
    </>
  );
}

/** Çerçeveden sonraki bölümler */
async function BrandStory({ params }: { params: PageProps<"/markalar/[slug]">["params"] }) {
  const brand = brandBySlug((await params).slug);
  if (!brand) notFound();
  const detail = brandDetails[brand.slug];
  const host = new URL(brand.site).host.replace(/^www\./, "");
  const others = brands.filter((b) => b.slug !== brand.slug);

  return (
    <>
      {detail?.quote && (
        <section className={fam.intro} aria-labelledby="marka-baslik">
          <h2 id="marka-baslik" className={fam.introTitle}>
            {detail.quote.title}
          </h2>
          <div className={fam.introBody}>
            <p className={fam.introFirst}>{detail.quote.text}</p>
            <p className={styles.source}>
              {brand.name},{" "}
              <a href={brand.site} target="_blank" rel="noopener noreferrer">
                {host}
              </a>
            </p>
          </div>
        </section>
      )}

      {detail && detail.activities.length > 0 && (
        <section className={`${fam.block} ${detail.quote ? styles.afterIntro : ""}`} aria-labelledby="faaliyet-baslik">
          <h2 id="faaliyet-baslik" className={fam.blockTitle}>
            {detail.activitiesTitle}
          </h2>
          <ul className={styles.activities} data-plain={detail.activities.every((a) => !a.text) || undefined}>
            {detail.activities.map((a) => (
              <li key={a.title}>
                <h3>{a.title}</h3>
                {a.text && <p>{a.text}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {detail && detail.gallery.length > 1 && (
        <section className={styles.gallery} aria-label={`${brand.name} görselleri`}>
          <ul>
            {detail.gallery.map((g) => (
              <li key={g.src}>
                <Image src={g.src} alt={g.alt} fill sizes="(max-width: 900px) 80vw, 34vw" />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className={fam.block} aria-labelledby="site-baslik">
        <div className={styles.site}>
          <div>
            <h2 id="site-baslik" className={styles.siteTitle}>
              {brand.name} hakkında daha fazlası
            </h2>
            <p className={styles.siteText}>Ürünler, projeler ve iletişim bilgileri markanın kendi sitesinde.</p>
          </div>
          <a href={brand.site} target="_blank" rel="noopener noreferrer" className={fam.primary}>
            {host} adresine gidin
          </a>
        </div>
      </section>

      <section className={fam.block} aria-labelledby="diger-baslik">
        <h2 id="diger-baslik" className={fam.blockTitle}>
          Diğer markalarımız
        </h2>
        <BrandCards brands={others} size="small" />
      </section>

      <section className={fam.closingWrap} aria-labelledby="kapanis-baslik">
        <div className={fam.closing}>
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
    </>
  );
}
