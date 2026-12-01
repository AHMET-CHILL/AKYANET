"use client";

import { CITY_POINTS, TURKEY_PATH, TURKEY_VIEWBOX } from "@/lib/turkey-map";
import styles from "./network-map.module.css";
import { useLocale } from "@/i18n/client";

const { w: VW, h: VH } = TURKEY_VIEWBOX;
const A = CITY_POINTS.ankara;
const I = CITY_POINTS.istanbul;
const Z = CITY_POINTS.izmir;

/** Ankara'dan şehre kavisli hat (yukarı doğru bombeli) */
const arc = (to: readonly [number, number]) => {
  const mx = (A[0] + to[0]) / 2;
  const my = Math.min(A[1], to[1]) - 70;
  return `M${A[0]} ${A[1]} Q${mx} ${my} ${to[0]} ${to[1]}`;
};

/**
 * Hizmet ağı haritası: Türkiye sınırı, Ankara'dan İstanbul ve İzmir'e hatlar.
 * Çizim işaretleri
 * (data-draw / data-show) anime.js zaman çizelgesi için; işaret yoksa (dar ekran)
 * harita son hâliyle görünür.
 */
export function NetworkMap({ active }: { active?: string }) {
  const locale = useLocale();
  const label = locale === "tr" ? "Türkiye haritası: İstanbul, Ankara ve İzmir" : locale === "en" ? "Map of Türkiye: Istanbul, Ankara and Izmir" : "Mappa della Turchia: Istanbul, Ankara e Izmir";
  return (
    <svg viewBox={`-60 -70 ${VW + 120} ${VH + 140}`} className={styles.svg} role="img" aria-label={label}>
      <path data-draw="outline" pathLength={1} d={TURKEY_PATH} className={styles.outline} />

      <path data-draw="istanbul" pathLength={1} d={arc(I)} className={styles.link} />
      <path data-draw="izmir" pathLength={1} d={arc(Z)} className={styles.link} />

      {(
        [
          ["istanbul", I, "İstanbul", "end"],
          ["izmir", Z, "İzmir", "end"],
          ["ankara", A, "Ankara", "start"],
        ] as const
      ).map(([key, p, name, anchor]) => (
        <g key={key} data-show={key} data-active={active === key || undefined} className={styles.city}>
          <circle cx={p[0]} cy={p[1]} r={key === "ankara" ? 14 : 10} className={styles.ring} />
          <circle cx={p[0]} cy={p[1]} r={4.5} className={styles.dot} />
          <text x={p[0] + (anchor === "start" ? 22 : -18)} y={p[1] + 5} textAnchor={anchor} className={styles.cityLabel}>
            {name}
          </text>
        </g>
      ))}
    </svg>
  );
}
