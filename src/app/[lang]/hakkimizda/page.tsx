import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/i18n/client";
import { BrandCards } from "@/components/brand-cards";
import { ProcessSteps } from "@/components/family/process-steps";
import { OrgChart } from "@/components/org-chart";
import { PageClosing } from "@/components/page-closing";
import { SectionNav } from "@/components/section-nav";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ZoomLink } from "@/components/zoom-link";
import { referenceHref } from "@/lib/references";
import brand from "../markalar/[slug]/page.module.css";
import refPage from "../referanslar/[durum]/[slug]/page.module.css";
import styles from "./page.module.css";
import { JsonLd } from "@/components/json-ld";
import { pageMeta } from "@/lib/site";
import { breadcrumb, graph, ORG_ID, webPage } from "@/lib/schema";
import { getLocale } from "@/i18n/server";
import { brandsIn, familiesIn, referencesIn } from "@/i18n/data";
import { aboutIn } from "@/i18n/about";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const c = aboutIn(locale);
  return pageMeta({ title: `${c.ui.page} | AKYA Group`, description: c.about.lead, path: "/hakkimizda", locale });
}

const SECTION_IDS = ["yaklasim", "surec", "organizasyon", "kalite", "sahada", "verimet", "grup"];

/**
 * Hakkımızda: www.akya.net/hakkimizda metinleri (canlıdaki sırayla) ve
 * güven kanıtları. Sıra: açılış (canlıdaki veri merkezi fotoğrafı), sayfa içi
 * menü, yaklaşım ve dört yetkinlik, süreç, organizasyon şeması, kalite, sahada
 * (referans projeler), Verimet, grup şirketleri, yasal uyarı bağlantısı, kapanış.
 * "Sahada" ve "Grup şirketleri" canlıda yok; proje ve marka verisinden gelir.
 */
