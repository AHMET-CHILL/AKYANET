"use client";

import { Link, useLocale } from "@/i18n/client";
import { homeTx } from "@/i18n/home";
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
  const locale = useLocale();
  const translated = locale === "tr" ? null : homeTx[locale];
  const topics = translated?.faqTopics ?? faqTopics;
  const questions = translated
    ? translated.faqs.map((faq, i) => ({
        ...faq,
        topic: translated.faqTopics[faqTopics.indexOf(faqs[i].topic as (typeof faqTopics)[number])],
      }))
    : faqs;
  const ui =
    locale === "en"
      ? {
          title: "Frequently asked questions",
          lead: "If your question is not answered here,",
          write: "write to us directly",
          search: "Search questions",
          placeholder: "Type your question, for example DCIM",
          none: "No matching questions in this topic.",
          noQuestion: (query: string) => `We couldn't find a question for “${query}”.`,
          send: "Send us your question",
        }
      : locale === "it"
        ? {
            title: "Domande frequenti",
            lead: "Se qui non trovate la risposta,",
            write: "scriveteci direttamente",
            search: "Cerca nelle domande",
            placeholder: "Scrivete la vostra domanda, ad esempio DCIM",
            none: "Nessuna domanda corrispondente in questo argomento.",
            noQuestion: (query: string) => `Non abbiamo trovato una domanda per “${query}”.`,
            send: "Inviateci la vostra domanda",
          }
        : {
            title: "Sık sorulan sorular",
            lead: "Sorunuzun cevabı burada yoksa",
            write: "bize doğrudan yazın",
            search: "Sorularda ara",
            placeholder: "Sorunuzu yazın, örneğin DCIM",
            none: "Bu konuda eşleşen soru yok.",
            noQuestion: (query: string) => `“${query}” için soru bulamadık.`,
            send: "Sorunuzu bize iletin",
          };
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const query = q.trim();
  const hits = questions.map((f, i) => ({ ...f, i })).filter((f) => !query || fold(f.q + " " + f.a).includes(fold(query)));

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
          animate(grid.querySelectorAll("[data-panel]"), {
            opacity: [0, 1],
            translateY: [28, 0],
            duration: 700,
            delay: stagger(90),
            ease: "outCubic",
          });
        });
      },
      // Telefonda paneller alt alta ve uzun: oran yerine ekrana girer girmez
      { rootMargin: "0px 0px -15% 0px" },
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
            {ui.title}
          </h2>
          <p className={styles.lead}>
            {ui.lead}{" "}
            <Link href="/iletisim" className={styles.ask}>
              {ui.write}
            </Link>
            .
          </p>
        </div>
        <label className={styles.search}>
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="9" cy="9" r="5.5" />
            <path d="m13.2 13.2 3.6 3.6" />
          </svg>
          <span className={styles.srOnly}>{ui.search}</span>
          <input
            type="search"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setOpen(null);
            }}
            placeholder={ui.placeholder}
            className={styles.input}
          />
        </label>
      </header>

      <div className={styles.grid} ref={gridRef}>
        {topics.map((t, ti) => {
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
              {items.length === 0 && <p className={styles.none}>{ui.none}</p>}
            </section>
          );
        })}
      </div>

      {query && hits.length === 0 && (
        <p className={styles.empty} role="status">
          {ui.noQuestion(query)}{" "}
          <Link href="/iletisim" className={styles.ask}>
            {ui.send}
          </Link>
          .
        </p>
      )}
    </section>
  );
}
