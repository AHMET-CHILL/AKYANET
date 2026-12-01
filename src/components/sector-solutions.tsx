"use client";

import { Link, useLocale } from "@/i18n/client";
import styles from "./sector-solutions.module.css";

export type SectorSolution = { slug: string; name: string };

/**
 * Bir sektörde sunulan çözüm alanları: düz, okunaklı liste. Yalnız sunulan
 * alanlar yazar (sunulmayanlar gösterilmez); her biri alan sayfasına gider.
 */
export function SectorSolutions({ sector, items, title }: { sector: string; items: SectorSolution[]; title?: string }) {
  const locale = useLocale();
  const t = {
    tr: { heading: `${sector} sektöründe sunduğumuz çözümler`, all: "Tüm çözüm alanlarını görün" },
    en: { heading: `Solutions for ${sector}`, all: "View all solution areas" },
    it: { heading: `Soluzioni per ${sector}`, all: "Vedi tutte le aree di soluzione" },
  }[locale];
  return (
    <div className={styles.box}>
      <p className={styles.title}>
        {title ?? t.heading} <span>({items.length})</span>
      </p>
      <ul className={styles.list}>
        {items.map((f) => (
          <li key={f.slug}>
            <Link href={`/cozumler/${f.slug}`}>{f.name}</Link>
          </li>
        ))}
      </ul>
      <Link href="/cozumler" className={styles.all}>
        {t.all}
      </Link>
    </div>
  );
}
