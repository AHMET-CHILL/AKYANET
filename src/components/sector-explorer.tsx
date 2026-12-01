"use client";

import { Link, useLocale } from "@/i18n/client";
import { pageUi } from "@/i18n/ui";
import { useRef, useState } from "react";
import { SectorSolutions, type SectorSolution } from "./sector-solutions";
import styles from "./sector-explorer.module.css";

export type ExplorerSector = {
  slug: string;
  name: string;
  lead: string;
  solutions: SectorSolution[];
  highlights: { title: string; href: string }[];
  projects: string[];
};
export type ExplorerGroup = { title: string; sectors: ExplorerSector[] };

/**
 * Sektör seçici: solda 8 sektör (üç grup, hep görünür), sağda seçili sektörde
 * sunulan çözümler ve özet. Fare satırın üzerinde kısa bir an durunca, tıklayınca
 * veya klavyeyle odaklanınca seçilir. Dar ekranda sektörler yatay kayan bir şerit.
 */
export function SectorExplorer({ groups }: { groups: ExplorerGroup[] }) {
  const locale = useLocale();
  const t = pageUi[locale].sectorExplorer;
  const all = groups.flatMap((g) => g.sectors);
  const [cur, setCur] = useState(all[0].slug);
  const timer = useRef<number | undefined>(undefined);
  const sector = all.find((s) => s.slug === cur)!;

  const soon = (slug: string) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCur(slug), 120);
  };
  const cancel = () => window.clearTimeout(timer.current);

  return (
    <div className={styles.root}>
      <div className={styles.picker} role="group" aria-label={t.choose}>
        {groups.map((g) => (
          <div key={g.title} className={styles.group}>
            <p className={styles.groupName}>{g.title}</p>
            <ul>
              {g.sectors.map((s) => (
                <li key={s.slug}>
                  <button
                    type="button"
                    className={styles.sector}
                    aria-pressed={cur === s.slug}
                    aria-controls="sektor-ozet"
                    onClick={() => setCur(s.slug)}
                    onFocus={() => setCur(s.slug)}
                    onPointerEnter={soon(s.slug)}
                    onPointerLeave={cancel}
                  >
                    {s.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className={styles.detail}>
        <SectorSolutions sector={sector.name} items={sector.solutions} />

        <div id="sektor-ozet" className={styles.summary} key={sector.slug} aria-live="polite">
          <div className={styles.summaryMain}>
            <h2 className={styles.name}>{sector.name}</h2>
            <p className={styles.lead}>{sector.lead}</p>
            <Link href={`/sektorler/${sector.slug}`} className={styles.go}>
              {t.go(sector.name)}
            </Link>
          </div>
          <div className={styles.summarySide}>
            <p className={styles.sideTitle}>{t.highlights}</p>
            <ul className={styles.highlights}>
              {sector.highlights.map((h) => (
                <li key={h.href}>
                  <Link href={h.href}>{h.title}</Link>
                </li>
              ))}
            </ul>
            {sector.projects.length > 0 && (
              <>
                <p className={styles.sideTitle}>{t.field}</p>
                <p className={styles.projects}>{sector.projects.join(", ")}</p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
