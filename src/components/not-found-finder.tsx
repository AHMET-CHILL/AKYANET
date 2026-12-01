"use client";

import { Link, useLocale } from "@/i18n/client";
import { usePathname } from "next/navigation";
import { useId, useState } from "react";
import type { SitePage } from "@/lib/site-index";
import { queryWords, rankPages } from "@/lib/search";
import styles from "./not-found-finder.module.css";

const pathWords = (s: string) => queryWords(decodeURIComponent(s)).filter((w) => w.length >= 3);

/**
 * 404 sayfasının akıllı kısmı: istenen adresten tahmin edilen sayfalar
 * ("Bunu mu arıyordunuz?") ve sitenin tamamında arama.
 */
export function NotFoundFinder({ pages }: { pages: SitePage[] }) {
  const locale = useLocale();
  const t = {
    tr: { requested: "İstenen adres", search: "Sitede arayın", placeholder: "Örneğin: UPS, termal test, RTÜK", results: (n: number) => `${n} sonuç`, guess: "Bunu mu arıyordunuz?", empty: "Bu aramayla eşleşen sayfa yok. Başka bir kelime deneyin ya da aşağıdaki bölümlerden birine gidin." },
    en: { requested: "Requested address", search: "Search the site", placeholder: "For example: UPS, thermal testing, DCIM", results: (n: number) => `${n} results`, guess: "Were you looking for this?", empty: "No page matches this search. Try another term or choose one of the sections below." },
    it: { requested: "Indirizzo richiesto", search: "Cerca nel sito", placeholder: "Ad esempio: UPS, test termici, DCIM", results: (n: number) => `${n} risultati`, guess: "Cercavate questo?", empty: "Nessuna pagina corrisponde alla ricerca. Provate un altro termine o scegliete una delle sezioni qui sotto." },
  }[locale];
  const pathname = usePathname();
  const [q, setQ] = useState("");
  const id = useId();
  const guessed = rankPages(pages, pathWords(pathname ?? ""), { limit: 6, loose: true });
  const found = rankPages(pages, queryWords(q), { limit: 6 });
  const searching = q.trim().length > 0;
  const list = searching ? found : guessed;

  return (
    <div className={styles.root}>
      {pathname && pathname !== "/" && (
        <p className={styles.asked}>
          {t.requested}: <span>{decodeURIComponent(pathname)}</span>
        </p>
      )}

      <label className={styles.label} htmlFor={id}>
        {t.search}
      </label>
      <div className={styles.search}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4.5 4.5" />
        </svg>
        <input
          id={id}
          type="search"
          className={styles.input}
          placeholder={t.placeholder}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          autoComplete="off"
        />
      </div>

      <div aria-live="polite">
        {list.length > 0 ? (
          <>
            <h2 className={styles.listTitle}>{searching ? t.results(found.length) : t.guess}</h2>
            <ul className={styles.list}>
              {list.map((p) => (
                <li key={p.path}>
                  <Link href={p.path}>{p.title}</Link>
                  <span className={styles.section}>{p.section}</span>
                  <span className={styles.desc}>{p.description}</span>
                </li>
              ))}
            </ul>
          </>
        ) : (
          searching && (
            <p className={styles.empty}>
              {t.empty}
            </p>
          )
        )}
      </div>
    </div>
  );
}
