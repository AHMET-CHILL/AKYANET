import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/i18n/client";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { BrandCards } from "@/components/brand-cards";
import { brandDetails } from "@/lib/brand-details";
import { brands } from "@/lib/brands";
import fam from "../../cozumler/[slug]/page.module.css";
import styles from "./page.module.css";
import { JsonLd } from "@/components/json-ld";
import { breadcrumb, graph, webPage } from "@/lib/schema";
import { absolute, pageMeta } from "@/lib/site";
import { getLocale } from "@/i18n/server";
import { brandsIn } from "@/i18n/data";
import { brandDetailIn } from "@/i18n/brand-details";

export function generateStaticParams() {
  return brands.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/markalar/[slug]">): Promise<Metadata> {
  const locale = await getLocale();
  const { slug } = await params;
  const brand = brandsIn(locale).find((item) => item.slug === slug);
  return brand
    ? pageMeta({
        title: `${brand.name} | AKYA Group`,
        description: brand.summary,
        path: `/markalar/${brand.slug}`,
        image: brand.hero,
        locale,
      })
    : {};
}

/*
 * Marka sayfası: ana sayfadaki (veya /markalar'daki) kart bu çerçeveye büyür.
 * Çerçeveden sonra: künye (logo, alan, site, grup), markanın kendi cümlesi
 * (sitesinden alıntı), faaliyet alanları, görseller, diğer markalar ve
 * markaya göre kapanış (fotoğrafı arka planda, önce kendi sitesi).
 * Markanın logodan alınan rengi (--accent) yalnız süs çizgilerinde.
 * Menü, beyaz boşluk ve lacivert çerçeve adresten bağımsızdır; gezinmede anında açılır.
 * Adrese bağlı içerik (params) Suspense içinde çerçeveye akar.
 */
export default function BrandPage({ params }: PageProps<"/[lang]/markalar/[slug]">) {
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
          <BrandSchema params={params} />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}

async function BrandHero({ params }: { params: PageProps<"/[lang]/markalar/[slug]">["params"] }) {
  const locale = await getLocale();
  const { slug } = await params;
  const brand = brandsIn(locale).find((item) => item.slug === slug);
  if (!brand) notFound();
  const ui = brandUi(locale);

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
            {ui.visitSite}
          </a>
          <Link href="/markalar" className={styles.secondary}>
            {ui.allBrands}
          </Link>
        </div>
      </div>
    </>
  );
}

