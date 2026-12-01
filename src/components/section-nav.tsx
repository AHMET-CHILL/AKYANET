"use client";

import { useEffect, useRef, useState } from "react";
import { useActiveInView } from "./use-active-in-view";
import styles from "./section-nav.module.css";

/**
 * Sayfa içi menü: menünün altında yapışkan çubuk; o an okunan bölüm Akya
 * mavisi çizgiyle işaretli, tıklayınca o bölüme gider. Dar ekranda yatay kayar.
 */
export function SectionNav({ items, label }: { items: { id: string; label: string }[]; label: string }) {
  const [current, setCurrent] = useState(items[0]?.id);
  const barRef = useRef<HTMLDivElement>(null);
  useActiveInView(barRef, current);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setCurrent(vis[0].target.id);
      },
      { rootMargin: "-140px 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav className={styles.bar} aria-label={label}>
      <div className={styles.inner} ref={barRef}>
        {items.map((i) => (
          <a key={i.id} href={`#${i.id}`} className={styles.link} aria-current={current === i.id || undefined}>
            {i.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
