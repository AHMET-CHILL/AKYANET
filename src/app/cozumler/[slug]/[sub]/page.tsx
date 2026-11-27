import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { solutionDetails } from "@/lib/solution-details";
import { subGroups } from "@/lib/solution-menu";
import { familyBySlug, solutionFamilies } from "@/lib/solutions";
import fam from "../page.module.css";
import styles from "./page.module.css";
import { JsonLd } from "@/components/json-ld";
import { pageMeta } from "@/lib/site";
import { breadcrumb, graph, service, webPage } from "@/lib/schema";
import { ClosingBackdrop } from "@/components/closing-backdrop";

type Params = Promise<{ slug: string; sub: string }>;

export function generateStaticParams() {
  return solutionFamilies.flatMap((f) => f.subs.map((s) => ({ slug: f.slug, sub: s.slug })));
}

async function load(params: Params) {
  const { slug, sub } = await params;
  const family = familyBySlug(slug);
  const item = family?.subs.find((s) => s.slug === sub);
  const detail = solutionDetails[`${slug}/${sub}`];
  if (!family || !item || !detail) notFound();
  return { family, item, detail };
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { family, item, detail } = await load(params);
  return pageMeta({
    title: `${item.title} | ${family.name} | AKYA Group`,
    description: detail.lead,
    path: `/cozumler/${family.slug}/${item.slug}`,
    image: family.image,
  });
}

/*
 * Alt çözüm sayfası: www.akya.net/cozumler/[aile]/[alt] içeriği, alan sayfasıyla
 * aynı dilde. Sıra: hero (alanın saha fotoğrafıyla), çözüm tanımı, kapsam,
 * teslim çıktıları ve kullanım alanları, entegrasyonlar, alanın diğer alt
 * çözümleri, kapanış.
 */
export default async function SolutionSubPage({ params }: { params: Params }) {
  const { family, item, detail } = await load(params);
  const groups = subGroups(family.slug);

  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd
          data={graph(
            webPage(`/cozumler/${family.slug}/${item.slug}`, item.title, detail.lead),
            service(`/cozumler/${family.slug}/${item.slug}`, item.title, detail.lead, family.name),
            breadcrumb([
              ["Çözümler", "/cozumler"],
              [family.name, `/cozumler/${family.slug}`],
              [item.title, `/cozumler/${family.slug}/${item.slug}`],
            ]),
          )}
        />
        <section className={fam.hero}>
          <div className={`${fam.frame} ${styles.frame}`}>
            <div className={fam.text}>
              <nav className={styles.crumbs} aria-label="Konum">
                <Link href="/cozumler">Çözümler</Link>
                <span aria-hidden="true">/</span>
                <Link href={`/cozumler/${family.slug}`}>{family.name}</Link>
              </nav>
              <h1 className={styles.name}>{item.title}</h1>
              <p className={fam.lead}>{detail.lead}</p>
              <div className={fam.actions}>
                <Link href="/iletisim" className={fam.primary}>
                  Teklif veya bilgi alın
                </Link>
                <a href="#kapsam" className={styles.secondary}>
                  Kapsamı görün
                </a>
              </div>
            </div>
            <div className={styles.photo}>
              <Image src={family.image} alt="" fill priority sizes="(max-width: 900px) 100vw, 50vw" quality={85} />
            </div>
          </div>
        </section>

        <section className={fam.intro} aria-labelledby="tanim-baslik">
          <h2 id="tanim-baslik" className={fam.introTitle}>
            {detail.def.title ?? "Çözüm tanımı"}
          </h2>
          <div className={fam.introBody}>
            {detail.def.paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? fam.introFirst : undefined}>
                {p}
              </p>
            ))}
          </div>
        </section>

        <section id="kapsam" className={fam.scope} aria-labelledby="kapsam-baslik">
          <div className={fam.scopeFrame}>
            <h2 id="kapsam-baslik" className={`${fam.scopeTitle} ${styles.titleTight}`}>
              {detail.labels?.scope ?? "Hizmet ve ürün kapsamı"}
            </h2>
            {detail.scope.title && <p className={styles.sub}>{detail.scope.title}</p>}
            <ul className={styles.scope}>
              {detail.scope.items.map((s) => (
                <li key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`${fam.block} ${styles.pair}`} aria-label="Teslim çıktıları ve kullanım alanları">
          {detail.deliverables.items.length > 0 && (
            <div>
              <h2 className={styles.pairTitle}>{detail.labels?.deliverables ?? "Teslim çıktıları"}</h2>
              {detail.deliverables.title && <p className={styles.sub}>{detail.deliverables.title}</p>}
              <ul className={styles.lines}>
                {detail.deliverables.items.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          )}
          {detail.uses.items.length > 0 && (
            <div>
              <h2 className={styles.pairTitle}>Kullanım alanları</h2>
              {detail.uses.title && <p className={styles.sub}>{detail.uses.title}</p>}
              <ul className={styles.lines}>
                {detail.uses.items.map((u) => (
                  <li key={u}>{u}</li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {detail.integrations.items.length > 0 && (
          <section className={fam.block} aria-labelledby="entegrasyon-baslik">
            <h2 id="entegrasyon-baslik" className={styles.pairTitle}>
              Teknik entegrasyonlar
            </h2>
            {detail.integrations.title && <p className={styles.sub}>{detail.integrations.title}</p>}
            <ul className={styles.tags}>
              {detail.integrations.items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
        )}

        <section className={fam.block} aria-labelledby="diger-baslik">
          <h2 id="diger-baslik" className={fam.blockTitle}>
            {family.name} alanındaki diğer çözümler
          </h2>
          <div className={styles.others}>
            {groups.map((g) => (
              <div key={g.title ?? "tek"} className={styles.otherGroup}>
                {g.title && <h3>{g.title}</h3>}
                <ul>
                  {g.subs.map((s) => (
                    <li key={s.slug}>
                      {s.slug === item.slug ? (
                        <span aria-current="page">{s.title}</span>
                      ) : (
                        <Link href={`/cozumler/${family.slug}/${s.slug}`}>{s.title}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Link href={`/cozumler/${family.slug}`} className={styles.back}>
            {family.name} sayfasına dönün
          </Link>
        </section>

        <section className={fam.closingWrap} aria-labelledby="kapanis-baslik">
          <div className={fam.closing}>
            <ClosingBackdrop />
            <div>
              <h2 id="kapanis-baslik" className={fam.closingTitle}>
                Bu çözümü projenize uyarlayalım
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
      </main>
      <SiteFooter />
    </>
  );
}
