import type { Metadata } from "next";
import { Link } from "@/i18n/client";
import { CapabilityPicker } from "@/components/capability-picker";
import { PageClosing } from "@/components/page-closing";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { rndBrandLink, rndGroupId, rndPortfolio } from "@/lib/catalog";
import fam from "../../cozumler/[slug]/page.module.css";
import base from "../page.module.css";
import styles from "./page.module.css";
import { JsonLd } from "@/components/json-ld";
import { pageMeta } from "@/lib/site";
import { breadcrumb, graph, webPage } from "@/lib/schema";
import { getLocale } from "@/i18n/server";
import type { Locale } from "@/i18n/config";
import { overlay } from "@/i18n/overlay";

const rndUi = (locale: Locale) =>
  ({
    tr: {
      projects: "Projeler",
      title: "Ar-Ge portföyü",
      lead: "Grup şirketlerimizle birlikte yürüttüğümüz Ar-Ge ve ürün geliştirme projeleri; hangi teknolojinin hangi sektörde işe yaradığı.",
      question: "Hangi teknoloji, hangi sektörde?",
      portfolio: "Ar-Ge ve ürün geliştirme projeleri",
      parts: ["Ölçüm, analiz ve yapay zekâ", "Robotik, yazılım ve endüstriyel IoT"],
      groups: [
        "Yapay zekâ ve görüntüleme",
        "Analiz cihazları",
        "Gıda ve tarım",
        "Robotik ve sensörler",
        "Endüstriyel IoT ve SCADA",
        "Yazılım, AR/VR ve güç",
      ],
      all: "Tüm projeler: 16 ülke, 20 proje",
      close: "Ar-Ge fikrinizi birlikte geliştirelim",
      closeText:
        "Ölçüm, analiz, yapay zekâ ya da elektronik tasarım ihtiyacınızı paylaşın; uygulanabilir bir ürün planı birlikte çıkaralım.",
    },
    en: {
      projects: "Projects",
      title: "R&D portfolio",
      lead: "Research, product development and applied engineering projects delivered with our group companies, showing where each technology creates value.",
      question: "Which technology, in which sector?",
      portfolio: "R&D and product development",
      parts: ["Measurement, analysis and artificial intelligence", "Robotics, software and industrial IoT"],
      groups: [
        "Artificial intelligence and imaging",
        "Analysis instruments",
        "Food and agriculture",
        "Robotics and sensors",
        "Industrial IoT and SCADA",
        "Software, AR/VR and power",
      ],
      all: "All projects: 20 projects in 16 countries",
      close: "Let’s develop your R&D idea together",
      closeText:
        "Share your measurement, analysis, AI or electronic design requirement and let’s build a practical product plan.",
    },
    it: {
      projects: "Progetti",
      title: "Portafoglio R&S",
      lead: "Progetti di ricerca, sviluppo prodotto e ingegneria applicata realizzati con le società del gruppo, per mostrare dove ogni tecnologia crea valore.",
      question: "Quale tecnologia, in quale settore?",
      portfolio: "Ricerca, sviluppo e prodotti",
      parts: ["Misura, analisi e intelligenza artificiale", "Robotica, software e IoT industriale"],
      groups: [
        "Intelligenza artificiale e imaging",
        "Strumenti di analisi",
        "Alimentazione e agricoltura",
        "Robotica e sensori",
        "IoT industriale e SCADA",
        "Software, AR/VR e potenza",
      ],
      all: "Tutti i progetti: 20 progetti in 16 paesi",
      close: "Sviluppiamo insieme la vostra idea di R&S",
      closeText:
        "Condividete un’esigenza di misura, analisi, IA o progettazione elettronica e definiamo un piano di prodotto concreto.",
    },
  })[locale];

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = rndUi(locale);
  return pageMeta({ title: `${t.title} | AKYA Group`, description: t.lead, path: "/projeler/ar-ge-portfoyu", locale });
}

const count = rndPortfolio.reduce((n, s) => n + s.groups.reduce((m, g) => m + g.items.length, 0), 0);

/*
 * Ar-Ge portföyü (katalog 6. ve 32–33. sayfalar): önce yetkinlik haritası
 * (teknoloji seçilir, sektörler ve projeler görünür), sonra iki başlık altında
 * grup şirketlerinin Ar-Ge projeleri. Grup markalarının adları marka sayfasına gider.
 */
export default async function RndPage() {
  const locale = await getLocale();
  const t = rndUi(locale);
  let groupIndex = 0;
  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd
          data={graph(
            webPage("/projeler/ar-ge-portfoyu", t.title, t.lead, "CollectionPage"),
            breadcrumb([
              [t.projects, "/projeler"],
              [t.title, "/projeler/ar-ge-portfoyu"],
            ]),
          )}
        />
        <section className={base.head} aria-labelledby="arge-baslik">
          <p className={base.crumbs}>
            <Link href="/projeler">{t.projects}</Link> / {t.title}
          </p>
          <h1 id="arge-baslik" className={base.title}>
            {t.title}
          </h1>
          <p className={base.lead}>{t.lead}</p>
        </section>

        <section className={fam.block} aria-labelledby="yetkinlik-baslik">
          <h2 id="yetkinlik-baslik" className={fam.blockTitle}>
            {t.question}
          </h2>
          <CapabilityPicker />
        </section>

        <section className={fam.block} aria-labelledby="portfoy-baslik">
          <div className={fam.blockHead}>
            <h2 id="portfoy-baslik" className={fam.blockTitle}>
              {t.portfolio}
            </h2>
            <span className={fam.blockCount}>{count}</span>
          </div>
          {overlay(locale, "rnd", rndPortfolio).map((s, partIndex) => (
            <div key={s.title} className={styles.part}>
              <h3 className={styles.partTitle}>{t.parts[partIndex]}</h3>
              <div className={styles.groups}>
                {s.groups.map((g) => {
                  const translatedGroup = t.groups[groupIndex++];
                  return (
                    <div key={g.name} id={rndGroupId(g.name)} className={styles.group}>
                      <h4 className={styles.groupName}>{translatedGroup}</h4>
                      <ul className={styles.items}>
                        {g.items.map((it) => (
                          <li key={it.org + it.name}>
                            <span className={styles.org}>
                              {it.org.split(" · ").map((o, n) => (
                                <span key={o}>
                                  {n > 0 && " · "}
                                  {rndBrandLink[o] ? <Link href={rndBrandLink[o]}>{o}</Link> : o}
                                </span>
                              ))}
                            </span>
                            {it.name}
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
          <Link href="/projeler" className={base.allLink}>
            {t.all}
          </Link>
        </section>

        <PageClosing title={t.close} text={t.closeText} />
      </main>
      <SiteFooter />
    </>
  );
}
