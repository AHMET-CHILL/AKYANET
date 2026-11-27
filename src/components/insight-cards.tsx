import Image from "next/image";
import type { Insight } from "@/lib/insights";
import { ZoomLink } from "./zoom-link";
import styles from "./insight-cards.module.css";

/**
 * Teknik içgörü kartları: köşesi kesik kapak görseli, etiket ve tarih, başlık,
 * kısa açıklama. Tıklayınca kapak yazının çerçevesine büyür.
 */
export function InsightCards({ items, compact = false }: { items: Insight[]; compact?: boolean }) {
  return (
    <ul className={styles.grid} data-compact={compact || undefined}>
      {items.map((a) => (
        <li key={a.slug}>
          <ZoomLink href={`/teknik-icgoruler/${a.slug}`} src={a.cover} className={styles.card}>
            <span className={styles.photo} data-photo>
              <Image src={a.cover} alt={a.coverAlt} fill sizes="(max-width: 900px) 100vw, 33vw" />
            </span>
            <span className={styles.meta}>
              <span className={styles.tag}>{a.tag}</span>
              <span>{a.date}</span>
            </span>
            <span className={styles.title}>{a.title}</span>
            {!compact && <span className={styles.lead}>{a.lead}</span>}
          </ZoomLink>
        </li>
      ))}
    </ul>
  );
}
