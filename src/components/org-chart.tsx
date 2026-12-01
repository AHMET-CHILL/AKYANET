"use client";

import { useEffect, useRef } from "react";
import type { orgChart as OrgChartData } from "@/lib/about";
import { Link } from "@/i18n/client";
import styles from "./org-chart.module.css";

/**
 * Organizasyon şeması: canlıdaki görselin kutuları, okunaklı HTML olarak.
 * Üstte CEO; altında altı direktörlük sütun hâlinde, her birinin ekipleri ve
 * işleri. Dar ekranda direktörlükler alt alta ve kapalı başlar, dokununca açılır.
 */
export function OrgChart({
  chart,
  teamLabel,
  applyLabel,
}: {
  chart: typeof OrgChartData;
  teamLabel: string;
  applyLabel: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Telefonda direktörlükler kapalı başlar (sayfa çok uzamasın); geniş ekranda hepsi açık
  useEffect(() => {
    if (!window.matchMedia("(max-width: 640px)").matches) return;
    ref.current?.querySelectorAll("details").forEach((d) => (d.open = false));
  }, []);

  return (
    <div className={styles.chart} ref={ref}>
      <div className={styles.top}>{chart.top}</div>
      <ol className={styles.directors}>
        {chart.directors.map((d) => (
          <li key={d.code} className={styles.director}>
            <details className={styles.details} open>
              <summary className={styles.head}>
                <span className={styles.code}>{d.code}</span>
                <span className={styles.title}>{d.title}</span>
              </summary>
              <div className={styles.units}>
                {d.units.map((u) => (
                  <div key={u.name || d.code} className={styles.unit}>
                    {u.name && <p className={styles.unitName}>{u.name}</p>}
                    <ul>
                      {u.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </div>
                ))}
                {d.code === "CSO" && (
                  <Link href="/iletisim/is-gelistirme-ekibi" className={styles.action}>
                    {teamLabel}
                  </Link>
                )}
                {d.code === "CHRO" && (
                  <Link href="/iletisim/genel-basvuru" className={styles.action}>
                    {applyLabel}
                  </Link>
                )}
              </div>
            </details>
          </li>
        ))}
      </ol>
    </div>
  );
}
