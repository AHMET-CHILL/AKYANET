"use client";

import Image from "next/image";
import { Link, useLocale } from "@/i18n/client";
import { pageUi } from "@/i18n/ui";
import { useEffect, useRef, useState } from "react";
import type { SubGroup } from "@/lib/solution-menu";
import { fold } from "@/lib/text";
import styles from "./solutions-directory.module.css";
import { useActiveInView } from "./use-active-in-view";

export type DirectoryFamily = {
  slug: string;
  name: string;
  summary: string;
  image: string;
  count: number;
  subGroups: SubGroup[];
};
export type DirectoryGroup = {
  id: string;
  title: string;
  families: DirectoryFamily[];
};

/** Grupların ince çizgi rengi (kelebek kanatlarının renkleri) */
const ACCENTS = ["#1d43c4", "#13889f", "#22356e"];

/** Tanımda eşleşen kelimenin çevresi */
function excerpt(text: string, q: string) {
  const i = fold(text).indexOf(fold(q));
  if (i < 0) return text;
  const a = Math.max(0, text.lastIndexOf(" ", Math.max(0, i - 40)));
  const b = text.indexOf(" ", Math.min(text.length, i + q.length + 50));
  return (a > 0 ? "…" : "") + text.slice(a, b < 0 ? undefined : b).trim() + (b > 0 ? "…" : "");
}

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
 * Çözüm alanları dizini. Başlık ve arama; altında üç grup, her alan bir satır:
 * saha fotoğrafı, ad ve tanım, gruplu alt çözümler (her biri kendi sayfasına).
 * Arama 61 başlıkta ve tanımlarında arar: eşleşmeyen alanlar gizlenir, eşleşen
 * alanlarda eşleşmeyen alt çözümler soluklaşır. Yapışkan grup çubuğu o an
 * okunan grubu gösterir. Dar ekranda alt çözümler düğmeyle açılır.
 */
