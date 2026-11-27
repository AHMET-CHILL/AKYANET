import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { HeroModel } from "@/components/family/hero-model";
import { ProcessSteps } from "@/components/family/process-steps";
import { ScopeTabs } from "@/components/family/scope-tabs";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { referenceHref, references } from "@/lib/references";
import { subGroups } from "@/lib/solution-menu";
import { familyBySlug, solutionFamilies } from "@/lib/solutions";
import styles from "./page.module.css";
import { JsonLd } from "@/components/json-ld";
import { breadcrumb, graph, service, webPage } from "@/lib/schema";
import { absolute, pageMeta } from "@/lib/site";
import { ClosingBackdrop } from "@/components/closing-backdrop";

export function generateStaticParams() {
  return solutionFamilies.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: PageProps<"/cozumler/[slug]">): Promise<Metadata> {
  const family = familyBySlug((await params).slug);
  return family
    ? pageMeta({
        title: `${family.heroTitle} | AKYA Group`,
        description: family.heroLead,
        path: `/cozumler/${family.slug}`,
        image: family.image,
      })
    : {};
}

/*
 * Çözüm ailesi sayfası: ana sayfadaki kartın açılmış hâli. Açık zemin;
 * üstte alanın 3B modeli. Sıra: hero, giriş, hizmet kapsamı, süreç, alt
 * çözümler, sahada (bu alanın kullanıldığı referanslar), kapanış.
 * Menü ve çerçeve adresten bağımsızdır, gezinmede anında açılır; adrese bağlı
 * içerik (params) Suspense içinde akar.
 */
