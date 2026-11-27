"use client";

import { useEffect, useRef } from "react";
import { orgChart } from "@/lib/about";
import styles from "./org-chart.module.css";

/**
 * Organizasyon şeması: canlıdaki görselin kutuları, okunaklı HTML olarak.
 * Üstte CEO; altında altı direktörlük sütun hâlinde, her birinin ekipleri ve
 * işleri. Dar ekranda direktörlükler alt alta ve kapalı başlar, dokununca açılır.
 */
export function OrgChart() {
  const ref = useRef<HTMLDivElement>(null);
  // Telefonda direktörlükler kapalı başlar (sayfa çok uzamasın); geniş ekranda hepsi açık
  useEffect(() => {
    if (!window.matchMedia("(max-width: 640px)").matches) return;
    ref.current?.querySelectorAll("details").forEach((d) => (d.open = false));
  }, []);

  return (
    <div className={styles.chart} ref={ref}>
      <div className={styles.top}>{orgChart.top}</div>
      <ol className={styles.directors}>
        {orgChart.directors.map((d) => (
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
              </div>
            </details>
          </li>
        ))}
      </ol>
    </div>
  );
}
