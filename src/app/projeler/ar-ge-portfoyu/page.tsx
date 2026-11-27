import type { Metadata } from "next";
import Link from "next/link";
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

const LEAD =
  "Grup şirketlerimizle birlikte yürüttüğümüz Ar-Ge ve ürün geliştirme projeleri; hangi teknolojinin hangi sektörde işe yaradığı.";

export const metadata: Metadata = pageMeta({
  title: "Ar-Ge portföyü | AKYA Group",
  description: LEAD,
  path: "/projeler/ar-ge-portfoyu",
});

const count = rndPortfolio.reduce((n, s) => n + s.groups.reduce((m, g) => m + g.items.length, 0), 0);

/*
 * Ar-Ge portföyü (katalog 6. ve 32–33. sayfalar): önce yetkinlik haritası
 * (teknoloji seçilir, sektörler ve projeler görünür), sonra iki başlık altında
 * grup şirketlerinin Ar-Ge projeleri. Grup markalarının adları marka sayfasına gider.
 */
export default function RndPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd
          data={graph(
            webPage("/projeler/ar-ge-portfoyu", "Ar-Ge portföyü", LEAD, "CollectionPage"),
            breadcrumb([
              ["Projeler", "/projeler"],
              ["Ar-Ge portföyü", "/projeler/ar-ge-portfoyu"],
            ]),
          )}
        />
        <section className={base.head} aria-labelledby="arge-baslik">
          <p className={base.crumbs}>
            <Link href="/projeler">Projeler</Link> / Ar-Ge portföyü
          </p>
          <h1 id="arge-baslik" className={base.title}>
            Ar-Ge portföyü
          </h1>
          <p className={base.lead}>{LEAD}</p>
        </section>

        <section className={fam.block} aria-labelledby="yetkinlik-baslik">
          <h2 id="yetkinlik-baslik" className={fam.blockTitle}>
            Hangi teknoloji, hangi sektörde?
          </h2>
          <CapabilityPicker />
        </section>

        <section className={fam.block} aria-labelledby="portfoy-baslik">
          <div className={fam.blockHead}>
            <h2 id="portfoy-baslik" className={fam.blockTitle}>
              Ar-Ge ve ürün geliştirme projeleri
            </h2>
            <span className={fam.blockCount}>{count}</span>
          </div>
          {rndPortfolio.map((s) => (
            <div key={s.title} className={styles.part}>
              <h3 className={styles.partTitle}>{s.title}</h3>
              <div className={styles.groups}>
                {s.groups.map((g) => (
                  <div key={g.name} id={rndGroupId(g.name)} className={styles.group}>
                    <h4 className={styles.groupName}>{g.name}</h4>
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
                ))}
              </div>
            </div>
          ))}
          <Link href="/projeler" className={base.allLink}>
            Tüm projeler: 16 ülke, 20 proje
          </Link>
        </section>

        <PageClosing
          title="Ar-Ge fikrinizi birlikte geliştirelim"
          text="Ölçüm, analiz, yapay zekâ ya da elektronik tasarım ihtiyacınızı paylaşın; uygulanabilir bir ürün planı birlikte çıkaralım."
        />
      </main>
      <SiteFooter />
    </>
  );
}
