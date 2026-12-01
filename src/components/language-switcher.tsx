"use client";

import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { LOCALES, LOCALE_COOKIE, LOCALE_INFO, localizePath, parsePath, type Locale } from "@/i18n/config";
import { useLocale, useT } from "@/i18n/client";
import styles from "./language-switcher.module.css";

/**
 * Dil seçici: bayrak ve kısaltma (TR / EN / IT). Seçilen dil çereze yazılır
 * (sonraki ziyaretlerde otomatik dil seçiminin önüne geçer) ve aynı sayfanın
 * o dildeki adresine gidilir. Kök düzen dile göre değiştiği için tam sayfa
 * gezinmesi yapılır. `inline`: mobil menüde üç dil yan yana.
 */
export function LanguageSwitcher({
  inline = false,
  compact = false,
  onOpen,
}: {
  inline?: boolean;
  compact?: boolean;
  onOpen?: () => void;
}) {
  const locale = useLocale();
  const t = useT().lang;
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const choose = (to: Locale) => {
    setOpen(false);
    saveLocale(to);
    if (to === locale) return;
    const { path } = parsePath(pathname);
    window.location.assign(localizePath(path, to) + window.location.search + window.location.hash);
  };

  if (inline) {
    return (
      <div className={styles.inline} role="group" aria-label={t.choose}>
        {LOCALES.map((l) => (
          <button key={l} type="button" className={styles.inlineItem} aria-pressed={l === locale} onClick={() => choose(l)} lang={l}>
            <Flag locale={l} />
            {LOCALE_INFO[l].name}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div ref={root} className={styles.root} data-compact={compact || undefined}>
      <button
        type="button"
        className={styles.trigger}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`${t.label}: ${LOCALE_INFO[locale].name}`}
        onClick={() => {
          if (!open) onOpen?.();
          setOpen((v) => !v);
        }}
      >
        <Flag locale={locale} />
        {!compact && <span className={styles.code}>{LOCALE_INFO[locale].short}</span>}
        <svg className={styles.chevron} viewBox="0 0 10 10" aria-hidden="true">
          <path d="M2 3.75 5 6.75l3-3" />
        </svg>
      </button>
      <ul id={listId} className={styles.menu} role="listbox" aria-label={t.choose} hidden={!open}>
        {LOCALES.map((l) => (
          <li key={l} role="option" aria-selected={l === locale}>
            <button type="button" className={styles.item} onClick={() => choose(l)} lang={l}>
              <Flag locale={l} />
              <span className={styles.name}>{LOCALE_INFO[l].name}</span>
              {l === locale && (
                <svg className={styles.check} viewBox="0 0 20 20" aria-label={t.current}>
                  <path d="m4.5 10.5 3.5 3.5 7.5-8" />
                </svg>
              )}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Seçilen dil bir yıl hatırlanır (middleware otomatik seçimden önce buna bakar) */
function saveLocale(l: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
}

/** Bayraklar: emoji değil (Windows bayrak emojisi göstermez), çizim. İngilizce: Birleşik Krallık. */
function Flag({ locale }: { locale: Locale }) {
  const id = useId().replace(/:/g, "");
  if (locale === "it") {
    return (
      <svg className={styles.flag} viewBox="0 0 30 20" aria-hidden="true">
        <rect width="10" height="20" fill="#009246" />
        <rect x="10" width="10" height="20" fill="#ffffff" />
        <rect x="20" width="10" height="20" fill="#ce2b37" />
      </svg>
    );
  }
  if (locale === "en") {
    return (
      <svg className={styles.flag} viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <clipPath id={`${id}s`}>
          <path d="M0 0v30h60V0z" />
        </clipPath>
        <clipPath id={`${id}t`}>
          <path d="M30 15h30v15zv15H0zH0V0zV0h30z" />
        </clipPath>
        <g clipPath={`url(#${id}s)`}>
          <path d="M0 0v30h60V0z" fill="#012169" />
          <path d="M0 0l60 30m0-30L0 30" stroke="#ffffff" strokeWidth="6" />
          <path d="M0 0l60 30m0-30L0 30" clipPath={`url(#${id}t)`} stroke="#c8102e" strokeWidth="4" />
          <path d="M30 0v30M0 15h60" stroke="#ffffff" strokeWidth="10" />
          <path d="M30 0v30M0 15h60" stroke="#c8102e" strokeWidth="6" />
        </g>
      </svg>
    );
  }
  // Türkiye: hilal ve yıldız (yıldızın bir ucu hilale bakar)
  const cx = 583.3;
  const star = Array.from({ length: 10 }, (_, k) => {
    const r = k % 2 === 0 ? 100 : 38.2;
    const a = Math.PI + (k * Math.PI) / 5;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(400 + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
  return (
    <svg className={styles.flag} viewBox="0 0 1200 800" aria-hidden="true">
      <rect width="1200" height="800" fill="#e30a17" />
      <circle cx="425" cy="400" r="200" fill="#ffffff" />
      <circle cx="475" cy="400" r="160" fill="#e30a17" />
      <polygon points={star} fill="#ffffff" />
    </svg>
  );
}