export default async function AboutPage() {
  const locale = await getLocale();
  const { about, aboutApproach, emailDisclaimer, organization, orgChart, pillars, quality, verimet, ui } = aboutIn(locale);
  const families = familiesIn(locale);
  const references = referencesIn(locale);
  const sections = SECTION_IDS.map((id, i) => ({ id, label: ui.sections[i] }));
  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd
          data={graph(
            webPage("/hakkimizda", ui.page, about.lead, "AboutPage", { about: { "@id": ORG_ID } }),
            breadcrumb([[ui.page, "/hakkimizda"]]),
          )}
        />
        <section className={brand.hero}>
          <div className={brand.frame}>
            <Image src="/brand/akya-veri-merkezi.jpg" alt="" fill priority quality={90} sizes="100vw" className={brand.img} />
            <span className={brand.shade} />
            <div className={brand.content}>
              <p className={brand.field}>{ui.page}</p>
              <h1 className={`${brand.name} ${styles.h1}`}>{about.title}</h1>
              <p className={brand.summary}>{about.lead}</p>
            </div>
          </div>
        </section>

        <SectionNav items={sections} label={ui.sectionsLabel} />

        {/* Yaklaşım ve dört yetkinlik */}
        <section id="yaklasim" className={styles.section} aria-labelledby="yaklasim-baslik">
          <div className={styles.split}>
            <h2 id="yaklasim-baslik" className={styles.h2}>
              {about.approachTitle}
            </h2>
            <div className={styles.body}>
              {about.paragraphs.map((p, i) => (
                <p key={i} className={i === 0 ? styles.first : undefined}>
                  {p}
                </p>
              ))}
            </div>
          </div>
          <ul className={styles.pillars}>
            {pillars.map((p) => (
              <li key={p.name}>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <p className={styles.pillarLinks}>
                  {p.solutions.map((slug, i) => {
                    const f = families.find((x) => x.slug === slug);
                    return f ? (
                      <span key={slug}>
                        {i > 0 && ", "}
                        <Link href={`/cozumler/${slug}`}>{f.name}</Link>
                      </span>
                    ) : null;
                  })}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <figure className={styles.photo}>
          <Image src="/projeler/rtuk-koridor.jpeg" alt={ui.photoCorridor} fill sizes="100vw" quality={85} />
        </figure>

        <section id="surec" className={styles.section} aria-labelledby="surec-baslik">
          <div className={styles.split}>
            <h2 id="surec-baslik" className={styles.h2}>
              {aboutApproach.title}
            </h2>
            <div className={styles.body}>
              <p className={styles.first}>{aboutApproach.text}</p>
            </div>
          </div>
          <div className={styles.steps}>
            <ProcessSteps steps={aboutApproach.steps} />
          </div>
        </section>

        <section id="organizasyon" className={styles.section} aria-labelledby="organizasyon-baslik">
          <div className={styles.split}>
            <h2 id="organizasyon-baslik" className={styles.h2}>
              {organization.title}
            </h2>
            <div className={styles.body}>
              <p className={styles.first}>{organization.text}</p>
              <p>{organization.note}</p>
            </div>
          </div>
          <div className={styles.chart}>
            <OrgChart chart={orgChart} teamLabel={ui.chartTeam} applyLabel={ui.chartApply} />
          </div>
        </section>

        <section id="kalite" className={styles.section} aria-labelledby="kalite-baslik">
          <div className={styles.split}>
            <h2 id="kalite-baslik" className={styles.h2}>
              {quality.title}
            </h2>
            <div className={styles.body}>
              {quality.paragraphs.map((p, i) => (
                <p key={i} className={i === 0 ? styles.first : undefined}>
                  {p}
                </p>
              ))}
              <ul className={styles.checks}>
                {quality.checks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <figure className={styles.photo}>
          <Image src="/projeler/termal-test.jpg" alt={ui.photoThermal} fill sizes="100vw" quality={85} />
        </figure>

        <section id="sahada" className={styles.section} aria-labelledby="sahada-baslik">
          <div className={styles.split}>
            <h2 id="sahada-baslik" className={styles.h2}>
              {ui.field}
            </h2>
            <div className={styles.body}>
              <p className={styles.first}>{ui.fieldText}</p>
              <ul className={styles.logos} aria-label={ui.institutions}>
                {references.map((r) => (
                  <li key={r.slug}>
                    <Image src={r.logo.src} alt={r.client} width={r.logo.w} height={r.logo.h} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <ul className={`${refPage.others} ${styles.listGap}`}>
            {references.map((r) => (
              <li key={r.slug}>
                <ZoomLink href={referenceHref(r)} src={r.image} className={refPage.other}>
                  <span className={refPage.otherPhoto} data-photo>
                    <Image src={r.image} alt="" fill sizes="(max-width: 900px) 100vw, 25vw" />
                  </span>
                  <span className={refPage.otherStatus} data-status={r.status === "Tamamlandı" ? "done" : "ongoing"}>
                    {r.status === "Tamamlandı" ? ui.done : ui.ongoing}
                  </span>
                  <span className={refPage.otherTitle}>{r.title}</span>
                </ZoomLink>
              </li>
            ))}
          </ul>
          <Link href="/referanslar" className={styles.textLink}>
            {ui.allReferences}
          </Link>
          <Link href="/projeler" className={`${styles.textLink} ${styles.textLinkNext}`}>
            {ui.allProjects}
          </Link>
        </section>

        <section id="verimet" className={styles.section} aria-labelledby="verimet-baslik">
          <div className={refPage.extra}>
            <Image src="/brand/verimet-logo.png" alt="Verimet" width={425} height={170} className={refPage.extraLogo} />
            <div>
              <p className={refPage.extraLabel}>{ui.verimetLabel}</p>
              <h2 id="verimet-baslik" className={refPage.extraTitle}>
                {verimet.title}
              </h2>
              {verimet.paragraphs.map((p, i) => (
                <p key={i} className={refPage.extraText}>
                  {p}
                </p>
              ))}
              <Link href="/cozumler/veri-merkezi/verimet" className={refPage.extraLink}>
                {ui.verimetLink}
              </Link>
            </div>
          </div>
        </section>

        <section id="grup" className={styles.section} aria-labelledby="grup-baslik">
          <div className={styles.split}>
            <h2 id="grup-baslik" className={styles.h2}>
              {ui.group}
            </h2>
            <div className={styles.body}>
              <p className={styles.first}>{ui.groupText}</p>
            </div>
          </div>
          <div className={styles.listGap}>
            <BrandCards brands={brandsIn(locale)} size="small" />
          </div>
          <Link href="/markalar" className={styles.textLink}>
            {ui.allBrands}
          </Link>
        </section>

        <section className={styles.section} aria-labelledby="yasal-baslik">
          <div className={styles.legal}>
            <div>
              <h2 id="yasal-baslik" className={styles.legalTitle}>
                {emailDisclaimer.title}
              </h2>
              <p>{emailDisclaimer.teaser}</p>
            </div>
            <Link href="/hakkimizda/e-posta-disclaimer" className={styles.textLink}>
              {ui.readText}
            </Link>
          </div>
        </section>

        <PageClosing title={ui.closeTitle} text={ui.closeText} action={ui.closeAction} />
      </main>
      <SiteFooter />
    </>
  );
}
