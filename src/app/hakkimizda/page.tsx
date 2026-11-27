import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BrandCards } from "@/components/brand-cards";
import { ProcessSteps } from "@/components/family/process-steps";
import { OrgChart } from "@/components/org-chart";
import { PageClosing } from "@/components/page-closing";
import { SectionNav } from "@/components/section-nav";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ZoomLink } from "@/components/zoom-link";
import { about, aboutApproach, emailDisclaimer, organization, pillars, quality, verimet } from "@/lib/about";
import { brands } from "@/lib/brands";
import { referenceHref, references } from "@/lib/references";
import { familyBySlug } from "@/lib/solutions";
import brand from "../markalar/[slug]/page.module.css";
import refPage from "../referanslar/[durum]/[slug]/page.module.css";
import styles from "./page.module.css";
import { JsonLd } from "@/components/json-ld";
import { pageMeta } from "@/lib/site";
import { breadcrumb, graph, ORG_ID, webPage } from "@/lib/schema";

export const metadata: Metadata = pageMeta({ title: "Hakkımızda | AKYA Group", description: about.lead, path: "/hakkimizda" });

const SECTIONS = [
  { id: "yaklasim", label: "Yaklaşımımız" },
  { id: "surec", label: "Nasıl çalışırız" },
  { id: "organizasyon", label: "Organizasyon" },
  { id: "kalite", label: "Kalite" },
  { id: "sahada", label: "Sahada" },
  { id: "verimet", label: "Verimet" },
  { id: "grup", label: "Grup şirketleri" },
];

/**
 * Hakkımızda: www.akya.net/hakkimizda metinleri (canlıdaki sırayla) ve
 * güven kanıtları. Sıra: açılış (canlıdaki veri merkezi fotoğrafı), sayfa içi
 * menü, yaklaşım ve dört yetkinlik, süreç, organizasyon şeması, kalite, sahada
 * (referans projeler), Verimet, grup şirketleri, yasal uyarı bağlantısı, kapanış.
 * "Sahada" ve "Grup şirketleri" canlıda yok; proje ve marka verisinden gelir.
 */
export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd
          data={graph(
            webPage("/hakkimizda", "Hakkımızda", about.lead, "AboutPage", { about: { "@id": ORG_ID } }),
            breadcrumb([["Hakkımızda", "/hakkimizda"]]),
          )}
        />
        <section className={brand.hero}>
          <div className={brand.frame}>
            <Image src="/brand/akya-veri-merkezi.jpg" alt="" fill priority quality={90} sizes="100vw" className={brand.img} />
            <span className={brand.shade} />
            <div className={brand.content}>
              <p className={brand.field}>Hakkımızda</p>
              <h1 className={`${brand.name} ${styles.h1}`}>{about.title}</h1>
              <p className={brand.summary}>{about.lead}</p>
            </div>
          </div>
        </section>

        <SectionNav items={SECTIONS} label="Sayfa bölümleri" />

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
                    const f = familyBySlug(slug);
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
          <Image src="/projeler/rtuk-koridor.jpeg" alt="RTÜK veri merkezi koridoru" fill sizes="100vw" quality={85} />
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
            <OrgChart />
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
          <Image src="/projeler/termal-test.jpg" alt="Saha ölçümü ve termal test" fill sizes="100vw" quality={85} />
        </figure>

        <section id="sahada" className={styles.section} aria-labelledby="sahada-baslik">
          <div className={styles.split}>
            <h2 id="sahada-baslik" className={styles.h2}>
              Sahada
            </h2>
            <div className={styles.body}>
              <p className={styles.first}>Kamu ve kurumsal veri merkezlerinde tamamladığımız ve sürdürdüğümüz projeler.</p>
              <ul className={styles.logos} aria-label="Çalıştığımız kurumlar">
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
                    {r.status}
                  </span>
                  <span className={refPage.otherTitle}>{r.title}</span>
                </ZoomLink>
              </li>
            ))}
          </ul>
          <Link href="/referanslar" className={styles.textLink}>
            Tüm referansları görün
          </Link>
          <Link href="/projeler" className={`${styles.textLink} ${styles.textLinkNext}`}>
            Dört kıtada 20 proje: tüm projelerimiz
          </Link>
        </section>

        <section id="verimet" className={styles.section} aria-labelledby="verimet-baslik">
          <div className={refPage.extra}>
            <Image src="/brand/verimet-logo.png" alt="Verimet" width={425} height={170} className={refPage.extraLogo} />
            <div>
              <p className={refPage.extraLabel}>Verimet markası</p>
              <h2 id="verimet-baslik" className={refPage.extraTitle}>
                {verimet.title}
              </h2>
              {verimet.paragraphs.map((p, i) => (
                <p key={i} className={refPage.extraText}>
                  {p}
                </p>
              ))}
              <Link href="/cozumler/veri-merkezi/verimet" className={refPage.extraLink}>
                Verimet akıllı PDU çözümlerini inceleyin
              </Link>
            </div>
          </div>
        </section>

        <section id="grup" className={styles.section} aria-labelledby="grup-baslik">
          <div className={styles.split}>
            <h2 id="grup-baslik" className={styles.h2}>
              Grup şirketlerimiz
            </h2>
            <div className={styles.body}>
              <p className={styles.first}>AKYA Group çatısı altında farklı alanlarda çalışan beş marka.</p>
            </div>
          </div>
          <div className={styles.listGap}>
            <BrandCards brands={brands} size="small" />
          </div>
          <Link href="/markalar" className={styles.textLink}>
            Tüm markaları görün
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
              Metni okuyun
            </Link>
          </div>
        </section>

        <PageClosing
          title="Kritik altyapı projelerinizi birlikte değerlendirelim"
          text="Veri merkezi, zayıf akım, DCIM, test ve analiz ihtiyaçlarınız için AKYA Group ekibiyle iletişime geçin."
          action="İletişime geçin"
        />
      </main>
      <SiteFooter />
    </>
  );
}