export function SolutionsDirectory({
  groups,
  title,
  lead,
  total,
}: {
  groups: DirectoryGroup[];
  title: string;
  lead: string;
  total: number;
}) {
  const locale = useLocale();
  const t = pageUi[locale].solutionsDirectory;
  const [q, setQ] = useState("");
  const [current, setCurrent] = useState(groups[0].id);
  const [opened, setOpened] = useState<Record<string, boolean>>({});
  const listRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  useActiveInView(barRef, current);
  const query = q.trim();
  const fq = fold(query);
  const hit = (s?: string) => !!s && fold(s).includes(fq);

  // Alan ve alt çözüm eşleşmeleri
  const view = groups
    .map((g) => ({
      ...g,
      families: g.families
        .map((f) => {
          const famHit = !query || hit(f.name) || hit(f.summary);
          const subHits = new Set(
            f.subGroups.flatMap((sg) => sg.subs.filter((s) => query && (hit(s.title) || hit(s.text))).map((s) => s.slug)),
          );
          return { ...f, famHit, subHits, show: famHit || subHits.size > 0 };
        })
        .filter((f) => f.show),
    }))
    .filter((g) => g.families.length > 0);
  const hitCount = query
    ? view.reduce((n, g) => n + g.families.reduce((m, f) => m + (f.famHit ? 1 : 0) + f.subHits.size, 0), 0)
    : 0;

  // O an okunan grup
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setCurrent((vis[0].target as HTMLElement).id);
      },
      { rootMargin: "-140px 0px -55% 0px" },
    );
    list.querySelectorAll("[data-group]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [query]);

  return (
    <>
      <section className={styles.head} aria-labelledby="cozumler-baslik">
        <div>
          <h1 id="cozumler-baslik" className={styles.title}>
            {title}
          </h1>
          <p className={styles.lead}>{lead}</p>
        </div>
        <div className={styles.searchWrap}>
          <label className={styles.search}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <circle cx="9" cy="9" r="5.5" />
              <path d="m13.2 13.2 3.6 3.6" />
            </svg>
            <span className={styles.srOnly}>{t.searchLabel}</span>
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t.placeholder}
              className={styles.input}
            />
          </label>
          <p className={styles.count} role="status">
            {query
              ? hitCount
                ? t.results(hitCount)
                : t.noResults
              : t.totals(
                  groups.reduce((n, g) => n + g.families.length, 0),
                  total,
                )}
          </p>
        </div>
      </section>

      <nav className={styles.bar} aria-label={t.groups}>
        <div className={styles.barInner} ref={barRef}>
          {groups.map((g, i) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              className={styles.barLink}
              aria-current={(view.some((v) => v.id === current) ? current === g.id : view[0]?.id === g.id) || undefined}
              data-empty={(query && !view.some((v) => v.id === g.id)) || undefined}
              style={{ "--accent": ACCENTS[i] } as React.CSSProperties}
            >
              {g.title}
            </a>
          ))}
        </div>
      </nav>

      <div className={styles.list} ref={listRef}>
        {view.map((g) => {
          const gi = groups.findIndex((x) => x.id === g.id);
          return (
            <section
              key={g.id}
              id={g.id}
              data-group
              className={styles.group}
              style={{ "--accent": ACCENTS[gi] } as React.CSSProperties}
              aria-labelledby={`${g.id}-baslik`}
            >
              <h2 id={`${g.id}-baslik`} className={styles.groupTitle}>
                {g.title}
              </h2>
              {g.families.map((f) => {
                const open = !!query || !!opened[f.slug];
                return (
                  <article key={f.slug} className={styles.family}>
                    <Link href={`/cozumler/${f.slug}`} className={styles.photo} tabIndex={-1} aria-hidden="true">
                      <Image src={f.image} alt="" fill sizes="(max-width: 900px) 100vw, 220px" />
                    </Link>
                    <div className={styles.about}>
                      <h3 className={styles.name}>
                        <Link href={`/cozumler/${f.slug}`}>
                          <Hl text={f.name} q={query} />
                        </Link>
                      </h3>
                      <p className={styles.summary}>
                        <Hl text={f.summary} q={query} />
                      </p>
                      <p className={styles.meta}>
                        <Link href={`/cozumler/${f.slug}`} className={styles.go}>
                          {pageUi[locale].sectorExplorer.go(f.name)}
                        </Link>
                        <span>{t.show(f.count)}</span>
                      </p>
                      <button
                        type="button"
                        className={styles.toggle}
                        aria-expanded={open}
                        aria-controls={`${f.slug}-alt`}
                        onClick={() => setOpened((o) => ({ ...o, [f.slug]: !o[f.slug] }))}
                      >
                        {open ? t.hide : t.show(f.count)}
                      </button>
                    </div>
                    <div
                      id={`${f.slug}-alt`}
                      className={styles.subs}
                      data-open={open || undefined}
                      data-single={f.subGroups.length === 1 || undefined}
                    >
                      {f.subGroups.map((sg) => (
                        <div key={sg.title ?? "tek"} className={styles.subGroup}>
                          {sg.title && <p className={styles.subGroupTitle}>{sg.title}</p>}
                          <ul>
                            {sg.subs.map((s) => (
                              <li key={s.slug} data-dim={(query && !f.famHit && !f.subHits.has(s.slug)) || undefined}>
                                <Link href={`/cozumler/${f.slug}/${s.slug}`}>
                                  <Hl text={s.title} q={query} />
                                </Link>
                                {/* Kelime başlıkta değil tanımda geçiyorsa: neden eşleştiği görünsün */}
                                {query && f.subHits.has(s.slug) && !hit(s.title) && s.text && (
                                  <span className={styles.snippet}>
                                    <Hl text={excerpt(s.text, query)} q={query} />
                                  </span>
                                )}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </article>
                );
              })}
            </section>
          );
        })}

        {query && view.length === 0 && (
          <p className={styles.empty}>
            {t.empty(query)} <Link href="/iletisim">{t.write}</Link>, {t.together}
          </p>
        )}
      </div>
    </>
  );
}
