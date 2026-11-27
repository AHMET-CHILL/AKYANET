"use client";

import { useEffect, useState } from "react";
import { SCOPE_ACTIVE, SCOPE_SELECT } from "./hero-model";
import styles from "./scope-tabs.module.css";

type Item = { title: string; text: string; points: string[] };

/**
 * Hizmet kapsamı: solda başlıklar sekme gibi, sağda seçili başlığın açıklaması
 * ve maddeleri. Klavyede yukarı/aşağı okla sekmeler arasında gezilir.
 */
export function ScopeTabs({ items, id }: { items: Item[]; id: string }) {
  const [active, setActive] = useState(0);
  const it = items[active];

  // Hero'daki etikete tıklanınca o sekme açılır; sekme değişince hero'daki çizgi yanar
  useEffect(() => {
    const on = (e: Event) => setActive((e as CustomEvent<number>).detail);
    window.addEventListener(SCOPE_SELECT, on);
    return () => window.removeEventListener(SCOPE_SELECT, on);
  }, []);
  useEffect(() => {
    window.dispatchEvent(new CustomEvent(SCOPE_ACTIVE, { detail: active }));
  }, [active]);

  const onKey = (e: React.KeyboardEvent) => {
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (active + d + items.length) % items.length;
    setActive(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  };

  return (
    <div className={styles.tabs}>
      <div role="tablist" aria-orientation="vertical" className={styles.list} onKeyDown={onKey}>
        {items.map((x, i) => (
          <button
            key={x.title}
            id={`${id}-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls={`${id}-panel`}
            tabIndex={i === active ? 0 : -1}
            className={styles.tab}
            onClick={() => setActive(i)}
          >
            {x.title}
          </button>
        ))}
      </div>

      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${active}`} className={styles.panel} key={active}>
        <h3 className={styles.panelTitle}>{it.title}</h3>
        <p className={styles.text}>{it.text}</p>
        {it.points.length > 0 && (
          <ul className={styles.points}>
            {it.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
