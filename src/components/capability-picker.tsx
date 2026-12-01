"use client";

import { Link, useLocale } from "@/i18n/client";
import { useState } from "react";
import { capabilityMap, catalogSectors } from "@/lib/catalog";
import { projectsIn } from "@/i18n/data";
import styles from "./capability-picker.module.css";

/** Yetkinlik haritasındaki 7 sektör sütunu → katalog sektör sayfası (Ar-Ge sütunu yok) */
const SECTOR_SLUGS = catalogSectors.filter((s) => s.slug !== "arge").map((s) => s.slug);

/**
 * Yetkinlik haritası, tablo yerine tek soru: "Bu teknoloji nerede kullanılıyor?"
 * Soldan bir teknoloji seçilir; sağda kullanıldığı sektörler ve örnek projeler.
 */
export function CapabilityPicker() {
  const locale = useLocale();
  const t = {
    tr: { technologies: "Teknolojiler", sectorCount: "sektör", used: "Kullanıldığı sektörler", examples: "Örnek projeler", tech: capabilityMap.map((c) => c.tech), sectors: ["Su ve altyapı", "Enerji", "Şehir ve güvenlik", "Savunma", "Endüstri", "Elektronik", "Sağlık, tarım, çevre"] },
    en: { technologies: "Technologies", sectorCount: "sectors", used: "Sectors where it is used", examples: "Example projects", tech: ["SCADA and RTU", "IoT and remote monitoring", "Embedded electronics and PCB", "Image processing and AI", "Radar and terahertz", "Robotics", "Energy storage and power"], sectors: ["Water and infrastructure", "Energy", "Cities and security", "Defence", "Industry", "Electronics", "Health, agriculture and environment"] },
    it: { technologies: "Tecnologie", sectorCount: "settori", used: "Settori di utilizzo", examples: "Progetti di esempio", tech: ["SCADA e RTU", "IoT e monitoraggio remoto", "Elettronica embedded e PCB", "Elaborazione immagini e IA", "Radar e terahertz", "Robotica", "Accumulo energetico e potenza"], sectors: ["Acqua e infrastrutture", "Energia", "Città e sicurezza", "Difesa", "Industria", "Elettronica", "Salute, agricoltura e ambiente"] },
  }[locale];
  const [i, setI] = useState(0);
  const cap = capabilityMap[i];
  const projects = cap.projects.map((slug) => projectsIn(locale).find((p) => p.slug === slug)).filter((p) => p !== undefined);

  return (
    <div className={styles.root}>
      <ul className={styles.techs} aria-label={t.technologies}>
        {capabilityMap.map((c, n) => (
          <li key={c.tech}>
            <button type="button" aria-pressed={n === i} onClick={() => setI(n)}>
              {t.tech[n]}
              <span>{c.on.filter(Boolean).length} {t.sectorCount}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className={styles.panel} key={i} aria-live="polite">
        <h3 className={styles.panelTitle}>{t.tech[i]}</h3>
        <p className={styles.label}>{t.used}</p>
        <ul className={styles.sectors}>
          {t.sectors.map((name, n) =>
            cap.on[n] ? (
              <li key={name}>
                <Link href={`/projeler?sektor=${SECTOR_SLUGS[n]}`}>{name}</Link>
              </li>
            ) : null,
          )}
        </ul>
        <p className={styles.label}>{t.examples}</p>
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
