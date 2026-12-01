"use client";

import { Link, useLocale } from "@/i18n/client";
import { pageUi } from "@/i18n/ui";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import type { CatalogProject, CatalogSector } from "@/lib/catalog";
import styles from "./catalog-grid.module.css";

/**
 * Katalog projeleri: sektör süzgeci ve proje kartları (köşesi kesik açık kutu).
 */
export function CatalogGrid({ projects, sectors }: { projects: CatalogProject[]; sectors: CatalogSector[] }) {
  const locale = useLocale();
  const t = pageUi[locale].catalog;
  // Menüden gelinirse (?sektor=...) o sektör seçili açılır; seçim yapılınca o geçerli olur
  const q = useSearchParams().get("sektor");
  const fromUrl = q && sectors.some((s) => s.slug === q) ? q : null;
  const [chosen, setSector] = useState<string | null | undefined>(undefined);
  const sector = chosen === undefined ? fromUrl : chosen;
  const shown = sector ? projects.filter((p) => p.sector === sector) : projects;
  const current = sectors.find((s) => s.slug === sector);

  return (
    <>
      <div className={styles.filters} role="group" aria-label={t.filter}>
        <button type="button" className={styles.chip} aria-pressed={sector === null} onClick={() => setSector(null)}>
          {t.all} <span>{projects.length}</span>
        </button>
        {sectors.map((s) => {
          const n = projects.filter((p) => p.sector === s.slug).length;
          if (!n) return null;
          return (
            <button
              key={s.slug}
              type="button"
              className={styles.chip}
              aria-pressed={sector === s.slug}
              onClick={() => setSector(s.slug)}
            >
              {s.name} <span>{n}</span>
            </button>
          );
        })}
      </div>

      {current && <p className={styles.intro}>{current.intro}</p>}

      <ul className={styles.grid}>
        {shown.map((p) => (
          <li key={p.slug}>
            <ProjectCard project={p} />
          </li>
        ))}
      </ul>
    </>
  );
}

/** Proje kartı: önce proje adı, sonra kurum, en altta yer ve teknoloji. Sektör adı küçük ve gri. */
export function ProjectCard({ project: p }: { project: CatalogProject }) {
  return (
    <Link href={`/projeler/${p.slug}`} className={styles.card}>
      <span className={styles.label}>{p.label}</span>
      <span className={styles.title}>{p.title}</span>
      <span className={styles.client}>{p.client}</span>
      <span className={styles.meta}>
        {p.location && <span>{p.location}</span>}
        <span>{p.technology}</span>
      </span>
    </Link>
  );
}
