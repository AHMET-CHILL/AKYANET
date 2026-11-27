import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageClosing } from "@/components/page-closing";
import { STEPS } from "@/components/reference-list";
import { SectorSolutions } from "@/components/sector-solutions";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ZoomLink } from "@/components/zoom-link";
import { referenceDetails } from "@/lib/reference-details";
import { referenceBySlug, referenceGroups, referenceHref, references, statusSlug } from "@/lib/references";
import { familyBySlug } from "@/lib/solutions";
import fam from "../../../cozumler/[slug]/page.module.css";
import brand from "../../../markalar/[slug]/page.module.css";
import list from "../../page.module.css";
import styles from "./page.module.css";
import { JsonLd } from "@/components/json-ld";
import { pageMeta } from "@/lib/site";
import { breadcrumb, caseStudy, graph, webPage } from "@/lib/schema";
import { absolute } from "@/lib/site";

type Params = Promise<{ durum: string; slug: string }>;

export function generateStaticParams() {
  return references.map((r) => ({ durum: statusSlug(r), slug: r.slug }));
}

async function load(params: Params) {
  const { durum, slug } = await params;
  const ref = referenceBySlug(slug);
  const detail = referenceDetails[slug];
  if (!ref || !detail || statusSlug(ref) !== durum) notFound();
  return { ref, detail };
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { ref, detail } = await load(params);
  return pageMeta({
    title: `${ref.title} | Referanslar | AKYA Group`,
    description: detail.lead,
    path: referenceHref(ref),
    image: ref.image,
  });
}

/*
 * Proje sayfası: www.akya.net/referanslar/[durum]/[proje] içeriği. Kart bu
 * çerçeveye büyür. Sıra: açılış (fotoğraf, logo, durum, ad), proje özeti, yapılan
 * işler üç adıma göre, projeye özel vurgu (RTÜK'te Verimet), galeri, kullanılan
 * çözüm alanları, diğer projeler, kapanış.
 */
export default async function ReferencePage({ params }: { params: Params }) {
  const { ref, detail } = await load(params);
  const group = referenceGroups.find((g) => g.slug === statusSlug(ref))!;
  const others = references.filter((r) => r.slug !== ref.slug);
  const families = ref.families.flatMap((s) => {
    const f = familyBySlug(s);
    return f ? [{ slug: f.slug, name: f.name }] : [];
  });

  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd
          data={graph(
            webPage(referenceHref(ref), ref.title, detail.lead, "WebPage", { primaryImageOfPage: absolute(ref.image) }),
            caseStudy(referenceHref(ref), ref.title, detail.lead, { image: ref.image, client: ref.client }),
            breadcrumb([
              ["Referanslar", "/referanslar"],
              [group.title, `/referanslar/${group.slug}`],
              [ref.title, referenceHref(ref)],
            ]),
          )}
        />
        <section className={brand.hero}>
          <div className={brand.frame}>
            <Image src={ref.image} alt="" fill priority quality={90} sizes="100vw" className={brand.img} />
            <span className={brand.shade} />
            <div className={brand.content}>
              <p className={styles.crumbs}>
                <Link href="/referanslar">Referanslar</Link> / <Link href={`/referanslar/${group.slug}`}>{group.title}</Link>
              </p>
              <span className={styles.logoChip}>
                <Image src={ref.logo.src} alt={ref.client} width={ref.logo.w} height={ref.logo.h} />
              </span>
              <h1 className={brand.name}>{ref.title}</h1>
              <p className={brand.summary}>{detail.lead}</p>
              <p className={styles.status} data-status={ref.status === "Tamamlandı" ? "done" : "ongoing"}>
                {ref.status}
              </p>
            </div>
          </div>
        </section>

        <section className={fam.intro} aria-labelledby="ozet-baslik">
          <h2 id="ozet-baslik" className={fam.introTitle}>
            {detail.summary.title ?? "Proje özeti"}
          </h2>
          <div className={fam.introBody}>
            {detail.summary.paragraphs.map((p, i) => (
              // Kısa paragraf öne çıkar; uzun paragraf normal okuma boyutunda kalır
              <p key={i} className={p.length < 240 ? fam.introFirst : styles.long}>
                {p}
              </p>
            ))}
          </div>
        </section>

        <section className={`${fam.block} ${styles.afterIntro}`} aria-labelledby="isler-baslik">
          <h2 id="isler-baslik" className={fam.blockTitle}>
            Bu projede ne yaptık
          </h2>
          <div className={styles.steps}>
            {STEPS.map((step) => {
              const works = detail.works.filter((w) => w.step === step);
              if (!works.length) return null;
              return (
                <div key={step} className={styles.step}>
                  <h3 className={styles.stepName}>{step}</h3>
                  <ul>
                    {works.map((w) => (
                      <li key={w.title}>
                        <h4>{w.title}</h4>
                        <p>{w.text}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {detail.extra && (
          <section className={fam.block} aria-labelledby="vurgu-baslik">
            <div className={styles.extra}>
              <Image src="/brand/verimet-logo.png" alt="Verimet" width={425} height={170} className={styles.extraLogo} />
              <div>
                <p className={styles.extraLabel}>{detail.extra.label}</p>
                <h2 id="vurgu-baslik" className={styles.extraTitle}>
                  {detail.extra.title}
                </h2>
                <p className={styles.extraText}>{detail.extra.text}</p>
                <Link href="/cozumler/veri-merkezi/verimet" className={styles.extraLink}>
                  Verimet akıllı PDU çözümlerini inceleyin
                </Link>
              </div>
            </div>
          </section>
        )}

        {detail.gallery.length > 1 && (
          <section className={brand.gallery} aria-label={`${ref.title} galerisi`}>
            <ul>
              {detail.gallery.map((src) => (
                <li key={src}>
                  <Image src={src} alt={`${ref.title} sahadan görünüm`} fill sizes="(max-width: 900px) 80vw, 34vw" />
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className={fam.block} aria-label="Kullanılan çözüm alanları">
          <div className={styles.solutions}>
            <SectorSolutions sector={ref.title} items={families} title="Bu projede kullanılan çözüm alanları" />
          </div>
        </section>

        <section className={fam.block} aria-labelledby="diger-baslik">
          <h2 id="diger-baslik" className={fam.blockTitle}>
            Diğer projeler
          </h2>
          <ul className={styles.others}>
            {others.map((r) => (
              <li key={r.slug}>
                <ZoomLink href={referenceHref(r)} src={r.image} className={styles.other}>
                  <span className={styles.otherPhoto} data-photo>
                    <Image src={r.image} alt="" fill sizes="(max-width: 900px) 100vw, 30vw" />
                  </span>
                  <span className={styles.otherStatus} data-status={r.status === "Tamamlandı" ? "done" : "ongoing"}>
                    {r.status}
                  </span>
                  <span className={styles.otherTitle}>{r.title}</span>
                </ZoomLink>
              </li>
            ))}
          </ul>
          <Link href="/referanslar" className={list.all}>
            Tüm referansları görün
          </Link>
        </section>

        <PageClosing
          title="Projenizi birlikte değerlendirelim"
          text="Benzer bir proje için saha ihtiyacınızı, mevcut altyapınızı ve hedeflerinizi birlikte değerlendirelim."
          action="Bizimle iletişime geçin"
        />
      </main>
      <SiteFooter />
    </>
  );
}
