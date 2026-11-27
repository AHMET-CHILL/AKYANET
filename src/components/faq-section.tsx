"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { wings } from "@/lib/butterfly";
import { faqTopics, faqs } from "@/lib/faq";
import { fold } from "@/lib/text";
import styles from "./faq-section.module.css";

/** Eşleşen kısmı işaretler */
function Hl({ text, q }: { text: string; q: string }) {
  if (!q) return <>{text}</>;
  const i = fold(text).indexOf(fold(q));
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark className={styles.hl}>{text.slice(i, i + q.length)}</mark>
      {text.slice(i + q.length)}
    </>
  );
}

/**
 * Sık sorulan sorular: ziyaretçi kendi sorusunu bulur. Üstte arama (yazdıkça
 * sorular ve cevaplar süzülür, eşleşen kelime işaretlenir); altında dört konu
 * paneli, "Biz kimiz" kartlarıyla aynı kesik köşeli biçimde. Soruya tıklayınca
 * cevap panelin içinde açılır. Bölüme girince paneller sırayla gelir; kaydırmaya
 * bağlı değil.
 */
export function FaqSection() {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const query = q.trim();
  const hits = faqs.map((f, i) => ({ ...f, i })).filter((f) => !query || fold(f.q + " " + f.a).includes(fold(query)));

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    grid.dataset.armed = "";
    let live = true;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        import("animejs").then(({ animate, stagger }) => {
          if (!live) return;
          delete grid.dataset.armed;
          animate(grid.querySelectorAll("[data-panel]"), { opacity: [0, 1], translateY: [28, 0], duration: 700, delay: stagger(90), ease: "outCubic" });
        });
      },
      { threshold: 0.2 },
    );
    io.observe(grid);
    return () => {
      live = false;
      io.disconnect();
    };
  }, []);

  return (
    <section className={styles.section} aria-labelledby="sss-baslik">
      <header className={styles.head}>
        <div>
          <h2 id="sss-baslik" className={styles.title}>
            Sık sorulan sorular
          </h2>
          <p className={styles.lead}>
            Sorunuzun cevabı burada yoksa{" "}
            <Link href="/iletisim" className={styles.ask}>
              bize doğrudan yazın
            </Link>
            .
          </p>
        </div>
        <label className={styles.search}>
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="9" cy="9" r="5.5" />
            <path d="m13.2 13.2 3.6 3.6" />
          </svg>
          <span className={styles.srOnly}>Sorularda ara</span>
          <input
            type="search"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setOpen(null);
            }}
            placeholder="Sorunuzu yazın, örneğin DCIM"
            className={styles.input}
          />
        </label>
      </header>

      <div className={styles.grid} ref={gridRef}>
        {faqTopics.map((t, ti) => {
          const items = hits.filter((f) => f.topic === t);
          return (
            <section
              key={t}
              className={styles.panel}
              data-panel
              data-empty={items.length === 0 || undefined}
              style={{ "--accent": wings[ti].accent } as React.CSSProperties}
              aria-labelledby={`sss-konu-${ti}`}
            >
              <span className={styles.edge} aria-hidden="true" />
              <h3 id={`sss-konu-${ti}`} className={styles.topic}>
                {t}
                <span className={styles.count}>{items.length}</span>
              </h3>
              <ul className={styles.list}>
                {items.map((f) => {
                  const isOpen = open === f.i;
                  return (
                    <li key={f.i} className={styles.item} data-open={isOpen || undefined}>
                      <button
                        type="button"
                        className={styles.q}
                        aria-expanded={isOpen}
                        aria-controls={`sss-${f.i}`}
                        onClick={() => setOpen(isOpen ? null : f.i)}
                      >
                        <span className={styles.qText}>
                          <Hl text={f.q} q={query} />
                        </span>
                        <span className={styles.icon} aria-hidden="true" />
                      </button>
                      <div id={`sss-${f.i}`} className={styles.a} role="region" aria-label={f.q}>
                        <div className={styles.aInner}>
                          <p>
                            <Hl text={f.a} q={query} />
                          </p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
              {items.length === 0 && <p className={styles.none}>Bu konuda eşleşen soru yok.</p>}
            </section>
          );
        })}
      </div>

      {query && hits.length === 0 && (
        <p className={styles.empty} role="status">
          “{query}” için soru bulamadık.{" "}
          <Link href="/iletisim" className={styles.ask}>
            Sorunuzu bize iletin
          </Link>
          .
        </p>
      )}
    </section>
  );
}
