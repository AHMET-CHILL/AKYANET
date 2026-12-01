"use client";

import { useEffect, useRef } from "react";
import styles from "./process-steps.module.css";

type Step = { name: string; text: string };

/**
 * Ailenin 5 adımlı süreci: yatay bir hat üzerinde numaralı duraklar.
 * Bölüm ekrana girince (anime.js) hat soldan sağa çizilir, duraklar ve adım
 * metinleri sırayla belirir. Hareket azaltılmışsa doğrudan son hâli görünür.
 */
export function ProcessSteps({ steps }: { steps: Step[] }) {
  const rootRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.dataset.armed = "";
    let anims: { revert(): unknown }[] = [];
    let disposed = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        import("animejs").then(({ animate, stagger }) => {
          if (disposed) return;
          const line = root.querySelector<HTMLElement>("[data-line]");
          const nodes = root.querySelectorAll<HTMLElement>("[data-node]");
          const texts = root.querySelectorAll<HTMLElement>("[data-text]");
          // Geniş ekranda hat yatay, dar ekranda dikey çizilir
          const vertical = window.matchMedia("(max-width: 900px)").matches;
          anims = [
            animate(line!, { ...(vertical ? { scaleY: [0, 1] } : { scaleX: [0, 1] }), duration: 1400, ease: "inOutQuart" }),
            animate(nodes, {
              opacity: [0, 1],
              scale: [0.5, 1],
              duration: 500,
              delay: stagger(220, { start: 150 }),
              ease: "outBack",
            }),
            animate(texts, {
              opacity: [0, 1],
              translateY: [12, 0],
              duration: 600,
              delay: stagger(220, { start: 250 }),
              ease: "outCubic",
            }),
          ];
        });
      },
      // Telefonda liste ekrandan uzun: oran (threshold) yerine liste ekranın alt
      // kısmına girer girmez başlar; yoksa uzun boşluk görünür ya da hiç açılmaz
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(root);
    return () => {
      disposed = true;
      io.disconnect();
      anims.forEach((a) => a.revert());
    };
  }, []);

  return (
    <ol className={styles.steps} ref={rootRef} style={{ "--count": steps.length } as React.CSSProperties}>
      <span className={styles.line} data-line aria-hidden="true" />
      {steps.map((s, i) => (
        <li key={s.name} className={styles.step}>
          <span className={styles.node} data-node aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div data-text>
            <h3 className={styles.name}>{s.name}</h3>
            <p className={styles.text}>{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
