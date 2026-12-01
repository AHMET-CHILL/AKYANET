import type { Metadata } from "next";
import { Link } from "@/i18n/client";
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
import { getLocale } from "@/i18n/server";
import type { Locale } from "@/i18n/config";

type Params = Promise<{ durum: string }>;

export function generateStaticParams() {
  return referenceGroups.map((g) => ({ durum: g.slug }));
}

async function load(params: Params) {
  const { durum } = await params;
  const group = referenceGroups.find((g) => g.slug === durum);
  if (!group) notFound();
  const locale = await getLocale();
  const t = groupUi(locale, group.slug);
  return { group, locale, t };
}

const groupUi = (locale: Locale, slug: string) => {
  const completed = slug === "tamamlanan";
  return {
    tr: { references: "Referanslar", title: completed ? "Tamamlanan projeler" : "Devam eden projeler", text: completed ? "Teslim edilmiş veri merkezi, erişim kontrolü ve kritik altyapı çalışmalarımız." : "Operasyonel görünürlük, kapasite ve altyapı sürekliliği odağında devam eden çalışmalarımız.", all: "Tüm referansları görün", close: "Projenizi birlikte değerlendirelim", closeText: "Saha ihtiyacınızı, mevcut altyapınızı ve hedeflerinizi birlikte değerlendirerek uygulanabilir çözüm kapsamını oluşturalım." },
    en: { references: "References", title: completed ? "Completed projects" : "Ongoing projects", text: completed ? "Delivered data centre, access control and critical infrastructure projects." : "Current projects focused on operational visibility, capacity and infrastructure continuity.", all: "View all references", close: "Let’s assess your project together", closeText: "Let’s assess your site requirements, existing infrastructure and objectives to define a practical solution scope." },
    it: { references: "Referenze", title: completed ? "Progetti completati" : "Progetti in corso", text: completed ? "Progetti consegnati per data center, controllo accessi e infrastrutture critiche." : "Progetti in corso dedicati a visibilità operativa, capacità e continuità dell’infrastruttura.", all: "Vedi tutte le referenze", close: "Valutiamo insieme il vostro progetto", closeText: "Valutiamo esigenze del sito, infrastruttura esistente e obiettivi per definire una soluzione concreta." },
  }[locale];
};

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { group: g, locale, t } = await load(params);
  return pageMeta({ title: `${t.title} | ${t.references} | AKYA Group`, description: t.text, path: `/referanslar/${g.slug}`, locale });
}

/* Canlıdaki /referanslar/tamamlanan ve /referanslar/devam-eden adresleri: yalnız o durumdaki projeler */
export default async function ReferenceGroupPage({ params }: { params: Params }) {
  const { group: g, t } = await load(params);
  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd
          data={graph(
            webPage(`/referanslar/${g.slug}`, t.title, t.text, "CollectionPage"),
            breadcrumb([
              [t.references, "/referanslar"],
              [t.title, `/referanslar/${g.slug}`],
            ]),
          )}
        />
        <section className={styles.head} aria-labelledby="grup-baslik">
          <p className={styles.crumbs}>
            <Link href="/referanslar">{t.references}</Link>
          </p>
          <h1 id="grup-baslik" className={styles.title}>
            {t.title}
          </h1>
          <p className={styles.lead}>{t.text}</p>
        </section>
        <div className={styles.groups}>
          <section className={styles.group} aria-label={t.title}>
            <ReferenceList items={references.filter((r) => statusSlug(r) === g.slug)} />
            <Link href="/referanslar" className={styles.all}>
              {t.all}
            </Link>
          </section>
        </div>
        <PageClosing
          title={t.close}
          text={t.closeText}
        />
      </main>
      <SiteFooter />
    </>
  );
}
