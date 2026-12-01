"use client";

import { Link, useLocale } from "@/i18n/client";
import { useState } from "react";
import { ANKARA, type GlobalItem, globalCountries } from "@/lib/global";
import { worldPaths } from "@/lib/world-map";
import styles from "./global-grid.module.css";

/** Haritanın görünen kısmı: ABD'den Umman'a, proje yapılan bütün ülkeler */
const VB = { x: 40, y: 80, w: 925, h: 290 };
const ACTIVE = new Set(globalCountries.map((c) => c.iso));

const where = (it: GlobalItem, turkey: string) =>
  [it.place, it.countries.map((c) => c.name).join(", "), it.alsoTurkey ? turkey : null].filter(Boolean).join(", ");

const arc = (x: number, y: number) => {
  const lift = Math.hypot(x - ANKARA.x, y - ANKARA.y) * 0.3;
  return `M${ANKARA.x.toFixed(1)} ${ANKARA.y.toFixed(1)}Q${((ANKARA.x + x) / 2).toFixed(1)} ${((ANKARA.y + y) / 2 - lift).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
};

/**
 * Yurt dışı projeler tek büyük haritada: her proje, (Türkiye dışındaki ilk)
 * ülkesinde numaralı bir işaret. Haritanın altında aynı numaralarla kısa
 * liste. Bir işaretin ya da satırın üzerine gelince projenin bütün ülkeleri
 * ve Ankara'dan yayları öne çıkar; ikisi de projenin sayfasını açar.
 * Sayfası olmayan işler en altta sade satırlarda.
 */
export function GlobalGrid({ projects, works }: { projects: GlobalItem[]; works: GlobalItem[] }) {
  const locale = useLocale();
  const t = locale === "tr" ? { turkey: "Türkiye", map: "Yurt dışı projeler haritası", other: "Diğer işler" } : locale === "en" ? { turkey: "Türkiye", map: "International projects map", other: "Other work" } : { turkey: "Turchia", map: "Mappa dei progetti internazionali", other: "Altri lavori" };
  const [hot, setHot] = useState<string | null>(null);
  const cur = projects.find((p) => p.key === hot);
  const lit = new Set(cur?.countries.map((c) => c.iso));

  // Aynı ülkedeki ikinci işaret yana kayar
  const used = new Map<string, number>();
  const marks = projects.map((p, n) => {
    const c = p.countries[0];
    const k = used.get(c.iso) ?? 0;
    used.set(c.iso, k + 1);
    return { p, n: n + 1, x: c.x + k * 24, y: c.y };
  });

  const bind = (key: string) => ({
    onPointerEnter: () => setHot(key),
    onPointerLeave: () => setHot(null),
    onFocus: () => setHot(key),
    onBlur: () => setHot(null),
  });

  return (
    <>
      <div className={styles.mapBox} data-hot={hot ? "" : undefined}>
        <svg
          viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`}
          className={styles.map}
          role="group"
          aria-label={t.map}
        >
          {worldPaths.map((w) => (
            <path
              key={w.iso + w.d.length}
              d={w.d}
              className={styles.land}
              data-on={ACTIVE.has(w.iso) || undefined}
              data-lit={lit.has(w.iso) || undefined}
              data-tr={w.iso === "TUR" || undefined}
            />
          ))}
          {globalCountries.map((c) => (
            <path key={c.iso} d={arc(c.x, c.y)} className={styles.arc} data-lit={lit.has(c.iso) || undefined} />
          ))}
          <circle cx={ANKARA.x} cy={ANKARA.y} r={4} className={styles.home} />
          {marks.map(({ p, n, x, y }) => (
            <Link key={p.key} href={p.href!} className={styles.mark} data-lit={hot === p.key || undefined} {...bind(p.key)}>
              <title>{p.title}</title>
              <circle cx={x} cy={y} r={10} />
              <text x={x} y={y}>
                {n}
              </text>
            </Link>
          ))}
        </svg>
      </div>

      <ol className={styles.list}>
        {marks.map(({ p, n }) => (
          <li key={p.key}>
            <Link href={p.href!} className={styles.item} data-lit={hot === p.key || undefined} {...bind(p.key)}>
              <span className={styles.num}>{n}</span>
              <span className={styles.text}>
                <span className={styles.title}>{p.title}</span>
                <span className={styles.meta}>
                  {p.client}, {where(p, t.turkey)}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ol>

      {works.length > 0 && (
        <>
          <h3 className={styles.worksTitle}>{t.other}</h3>
          <ul className={styles.works}>
            {works.map((w) => (
              <li key={w.key}>
                <span className={styles.workTitle}>{w.title}</span>
                <span className={styles.client}>{w.client}</span>
                <span className={styles.where}>{where(w, t.turkey)}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