/** Çerçeveden sonraki bölümler */
async function BrandStory({ params }: { params: PageProps<"/[lang]/markalar/[slug]">["params"] }) {
  const locale = await getLocale();
  const { slug } = await params;
  const brand = brandsIn(locale).find((item) => item.slug === slug);
  if (!brand) notFound();
  const detail = brandDetailIn(brand.slug, locale, brandDetails[brand.slug]);
  const ui = brandUi(locale);
  const host = new URL(brand.site).host.replace(/^www\./, "");
  const others = brandsIn(locale).filter((b) => b.slug !== brand.slug);

  return (
    <div style={{ "--accent": brand.accent } as React.CSSProperties}>
      {/* Künye: markanın logosu ve kısa bilgileri */}
      <section className={styles.identity} aria-label={ui.identity(brand.name)}>
        <div className={styles.logoTile}>
          <Image
            src={brand.logo.src}
            alt={`${brand.name} logo`}
            width={brand.logo.width}
            height={brand.logo.height}
            sizes="260px"
          />
        </div>
        <dl className={styles.facts}>
          <div>
            <dt>{ui.field}</dt>
            <dd>{brand.field}</dd>
          </div>
          <div>
            <dt>{ui.website}</dt>
            <dd>
              <a href={brand.site} target="_blank" rel="noopener noreferrer">
                {host}
              </a>
            </dd>
          </div>
          <div>
            <dt>{ui.group}</dt>
            <dd>
              <Link href="/markalar">AKYA Group</Link>
            </dd>
          </div>
        </dl>
      </section>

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
        <section className={styles.gallery} aria-label={ui.gallery(brand.name)}>
          <ul>
            {detail.gallery.map((g) => (
              <li key={g.src}>
                <Image src={g.src} alt={g.alt} fill sizes="(max-width: 900px) 80vw, 34vw" />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className={fam.block} aria-labelledby="diger-baslik">
        <h2 id="diger-baslik" className={fam.blockTitle}>
          {ui.otherBrands}
        </h2>
        <BrandCards brands={others} size="small" />
      </section>

      {/* Kapanış markaya göre: arka planda markanın fotoğrafı, önce kendi sitesi */}
      <section className={fam.closingWrap} aria-labelledby="kapanis-baslik">
        <div className={`${fam.closing} ${styles.closing}`}>
          <div data-backdrop>
            <Image src={brand.hero} alt="" fill sizes="100vw" className={styles.closingImg} />
          </div>
          <div>
            <h2 id="kapanis-baslik" className={fam.closingTitle}>
              {ui.moreAbout(brand.name)}
            </h2>
            <p className={fam.closingText}>
              {ui.closingText}
            </p>
          </div>
          <div className={fam.closingActions}>
            <a href={brand.site} target="_blank" rel="noopener noreferrer" className={fam.primary}>
              {ui.goTo(host)}
            </a>
            <Link href="/iletisim" className={fam.phone} data-plain="">
              {ui.talkToAkya}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

/**
 * Marka sayfasının yapılandırılmış verisi. Marka ayrı bir kuruluş olarak,
 * kendi sitesiyle verilir; AKYA Group ile hukuki ilişkisi (bağlı şirket mi,
 * marka mı) teyit edilmediği için ilişki alanı yok.
 */
async function BrandSchema({ params }: { params: PageProps<"/[lang]/markalar/[slug]">["params"] }) {
  const locale = await getLocale();
  const { slug } = await params;
  const brand = brandsIn(locale).find((item) => item.slug === slug);
  if (!brand) return null;
  const ui = brandUi(locale);
  const path = `/markalar/${brand.slug}`;
  return (
    <JsonLd
      data={graph(
        webPage(path, brand.name, brand.summary, "WebPage", { about: { "@id": `${absolute(path)}#brand` } }),
        {
          "@type": "Organization",
          "@id": `${absolute(path)}#brand`,
          name: brand.name,
          description: brand.summary,
          url: brand.site,
          image: absolute(brand.hero),
          knowsAbout: brand.field,
        },
        breadcrumb([
          [ui.allBrands, "/markalar"],
          [brand.name, path],
        ]),
      )}
    />
  );
}

function brandUi(locale: "tr" | "en" | "it") {
  if (locale === "en") return { visitSite: "Visit website", allBrands: "All brands", identity: (name: string) => `${name} profile`, field: "Field", website: "Website", group: "Group", gallery: (name: string) => `${name} gallery`, otherBrands: "Our other brands", moreAbout: (name: string) => `More about ${name}`, closingText: "Products, projects and contact details are available on the brand's own website. You can also speak with AKYA about your project.", goTo: (host: string) => `Visit ${host}`, talkToAkya: "Talk to AKYA" };
  if (locale === "it") return { visitSite: "Visita il sito", allBrands: "Tutti i marchi", identity: (name: string) => `Profilo di ${name}`, field: "Settore", website: "Sito web", group: "Gruppo", gallery: (name: string) => `Galleria di ${name}`, otherBrands: "Gli altri marchi", moreAbout: (name: string) => `Scoprite di più su ${name}`, closingText: "Prodotti, progetti e contatti sono disponibili sul sito del marchio. Potete anche parlare con AKYA del vostro progetto.", goTo: (host: string) => `Visita ${host}`, talkToAkya: "Parla con AKYA" };
  return { visitSite: "Sitesini ziyaret edin", allBrands: "Tüm markalar", identity: (name: string) => `${name} künyesi`, field: "Alan", website: "Web sitesi", group: "Grup", gallery: (name: string) => `${name} görselleri`, otherBrands: "Diğer markalarımız", moreAbout: (name: string) => `${name} hakkında daha fazlası`, closingText: "Ürünler, projeler ve iletişim bilgileri markanın kendi sitesinde. Projeniz için AKYA ile de görüşebilirsiniz.", goTo: (host: string) => `${host} adresine gidin`, talkToAkya: "AKYA ile görüşün" };
}
