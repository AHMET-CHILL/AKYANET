import Link from "next/link";
import styles from "./sector-solutions.module.css";

export type SectorSolution = { slug: string; name: string };

/**
 * Bir sektörde sunulan çözüm alanları: düz, okunaklı liste. Yalnız sunulan
 * alanlar yazar (sunulmayanlar gösterilmez); her biri alan sayfasına gider.
 */
export function SectorSolutions({ sector, items, title }: { sector: string; items: SectorSolution[]; title?: string }) {
  return (
    <div className={styles.box}>
      <p className={styles.title}>
        {title ?? `${sector} sektöründe sunduğumuz çözümler`} <span>({items.length})</span>
      </p>
      <ul className={styles.list}>
        {items.map((f) => (
          <li key={f.slug}>
            <Link href={`/cozumler/${f.slug}`}>{f.name}</Link>
          </li>
        ))}
      </ul>
      <Link href="/cozumler" className={styles.all}>
        Tüm çözüm alanlarını görün
      </Link>
    </div>
  );
}
