"use client";

import Link from "next/link";
import { useState } from "react";
import { capabilityMap, capabilitySectors, catalogProjectBySlug, catalogSectors } from "@/lib/catalog";
import styles from "./capability-picker.module.css";

/** Yetkinlik haritasındaki 7 sektör sütunu → katalog sektör sayfası (Ar-Ge sütunu yok) */
const SECTOR_SLUGS = catalogSectors.filter((s) => s.slug !== "arge").map((s) => s.slug);

/**
 * Yetkinlik haritası, tablo yerine tek soru: "Bu teknoloji nerede kullanılıyor?"
 * Soldan bir teknoloji seçilir; sağda kullanıldığı sektörler ve örnek projeler.
 */
export function CapabilityPicker() {
  const [i, setI] = useState(0);
  const cap = capabilityMap[i];
  const projects = cap.projects.map(catalogProjectBySlug).filter((p) => p !== undefined);

  return (
    <div className={styles.root}>
      <ul className={styles.techs} aria-label="Teknolojiler">
        {capabilityMap.map((c, n) => (
          <li key={c.tech}>
            <button type="button" aria-pressed={n === i} onClick={() => setI(n)}>
              {c.tech}
              <span>{c.on.filter(Boolean).length} sektör</span>
            </button>
          </li>
        ))}
      </ul>

      <div className={styles.panel} key={i} aria-live="polite">
        <h3 className={styles.panelTitle}>{cap.tech}</h3>
        <p className={styles.label}>Kullanıldığı sektörler</p>
        <ul className={styles.sectors}>
          {capabilitySectors.map((name, n) =>
            cap.on[n] ? (
              <li key={name}>
                <Link href={`/projeler?sektor=${SECTOR_SLUGS[n]}`}>{name}</Link>
              </li>
            ) : null,
          )}
        </ul>
        <p className={styles.label}>Örnek projeler</p>
        <ul className={styles.projects}>
          {projects.map((p) => (
            <li key={p.slug}>
              <Link href={`/projeler/${p.slug}`}>
                <span>{p.client}</span>
                {p.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
