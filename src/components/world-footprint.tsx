"use client";

import Link from "next/link";
import { useState } from "react";
import { catalogWorks, footprint, visibleProjects } from "@/lib/catalog";
import { WORLD_VIEW, worldPaths } from "@/lib/world-map";
import styles from "./world-footprint.module.css";

const ALL = footprint.flatMap((r) => r.countries.map((c) => ({ ...c, region: r.region })));
const ISO = new Set(ALL.map((c) => c.iso));
const WORKS = Object.values(catalogWorks).flat();
const SHOW = 6;

/**
 * Dünyadaki izimiz: katalogdaki 16 ülke haritada işaretli. Haritada ya da
 * yandaki listede bir ülke seçilince, katalogda o ülkede geçen projeler
 * (sayfası olanlar bağlantılı) ve diğer işler açılır.
 */
export function WorldFootprint() {
  const [sel, setSel] = useState("TUR");
  // "Diğer işler" listesi yalnız açıldığı ülke için açık kalır
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = openFor === sel;
  const country = ALL.find((c) => c.iso === sel)!;
  const projects = visibleProjects.filter((p) => p.countries.includes(country.name));
  const projectWorks = new Set(projects.map((p) => p.title));
  const works = WORKS.filter((w) => w.country === country.name && !projectWorks.has(w.work));
  // Kapalıyken en fazla SHOW kayıt: önce sayfası olan projeler, yer kalırsa diğer işler
  const shownProjects = open ? projects : projects.slice(0, SHOW);
  const shownWorks = open ? works : works.slice(0, Math.max(0, SHOW - projects.length));
  const hiddenCount = projects.length + works.length - (open ? 0 : shownProjects.length + shownWorks.length);
  const summary = [projects.length && `${projects.length} proje`, works.length && `${works.length} iş`]
    .filter(Boolean)
    .join(" ve ");

  return (
    <div className={styles.root}>
      <div className={styles.mapCol}>
        <svg
          viewBox={`0 0 ${WORLD_VIEW.w} ${WORLD_VIEW.h}`}
          className={styles.map}
          role="img"
          aria-label="Proje referansı olan ülkeler haritası"
        >
          {worldPaths.map((p) => {
            const on = ISO.has(p.iso);
            return (
              <path
                key={p.iso + p.d.length}
                d={p.d}
                className={styles.land}
                data-on={on || undefined}
                data-sel={p.iso === sel || undefined}
                onClick={on ? () => setSel(p.iso) : undefined}
              >
                {on && <title>{ALL.find((c) => c.iso === p.iso)?.name}</title>}
              </path>
            );
          })}
        </svg>
      </div>

      <div className={styles.side}>
        <div className={styles.regions}>
          {footprint.map((r) => (
            <div key={r.region} className={styles.region}>
              <p className={styles.regionName}>
                {r.region} <span>{r.countries.length}</span>
              </p>
              <ul>
                {r.countries.map((c) => (
                  <li key={c.iso}>
                    <button type="button" aria-pressed={sel === c.iso} onClick={() => setSel(c.iso)}>
                      {c.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.panel} key={sel} aria-live="polite">
        <div className={styles.panelHead}>
          <h3 className={styles.panelTitle}>{country.name}</h3>
          {country.cities && <p className={styles.cities}>{country.cities.join(", ")}</p>}
        </div>
        {shownProjects.length > 0 && (
          <ul className={styles.projects}>
            {shownProjects.map((p) => (
              <li key={p.slug}>
                <Link href={`/projeler/${p.slug}`}>
                  <span>{p.client}</span>
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        )}
        {shownWorks.length > 0 && (
          <>
            {projects.length > 0 && <p className={styles.worksTitle}>Diğer işler</p>}
            <ul className={styles.works}>
              {shownWorks.map((w) => (
                <li key={w.org + w.work}>
                  <span>{w.org}</span>
                  {w.work}
                </li>
              ))}
            </ul>
          </>
        )}
        {hiddenCount > 0 && (
          <button type="button" className={styles.more} onClick={() => setOpenFor(open ? null : sel)} aria-expanded={open}>
            {open ? "Daha az göster" : `Tümünü göster: ${summary}`}
          </button>
        )}
      </div>
    </div>
  );
}
