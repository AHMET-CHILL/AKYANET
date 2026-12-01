"use client";

import { Link, useLocale } from "@/i18n/client";
import { useEffect, useRef, useState } from "react";
import { ANKARA, type GlobalItem, globalCountries } from "@/lib/global";
import { worldPaths } from "@/lib/world-map";
import styles from "./global-hero.module.css";

/** Haritanın görünen kısmı: ABD'den Umman'a, proje yapılan bütün ülkeler */
const VB = { x: 40, y: 88, w: 925, h: 260 };
const STEP_MS = 3600;
const ACTIVE = new Set(globalCountries.map((c) => c.iso));

/** Ankara'dan ülkeye yay */
const arc = (x: number, y: number) => {
  const lift = Math.hypot(x - ANKARA.x, y - ANKARA.y) * 0.32;
  const mx = (ANKARA.x + x) / 2;
  const my = (ANKARA.y + y) / 2 - lift;
  return `M${ANKARA.x.toFixed(1)} ${ANKARA.y.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
};

/**
 * AKYA Global'in açılış çerçevesi (ana sayfadaki kart buraya büyür). Üstte
 * başlık ve rakamlar, ortada tam genişlikte harita: Ankara'dan bütün ülkelere yaylar, sonra
 * işler arasında dönen bir tur. Turdaki iş haritanın üstünde değil, hemen
 * altındaki şeritte yazar; harita hiçbir zaman örtülmez. Fare çerçevedeyken
 * tur durur, oklarla elle gezilir. Hareket azaltılmışsa tur kendiliğinden dönmez.
 */
export function GlobalHero({ items, children }: { items: GlobalItem[]; children: React.ReactNode }) {
  const locale = useLocale();
  const nav = locale === "tr" ? ["Önceki iş", "Sonraki iş"] : locale === "en" ? ["Previous project", "Next project"] : ["Progetto precedente", "Progetto successivo"];
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const it = items[i];

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const frame = frameRef.current;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (frame) io.observe(frame);
    const id = window.setInterval(() => {
      if (visible && !document.hidden) setI((v) => (v + 1) % items.length);
    }, STEP_MS);
    return () => {
      window.clearInterval(id);
      io.disconnect();
    };
  }, [paused, items.length]);

  const go = (d: number) => setI((v) => (v + d + items.length) % items.length);
  const where = [it.place, it.countries.map((c) => c.name).join(", ")].filter(Boolean).join(", ");
  const hot = new Set(it.countries.map((c) => c.iso));

  return (
    <section className={styles.hero} aria-label="AKYA Global">
      <div
        ref={frameRef}
        className={styles.frame}
        onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
        onPointerLeave={() => setPaused(false)}
      >
        <div className={styles.content}>{children}</div>

        <div className={styles.mapCol}>
          <svg
            viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`}
            className={styles.map}
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
          >
            {worldPaths.map((p) => (
              <path
                key={p.iso + p.d.length}
                d={p.d}
                className={styles.land}
                data-on={ACTIVE.has(p.iso) || undefined}
                data-hot={hot.has(p.iso) || undefined}
                data-tr={p.iso === "TUR" || undefined}
              />
            ))}
            {globalCountries.map((c, k) => {
              const on = hot.has(c.iso);
              return (
                <g key={c.iso} className={styles.route} data-on={on || undefined} style={{ "--k": k } as React.CSSProperties}>
                  <path d={arc(c.x, c.y)} pathLength={1} className={styles.arc} />
                  {on && <path key={`${it.key}-${c.iso}`} d={arc(c.x, c.y)} pathLength={1} className={styles.flight} />}
                  <circle cx={c.x} cy={c.y} r={2.6} className={styles.dot} />
                  {on && <circle key={`p-${it.key}-${c.iso}`} cx={c.x} cy={c.y} r={3} className={styles.pulse} />}
                </g>
              );
            })}
            <circle cx={ANKARA.x} cy={ANKARA.y} r={3} className={styles.homePulse} />
            <circle cx={ANKARA.x} cy={ANKARA.y} r={3.6} className={styles.home} />
          </svg>

          {/* Turdaki iş: haritanın altında sabit şerit */}
          <div className={styles.now}>
            <div key={it.key} className={styles.nowText} aria-live="polite">
              <span className={styles.nowWhere}>{where}</span>
              {it.href ? (
                <Link href={it.href} className={styles.nowTitle}>
                  {it.title}
                </Link>
              ) : (
                <span className={styles.nowTitle}>{it.title}</span>
              )}
              <span className={styles.nowClient}>{it.client}</span>
            </div>
            <div className={styles.tour}>
              <button type="button" onClick={() => go(-1)} aria-label={nav[0]}>
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M12.5 4.5 7 10l5.5 5.5" />
                </svg>
              </button>
              <span className={styles.count}>
                {i + 1} / {items.length}
              </span>
              <button type="button" onClick={() => go(1)} aria-label={nav[1]}>
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M7.5 4.5 13 10l-5.5 5.5" />
                </svg>
              </button>
            </div>
            <span className={styles.progress} key={`${i}-${paused}`} data-paused={paused || undefined} />
          </div>
        </div>
      </div>
    </section>
  );
}
