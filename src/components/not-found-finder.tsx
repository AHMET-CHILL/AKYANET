"use client";

import Link from "next/link";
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
          İstenen adres: <span>{decodeURIComponent(pathname)}</span>
        </p>
      )}

      <label className={styles.label} htmlFor={id}>
        Sitede arayın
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
          placeholder="Örneğin: UPS, termal test, RTÜK"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          autoComplete="off"
        />
      </div>

      <div aria-live="polite">
        {list.length > 0 ? (
          <>
            <h2 className={styles.listTitle}>{searching ? `${found.length} sonuç` : "Bunu mu arıyordunuz?"}</h2>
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
              Bu aramayla eşleşen sayfa yok. Başka bir kelime deneyin ya da aşağıdaki bölümlerden birine gidin.
            </p>
          )
        )}
      </div>
    </div>
  );
}
