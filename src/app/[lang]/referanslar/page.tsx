import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/i18n/client";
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
import { getLocale } from "@/i18n/server";

/* Başlık ve giriş cümlesi canlı sitedeki /referanslar sayfasıyla aynı */
const TITLE = "Birlikte değer ürettiğimiz projeler";
const LEAD =
  "Veri merkezi, erişim güvenliği, izleme, enerji, soğutma ve yazılım entegrasyonu alanlarında tamamlanan ve devam eden çalışmalarımız.";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const copy = pageCopy(locale);
  return pageMeta({ title: `${copy.navTitle} | AKYA Group`, description: copy.lead, path: "/referanslar", locale });
}

/*
 * Referanslar: başlık ve kurum logoları; canlıdaki sırayla tamamlanan ve devam
 * eden projeler (her proje bir satır); kapanış.
 */
export default async function ReferencesPage() {
  const locale = await getLocale();
  const copy = pageCopy(locale);
  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd
          data={graph(
            webPage("/referanslar", copy.navTitle, copy.lead, "CollectionPage"),
            breadcrumb([[copy.navTitle, "/referanslar"]]),
          )}
        />
        <section className={styles.head} aria-labelledby="referanslar-baslik">
          <h1 id="referanslar-baslik" className={styles.title}>
            {copy.title}
          </h1>
          <p className={styles.lead}>{copy.lead}</p>
          <ul className={styles.logos} aria-label={copy.organizations}>
            {references.map((r) => (
              <li key={r.slug}>
                <Image src={r.logo.src} alt={r.client} width={r.logo.w} height={r.logo.h} />
              </li>
            ))}
          </ul>
        </section>

        <div className={styles.groups}>
          {referenceGroups.map((g, i) => (
            <section key={g.slug} className={styles.group} aria-labelledby={`${g.slug}-baslik`}>
              <div className={styles.groupHead}>
                <h2 id={`${g.slug}-baslik`} className={styles.groupTitle}>
                  {copy.groups[i].title}
                </h2>
                <p className={styles.groupText}>{copy.groups[i].text}</p>
              </div>
              <ReferenceList items={references.filter((r) => statusSlug(r) === g.slug)} />
            </section>
          ))}
        </div>

        <section className={styles.groups} aria-labelledby="kurumlar-baslik">
          <div className={styles.group}>
            <div className={styles.groupHead}>
              <h2 id="kurumlar-baslik" className={styles.groupTitle}>
                {copy.organizations}
              </h2>
              <p className={styles.groupText}>{copy.organizationsLead}</p>
            </div>
            <div className={styles.wall}>
              {(
                [
                  [copy.international, catalogReferences.international],
                  [copy.domestic, catalogReferences.domestic],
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
              {copy.allProjects}
            </Link>
          </div>
        </section>

        <PageClosing
          title={copy.closingTitle}
          text={copy.closingText}
        />
      </main>
      <SiteFooter />
    </>
  );
}

function pageCopy(locale: "tr" | "en" | "it") {
  if (locale === "en") return { navTitle: "References", title: "Projects where we create value together", lead: "Our completed and ongoing work across data centres, access security, monitoring, power, cooling and software integration.", organizations: "Organisations we work with", groups: [{ title: "Completed projects", text: "Delivered data centre, access control and critical infrastructure work." }, { title: "Ongoing projects", text: "Ongoing work focused on operational visibility, capacity and infrastructure continuity." }], organizationsLead: "Beyond data centres, more than 50 organisations and partners across four continents.", international: "Corporate and international", domestic: "Public and domestic", allProjects: "View 20 projects across four continents", closingTitle: "Let's assess your project together", closingText: "Let's assess your site requirements, existing infrastructure and goals to define a practical solution scope." };
  if (locale === "it") return { navTitle: "Referenze", title: "Progetti in cui creiamo valore insieme", lead: "Interventi completati e in corso in data center, sicurezza degli accessi, monitoraggio, energia, raffreddamento e integrazione software.", organizations: "Organizzazioni con cui collaboriamo", groups: [{ title: "Progetti completati", text: "Interventi consegnati per data center, controllo accessi e infrastrutture critiche." }, { title: "Progetti in corso", text: "Interventi in corso dedicati a visibilità operativa, capacità e continuità dell'infrastruttura." }], organizationsLead: "Oltre i data center, più di 50 enti e partner in quattro continenti.", international: "Aziende e organizzazioni internazionali", domestic: "Pubblico e nazionale", allProjects: "Scoprite 20 progetti in quattro continenti", closingTitle: "Valutiamo insieme il vostro progetto", closingText: "Valutiamo esigenze del sito, infrastruttura esistente e obiettivi per definire una soluzione concreta." };
  return { navTitle: "Referanslar", title: TITLE, lead: LEAD, organizations: "Birlikte çalıştığımız kurumlar", groups: referenceGroups.map((group) => ({ title: group.title, text: group.text })), organizationsLead: "Veri merkezlerinin ötesinde, dört kıtada 50'den fazla kurum ve iş ortağı.", international: "Kurumsal ve uluslararası", domestic: "Kamu ve yurt içi", allProjects: "Dört kıtadaki 20 projeyi görün", closingTitle: "Projenizi birlikte değerlendirelim", closingText: "Saha ihtiyacınızı, mevcut altyapınızı ve hedeflerinizi birlikte değerlendirerek uygulanabilir çözüm kapsamını oluşturalım." };
}
