import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Image from "next/image";
import { Link } from "@/i18n/client";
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
import { getLocale } from "@/i18n/server";
import { familiesIn, groupName, referencesIn, subTitle } from "@/i18n/data";
import { referenceText } from "@/i18n/home";
import { overlay } from "@/i18n/overlay";
import type { Locale } from "@/i18n/config";

export function generateStaticParams() {
  return solutionFamilies.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/cozumler/[slug]">): Promise<Metadata> {
  const { family, locale } = await loadFamily(params);
  return family
    ? pageMeta({
        title: `${family.heroTitle} | AKYA Group`,
        description: family.heroLead,
        path: `/cozumler/${family.slug}`,
        image: family.image,
        locale,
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
export default function SolutionFamilyPage({ params }: PageProps<"/[lang]/cozumler/[slug]">) {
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

async function FamilyHero({ params }: { params: PageProps<"/[lang]/cozumler/[slug]">["params"] }) {
  const { family, ui } = await loadFamily(params);
  if (!family) notFound();

  return (
    <>
      <div className={styles.text}>
        <p className={styles.group}>
          <Link href="/cozumler" className={styles.crumb}>
            {ui.solutions}
          </Link>{" "}
          / {family.group}
        </p>
        <h1 className={styles.name}>{family.heroTitle}</h1>
        <p className={styles.lead}>{family.heroLead}</p>
        <div className={styles.actions}>
          <a href="#kapsam" className={styles.primary}>
            {ui.viewScope}
          </a>
          <span className={styles.count}>{ui.solutionCount(family.subs.length)}</span>
        </div>
      </div>
      <div className={styles.model}>
        <HeroModel slug={family.slug} label={ui.model(family.name)} callouts={family.scope.items.map((it) => it.title)} />
      </div>
    </>
  );
}

/** Giriş: solda başlık, sağda iki paragraf (ilki ana fikir) */
async function FamilyIntro({ params }: { params: PageProps<"/[lang]/cozumler/[slug]">["params"] }) {
  const { family } = await loadFamily(params);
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
async function FamilyScope({ params }: { params: PageProps<"/[lang]/cozumler/[slug]">["params"] }) {
  const { family } = await loadFamily(params);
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
async function FamilyProcess({ params }: { params: PageProps<"/[lang]/cozumler/[slug]">["params"] }) {
  const { family } = await loadFamily(params);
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
async function FamilySubs({ params }: { params: PageProps<"/[lang]/cozumler/[slug]">["params"] }) {
  const { family, ui, locale } = await loadFamily(params);
  if (!family) notFound();
  const groups = subGroups(family.slug).map((group) => ({
    ...group,
    title: group.title ? groupName(group.title, locale) : null,
    subs: group.subs.map((sub) => ({ ...sub, ...family.subs.find((s) => s.slug === sub.slug) })),
  }));
  return (
    <section className={styles.block} aria-labelledby="alt-baslik">
      <div className={styles.blockHead}>
        <h2 id="alt-baslik" className={styles.blockTitle}>
          {ui.subSolutions}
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
async function FamilyField({ params }: { params: PageProps<"/[lang]/cozumler/[slug]">["params"] }) {
  const { family, locale, ui, raw } = await loadFamily(params);
  if (!family) notFound();
  const projects = references.filter((r) => r.families.includes(raw.slug));
  const titles = new Map(referencesIn(locale).map((reference) => [reference.slug, reference.title]));
  if (!projects.length) return null;
  return (
    <section className={styles.block} aria-labelledby="sahada-baslik">
      <h2 id="sahada-baslik" className={styles.blockTitle}>
        {ui.inField}
      </h2>
      <ul className={styles.field}>
        {projects.map((r) => {
          const translated = referenceText(r, locale);
          const title = titles.get(r.slug) ?? r.title;
          return (
            <li key={r.slug} className={styles.project}>
              <div className={styles.projectImage}>
                <Image src={r.image} alt={title} fill sizes="(max-width: 900px) 100vw, 30vw" quality={85} />
              </div>
              <div className={styles.projectBody}>
                <div className={styles.projectTop}>
                  <Image src={r.logo.src} alt={r.client} width={r.logo.w} height={r.logo.h} className={styles.projectLogo} />
                  <span className={styles.status} data-status={r.status === "Tamamlandı" ? "done" : "ongoing"}>
                    {translated.status}
                  </span>
                </div>
                <h3 className={styles.projectTitle}>
                  <Link href={referenceHref(r)}>{title}</Link>
                </h3>
                <p className={styles.projectText}>{translated.summary}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Kapanış: canlı sitedeki çağrı cümlesi; iletişim sayfası ve telefon */
async function FamilyClosing({ params }: { params: PageProps<"/[lang]/cozumler/[slug]">["params"] }) {
  const { family, ui } = await loadFamily(params);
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
            {ui.cta}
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
async function FamilySchema({ params }: { params: PageProps<"/[lang]/cozumler/[slug]">["params"] }) {
  const { family, ui } = await loadFamily(params);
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
          [ui.solutions, "/cozumler"],
          [family.name, path],
        ]),
      )}
    />
  );
}

async function loadFamily(params: PageProps<"/[lang]/cozumler/[slug]">["params"]) {
  const locale = await getLocale();
  const raw = familyBySlug((await params).slug);
  if (!raw) notFound();
  const ui = familyUi(locale);
  if (locale === "tr") return { family: raw, raw, locale, ui };
  const localized = familiesIn(locale).find((family) => family.slug === raw.slug)!;
  const translated = overlay(locale, "families", solutionFamilies).find((family) => family.slug === raw.slug)!;
  const family = {
    ...translated,
    name: localized.name,
    group: groupName(raw.group, locale) as typeof raw.group,
    summary: localized.summary,
    heroTitle: localized.heroTitle,
    heroLead: localized.heroLead,
    subs: translated.subs.map((sub) => ({ ...sub, title: subTitle(sub.slug, sub.title, locale) })),
  };
  return { family, raw, locale, ui };
}

function familyUi(locale: Locale) {
  if (locale === "en")
    return {
      solutions: "Solutions",
      viewScope: "View service scope",
      solutionCount: (n: number) => `${n} solutions`,
      model: (name: string) => `${name} model`,
      subSolutions: "Solutions",
      inField: "In the field",
      cta: "Discuss your project",
    };
  if (locale === "it")
    return {
      solutions: "Soluzioni",
      viewScope: "Scoprite l'ambito del servizio",
      solutionCount: (n: number) => `${n} soluzioni`,
      model: (name: string) => `Modello ${name}`,
      subSolutions: "Soluzioni",
      inField: "Sul campo",
      cta: "Parliamo del vostro progetto",
    };
  return {
    solutions: "Çözümler",
    viewScope: "Hizmet kapsamını görün",
    solutionCount: (n: number) => `${n} alt çözüm`,
    model: (name: string) => `${name} modeli`,
    subSolutions: "Alt çözümler",
    inField: "Sahada",
    cta: "Projenizi konuşalım",
  };
}
