import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageClosing } from "@/components/page-closing";
import { ReferenceList } from "@/components/reference-list";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { catalogReferences } from "@/lib/catalog";
import { referenceGroups, references, statusSlug } from "@/lib/references";
import styles from "./page.module.css";
import { JsonLd } from "@/components/json-ld";
import { pageMeta } from "@/lib/site";
import { breadcrumb, graph, webPage } from "@/lib/schema";

/* Başlık ve giriş cümlesi canlı sitedeki /referanslar sayfasıyla aynı */
const TITLE = "Birlikte değer ürettiğimiz projeler";
const LEAD =
  "Veri merkezi, erişim güvenliği, izleme, enerji, soğutma ve yazılım entegrasyonu alanlarında tamamlanan ve devam eden çalışmalarımız.";

export const metadata: Metadata = pageMeta({ title: "Referanslar | AKYA Group", description: LEAD, path: "/referanslar" });

/*
 * Referanslar: başlık ve kurum logoları; canlıdaki sırayla tamamlanan ve devam
 * eden projeler (her proje bir satır); kapanış.
 */
export default function ReferencesPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd
          data={graph(
            webPage("/referanslar", "Referanslar", LEAD, "CollectionPage"),
            breadcrumb([["Referanslar", "/referanslar"]]),
          )}
        />
        <section className={styles.head} aria-labelledby="referanslar-baslik">
          <h1 id="referanslar-baslik" className={styles.title}>
            {TITLE}
          </h1>
          <p className={styles.lead}>{LEAD}</p>
          <ul className={styles.logos} aria-label="Çalıştığımız kurumlar">
            {references.map((r) => (
              <li key={r.slug}>
                <Image src={r.logo.src} alt={r.client} width={r.logo.w} height={r.logo.h} />
              </li>
            ))}
          </ul>
        </section>

        <div className={styles.groups}>
          {referenceGroups.map((g) => (
            <section key={g.slug} className={styles.group} aria-labelledby={`${g.slug}-baslik`}>
              <div className={styles.groupHead}>
                <h2 id={`${g.slug}-baslik`} className={styles.groupTitle}>
                  {g.title}
                </h2>
                <p className={styles.groupText}>{g.text}</p>
              </div>
              <ReferenceList items={references.filter((r) => statusSlug(r) === g.slug)} />
            </section>
          ))}
        </div>

        <section className={styles.groups} aria-labelledby="kurumlar-baslik">
          <div className={styles.group}>
            <div className={styles.groupHead}>
              <h2 id="kurumlar-baslik" className={styles.groupTitle}>
                Birlikte çalıştığımız kurumlar
              </h2>
              <p className={styles.groupText}>Veri merkezlerinin ötesinde, dört kıtada 50&apos;den fazla kurum ve iş ortağı.</p>
            </div>
            <div className={styles.wall}>
              {(
                [
                  ["Kurumsal ve uluslararası", catalogReferences.international],
                  ["Kamu ve yurt içi", catalogReferences.domestic],
                ] as const
              ).map(([title, names]) => (
                <div key={title}>
                  <h3 className={styles.wallTitle}>{title}</h3>
                  <ul className={styles.wallList}>
                    {names.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <Link href="/projeler" className={styles.all}>
              Dört kıtadaki 20 projeyi görün
            </Link>
          </div>
        </section>

        <PageClosing
          title="Projenizi birlikte değerlendirelim"
          text="Saha ihtiyacınızı, mevcut altyapınızı ve hedeflerinizi birlikte değerlendirerek uygulanabilir çözüm kapsamını oluşturalım."
        />
      </main>
      <SiteFooter />
    </>
  );
}
