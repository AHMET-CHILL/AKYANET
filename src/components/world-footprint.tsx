"use client";

import { Link, useLocale } from "@/i18n/client";
import { countryName, projectsIn } from "@/i18n/data";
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
  const locale = useLocale();
  const localizedProjects = projectsIn(locale);
  const projectBySlug = new Map(localizedProjects.map((project) => [project.slug, project]));
  const ui = locale === "en"
    ? { map: "Map of countries with project references", project: (n: number) => `${n} ${n === 1 ? "project" : "projects"}`, work: (n: number) => `${n} ${n === 1 ? "work" : "works"}`, and: " and ", other: "Other work", less: "Show less", all: (summary: string) => `Show all: ${summary}`, regions: { Türkiye: "Türkiye", Avrupa: "Europe", "Orta Doğu ve Afrika": "Middle East and Africa", Amerika: "Americas" } as Record<string, string> }
    : locale === "it"
      ? { map: "Mappa dei paesi con referenze di progetto", project: (n: number) => `${n} ${n === 1 ? "progetto" : "progetti"}`, work: (n: number) => `${n} ${n === 1 ? "intervento" : "interventi"}`, and: " e ", other: "Altri interventi", less: "Mostra meno", all: (summary: string) => `Mostra tutto: ${summary}`, regions: { Türkiye: "Turchia", Avrupa: "Europa", "Orta Doğu ve Afrika": "Medio Oriente e Africa", Amerika: "Americhe" } as Record<string, string> }
      : { map: "Proje referansı olan ülkeler haritası", project: (n: number) => `${n} proje`, work: (n: number) => `${n} iş`, and: " ve ", other: "Diğer işler", less: "Daha az göster", all: (summary: string) => `Tümünü göster: ${summary}`, regions: {} as Record<string, string> };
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
  const summary = [projects.length && ui.project(projects.length), works.length && ui.work(works.length)]
    .filter(Boolean)
    .join(ui.and);

  return (
    <div className={styles.root}>
      <div className={styles.mapCol}>
        <svg
          viewBox={`0 0 ${WORLD_VIEW.w} ${WORLD_VIEW.h}`}
          className={styles.map}
          role="img"
          aria-label={ui.map}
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
                {on && <title>{countryName(ALL.find((c) => c.iso === p.iso)?.name ?? "", locale)}</title>}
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
                {ui.regions[r.region] ?? r.region} <span>{r.countries.length}</span>
              </p>
              <ul>
                {r.countries.map((c) => (
                  <li key={c.iso}>
                    <button type="button" aria-pressed={sel === c.iso} onClick={() => setSel(c.iso)}>
                      {countryName(c.name, locale)}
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
          <h3 className={styles.panelTitle}>{countryName(country.name, locale)}</h3>
          {country.cities && <p className={styles.cities}>{country.cities.join(", ")}</p>}
        </div>
        {shownProjects.length > 0 && (
          <ul className={styles.projects}>
            {shownProjects.map((p) => (
              <li key={p.slug}>
                <Link href={`/projeler/${p.slug}`}>{projectBySlug.get(p.slug)?.title ?? p.title}</Link>
                <span>{projectBySlug.get(p.slug)?.client ?? p.client}</span>
              </li>
            ))}
          </ul>
        )}
        {shownWorks.length > 0 && (
          <>
            {projects.length > 0 && <p className={styles.worksTitle}>{ui.other}</p>}
            <ul className={styles.works}>
              {shownWorks.map((w) => (
                <li key={w.org + w.work}>
                  <b>{w.work}</b>
                  <span>{w.org}</span>
                </li>
              ))}
            </ul>
          </>
        )}
        {hiddenCount > 0 && (
          <button type="button" className={styles.more} onClick={() => setOpenFor(open ? null : sel)} aria-expanded={open}>
            {open ? ui.less : ui.all(summary)}
          </button>
        )}
      </div>
    </div>
  );
}
