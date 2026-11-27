import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageClosing } from "@/components/page-closing";
import { ReferenceList } from "@/components/reference-list";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { referenceGroups, references, statusSlug } from "@/lib/references";
import styles from "../page.module.css";
import { JsonLd } from "@/components/json-ld";
import { pageMeta } from "@/lib/site";
import { breadcrumb, graph, webPage } from "@/lib/schema";

type Params = Promise<{ durum: string }>;

export function generateStaticParams() {
  return referenceGroups.map((g) => ({ durum: g.slug }));
}

async function load(params: Params) {
  const { durum } = await params;
  const group = referenceGroups.find((g) => g.slug === durum);
  if (!group) notFound();
  return group;
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const g = await load(params);
  return pageMeta({ title: `${g.title} | Referanslar | AKYA Group`, description: g.text, path: `/referanslar/${g.slug}` });
}

/* Canlıdaki /referanslar/tamamlanan ve /referanslar/devam-eden adresleri: yalnız o durumdaki projeler */
export default async function ReferenceGroupPage({ params }: { params: Params }) {
  const g = await load(params);
  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd
          data={graph(
            webPage(`/referanslar/${g.slug}`, g.title, g.text, "CollectionPage"),
            breadcrumb([
              ["Referanslar", "/referanslar"],
              [g.title, `/referanslar/${g.slug}`],
            ]),
          )}
        />
        <section className={styles.head} aria-labelledby="grup-baslik">
          <p className={styles.crumbs}>
            <Link href="/referanslar">Referanslar</Link>
          </p>
          <h1 id="grup-baslik" className={styles.title}>
            {g.title}
          </h1>
          <p className={styles.lead}>{g.text}</p>
        </section>
        <div className={styles.groups}>
          <section className={styles.group} aria-label={g.title}>
            <ReferenceList items={references.filter((r) => statusSlug(r) === g.slug)} />
            <Link href="/referanslar" className={styles.all}>
              Tüm referansları görün
            </Link>
          </section>
        </div>
        <PageClosing
          title="Projenizi birlikte değerlendirelim"
          text="Saha ihtiyacınızı, mevcut altyapınızı ve hedeflerinizi birlikte değerlendirerek uygulanabilir çözüm kapsamını oluşturalım."
        />
      </main>
      <SiteFooter />
    </>
  );
}