export default function SolutionFamilyPage({ params }: PageProps<"/cozumler/[slug]">) {
  return (
    <>
      <SiteHeader />
      <main>
        {/* Ana sayfadaki kart bu çerçeveye büyüyerek geçer (lib/frame-zoom.ts) */}
        <section className={styles.hero}>
          <div className={styles.frame}>
            <Suspense fallback={null}>
              <FamilyHero params={params} />
            </Suspense>
          </div>
        </section>
        <Suspense fallback={null}>
          <FamilyIntro params={params} />
          <FamilyScope params={params} />
          <FamilyProcess params={params} />
          <FamilySubs params={params} />
          <FamilyField params={params} />
          <FamilyClosing params={params} />
          <FamilySchema params={params} />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}

async function FamilyHero({ params }: { params: PageProps<"/cozumler/[slug]">["params"] }) {
  const family = familyBySlug((await params).slug);
  if (!family) notFound();

  return (
    <>
      <div className={styles.text}>
        <p className={styles.group}>
          <Link href="/cozumler" className={styles.crumb}>
            Çözümler
          </Link>{" "}
          / {family.group}
        </p>
        <h1 className={styles.name}>{family.heroTitle}</h1>
        <p className={styles.lead}>{family.heroLead}</p>
        <div className={styles.actions}>
          <a href="#kapsam" className={styles.primary}>
            Hizmet kapsamını görün
          </a>
          <span className={styles.count}>{family.subs.length} alt çözüm</span>
        </div>
      </div>
      <div className={styles.model}>
        <HeroModel slug={family.slug} label={`${family.name} modeli`} callouts={family.scope.items.map((it) => it.title)} />
      </div>
    </>
  );
}

/** Giriş: solda başlık, sağda iki paragraf (ilki ana fikir) */
async function FamilyIntro({ params }: { params: PageProps<"/cozumler/[slug]">["params"] }) {
  const family = familyBySlug((await params).slug);
  if (!family) notFound();
  const { title, paragraphs } = family.intro;

  return (
    <section className={styles.intro} aria-labelledby="giris-baslik">
      <h2 id="giris-baslik" className={styles.introTitle}>
        {title}
      </h2>
      <div className={styles.introBody}>
        <p className={styles.introFirst}>{paragraphs[0]}</p>
        {paragraphs[1] && <p>{paragraphs[1]}</p>}
      </div>
    </section>
  );
}

/** Hizmet kapsamı: açık zeminli çerçevede sekmeler */
async function FamilyScope({ params }: { params: PageProps<"/cozumler/[slug]">["params"] }) {
  const family = familyBySlug((await params).slug);
  if (!family) notFound();
  const { title, items } = family.scope;

  return (
    <section id="kapsam" className={styles.scope} aria-labelledby="kapsam-baslik">
      <div className={styles.scopeFrame}>
        <h2 id="kapsam-baslik" className={styles.scopeTitle}>
          {title}
        </h2>
        <ScopeTabs items={items} id="kapsam" />
      </div>
    </section>
  );
}

/** Süreç: ailenin canlı sitedeki 5 adımı, çizilen bir hat üzerinde */
async function FamilyProcess({ params }: { params: PageProps<"/cozumler/[slug]">["params"] }) {
  const family = familyBySlug((await params).slug);
  if (!family) notFound();
  return (
    <section className={styles.block} aria-labelledby="surec-baslik">
      <h2 id="surec-baslik" className={styles.blockTitle}>
        {family.process.title}
      </h2>
      <ProcessSteps steps={family.process.steps} />
    </section>
  );
}

/** Alt çözümler: konularına göre gruplu; her biri kendi sayfasına gider */
async function FamilySubs({ params }: { params: PageProps<"/cozumler/[slug]">["params"] }) {
  const family = familyBySlug((await params).slug);
  if (!family) notFound();
  const groups = subGroups(family.slug);
  return (
    <section className={styles.block} aria-labelledby="alt-baslik">
      <div className={styles.blockHead}>
        <h2 id="alt-baslik" className={styles.blockTitle}>
          Alt çözümler
        </h2>
        <span className={styles.blockCount}>{family.subs.length}</span>
      </div>
      {groups.map((g) => (
        <div key={g.title ?? "tek"} className={styles.subGroup}>
          {g.title && <h3 className={styles.subGroupTitle}>{g.title}</h3>}
          <ul className={styles.subs}>
            {g.subs.map((s) => (
              <li key={s.slug} className={styles.sub}>
                <Link href={`/cozumler/${family.slug}/${s.slug}`} className={styles.subLink}>
                  <span className={styles.subTitle}>{s.title}</span>
                  {s.text && <span className={styles.subText}>{s.text}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

/** Sahada: bu alanın kullanıldığı referans projeler (yoksa bölüm görünmez) */
async function FamilyField({ params }: { params: PageProps<"/cozumler/[slug]">["params"] }) {
  const family = familyBySlug((await params).slug);
  if (!family) notFound();
  const projects = references.filter((r) => r.families.includes(family.slug));
  if (!projects.length) return null;
  return (
    <section className={styles.block} aria-labelledby="sahada-baslik">
      <h2 id="sahada-baslik" className={styles.blockTitle}>
        Sahada
      </h2>
      <ul className={styles.field}>
        {projects.map((r) => (
          <li key={r.slug} className={styles.project}>
            <div className={styles.projectImage}>
              <Image src={r.image} alt={r.title} fill sizes="(max-width: 900px) 100vw, 30vw" quality={85} />
            </div>
            <div className={styles.projectBody}>
              <div className={styles.projectTop}>
                <Image src={r.logo.src} alt={r.client} width={r.logo.w} height={r.logo.h} className={styles.projectLogo} />
                <span className={styles.status} data-status={r.status === "Tamamlandı" ? "done" : "ongoing"}>
                  {r.status}
                </span>
              </div>
              <h3 className={styles.projectTitle}>
                <Link href={referenceHref(r)}>{r.title}</Link>
              </h3>
              <p className={styles.projectText}>{r.summary}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Kapanış: canlı sitedeki çağrı cümlesi; iletişim sayfası ve telefon */
async function FamilyClosing({ params }: { params: PageProps<"/cozumler/[slug]">["params"] }) {
  const family = familyBySlug((await params).slug);
  if (!family) notFound();
  return (
    <section className={styles.closingWrap} aria-labelledby="kapanis-baslik">
      <div className={styles.closing}>
        <ClosingBackdrop />
        <div>
          <h2 id="kapanis-baslik" className={styles.closingTitle}>
            {family.closing.title}
          </h2>
          <p className={styles.closingText}>{family.closing.text}</p>
        </div>
        <div className={styles.closingActions}>
          <Link href="/iletisim" className={styles.primary}>
            Projenizi konuşalım
          </Link>
          <a href="tel:+903125112222" className={styles.phone}>
            0312 511 22 22
          </a>
        </div>
      </div>
    </section>
  );
}

/** Aile sayfasının yapılandırılmış verisi: sayfa, hizmet (alt çözümleriyle) ve yol */
async function FamilySchema({ params }: { params: PageProps<"/cozumler/[slug]">["params"] }) {
  const family = familyBySlug((await params).slug);
  if (!family) return null;
  const path = `/cozumler/${family.slug}`;
  return (
    <JsonLd
      data={graph(
        webPage(path, family.heroTitle, family.heroLead, "WebPage", { primaryImageOfPage: absolute(family.image) }),
        {
          ...service(path, family.heroTitle, family.heroLead, family.group, family.image),
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: family.heroTitle,
            itemListElement: family.subs.map((s) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: s.title, url: absolute(`${path}/${s.slug}`) },
            })),
          },
        },
        breadcrumb([
          ["Çözümler", "/cozumler"],
          [family.name, path],
        ]),
      )}
    />
  );
}
