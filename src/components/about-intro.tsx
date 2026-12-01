"use client";

import Image from "next/image";
import { Link, useLocale, useT } from "@/i18n/client";
import { familiesIn } from "@/i18n/data";
import { homeTx } from "@/i18n/home";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { about, pillars, stats, type Pillar } from "@/lib/about";
import { BUTTERFLY_VIEW, wingBox, wingClip, wings } from "@/lib/butterfly";
import styles from "./about-intro.module.css";

const DESKTOP = "(min-width: 901px)";
const JOURNEY = 1.2; // sabit kalınan kaydırma (ekran yüksekliği birimi)

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const span = (v: number, [a, b]: number[]) => clamp01((v - a) / (b - a));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Kartın kelebeğe (merkeze) bakan köşesi: 0 sol üst kart → sağ alt köşe … */
const CORNERS = ["100% 100%", "0% 100%", "100% 0%", "0% 0%"] as const;

function subscribe(cb: () => void) {
  const mq = window.matchMedia(DESKTOP);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/**
 * Biz kimiz (ana sayfa, hero'dan sonra). Akya kelebeğinin dört kanadı dört
 * yetkinlik: bölüme girince sağda büyük kelebek durur; kaydırdıkça kanatlar
 * gövdeden ayrılıp dört köşeye açılır ve her biri vardığı yerde köşesi kesik
 * bir karta dönüşür (kart, kesik köşesinden açılır). Dört kartın kesik köşeleri
 * ortada bir boşluk bırakır; orada küçük Akya kelebeği belirir. Solda başlık,
 * altında canlı sitedeki dört gösterge sayarak gelir.
 * Dar ekranda sabitleme yok: kartlar ekrana girdikçe sırayla gelir.
 */
export function AboutIntro() {
  const locale = useLocale();
  const nav = useT().nav;
  const translated = locale === "tr" ? null : homeTx[locale];
  const aboutCopy = translated?.about ?? about;
  const shownPillars = pillars.map((pillar, i) => ({
    ...pillar,
    name: translated?.pillars[i]?.name ?? pillar.name,
    text: translated?.pillars[i]?.text ?? pillar.text,
  }));
  const shownStats = stats.map((stat, i) => ({ ...stat, label: translated?.stats[i] ?? stat.label }));
  const families = familiesIn(locale);
  const desktop = useSyncExternalStore(subscribe, () => window.matchMedia(DESKTOP).matches, () => false);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const wingRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const markRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDListElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!desktop || !section || !stage) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wingEls = wingRefs.current;
    const cards = cardRefs.current;
    let raf = 0;
    let shown = -1;
    let counted = false;

    const frame = () => {
      raf = 0;
      const raw = reduce ? 1 : clamp01(-section.getBoundingClientRect().top / (window.innerHeight * JOURNEY));
      shown = shown < 0 || reduce ? raw : shown + (raw - shown) * 0.16;
      if (Math.abs(raw - shown) < 0.0005) shown = raw;
      const u = shown;
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      // Kelebek sahnenin ortasında, sığacak en büyük boyda
      const bw = Math.min(W * 0.94, (H * 0.8 * BUTTERFLY_VIEW.w) / BUTTERFLY_VIEW.h);
      const k = bw / BUTTERFLY_VIEW.w;
      const bx = (W - bw) / 2;
      const by = (H - BUTTERFLY_VIEW.h * k) / 2;
      const move = ease(span(u, [0.1, 0.6]));
      const fade = span(u, [0.4, 0.6]);

      wings.forEach((w, i) => {
        const el = wingEls[i];
        const card = cards[i];
        if (!el || !card) return;
        // Parça logonun tamamı boyunda durur, yalnız kendi kanadı görünür (clip-path);
        // hareket ve büyüme kanadın kendi kutusunun ortasına göre
        const b = wingBox(w);
        el.style.left = `${bx}px`;
        el.style.top = `${by}px`;
        el.style.width = `${bw}px`;
        el.style.height = `${BUTTERFLY_VIEW.h * k}px`;
        el.style.transformOrigin = `${(b.x + b.w / 2) * k}px ${(b.y + b.h / 2) * k}px`;
        const sx = bx + b.x * k;
        const sy = by + b.y * k;
        const sw = b.w * k;
        const sh = b.h * k;
        // Kanat, kartının ortasına doğru gider ve kart boyuna büyür
        const cx = card.offsetLeft + card.offsetWidth / 2;
        const cy = card.offsetTop + card.offsetHeight / 2;
        const s = Math.min((card.offsetWidth * 0.55) / sw, (card.offsetHeight * 0.55) / sh);
        const dx = (cx - (sx + sw / 2)) * move;
        const dy = (cy - (sy + sh / 2)) * move;
        el.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(${lerp(1, s, move).toFixed(4)})`;
        el.style.opacity = String(1 - fade);
        el.style.visibility = fade >= 1 ? "hidden" : "visible";

        // Kart kesik köşesinden açılır, sonra yazıları gelir
        const reveal = ease(span(u, [0.3 + i * 0.03, 0.66 + i * 0.03]));
        card.style.setProperty("--reveal", `${(reveal * 150).toFixed(1)}%`);
        card.style.setProperty("--content", span(u, [0.55 + i * 0.03, 0.78 + i * 0.03]).toFixed(3));
        card.style.pointerEvents = reveal > 0.95 ? "" : "none";
      });

      const mark = markRef.current;
      if (mark) {
        const o = span(u, [0.55, 0.78]);
        mark.style.opacity = String(o);
        mark.style.transform = `translate(-50%, -50%) scale(${lerp(0.7, 1, o).toFixed(3)})`;
      }

      const st = statsRef.current;
      if (st) {
        const o = span(u, [0.68, 0.9]);
        st.style.opacity = String(o);
        st.style.transform = `translateY(${((1 - o) * 14).toFixed(1)}px)`;
        if (o > 0.4 && !counted) {
          counted = true;
          countUp(st, reduce);
        }
      }
      if (shown !== raw) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    kick();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      cards.forEach((c) => {
        if (!c) return;
        c.style.removeProperty("--reveal");
        c.style.removeProperty("--content");
        c.style.pointerEvents = "";
      });
    };
  }, [desktop]);

  // Dar ekran: kartlar ekrana girince köşesinden açılır, göstergeler sayar
  useEffect(() => {
    if (desktop) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const st = statsRef.current;
    const cards = cardRefs.current.filter((c): c is HTMLDivElement => !!c);
    if (reduce) return;
    let live = true;
    cards.forEach((c) => c.style.setProperty("--reveal", "0%"));
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          io.unobserve(e.target);
          if (e.target === st) {
            countUp(st, false);
            return;
          }
          const el = e.target as HTMLElement;
          import("animejs").then(({ animate }) => {
            if (!live) return;
            const o = { r: 0 };
            animate(o, { r: 150, duration: 900, ease: "inOutCubic", onUpdate: () => el.style.setProperty("--reveal", `${o.r}%`) });
          });
        }),
      { threshold: 0.4 },
    );
    cards.forEach((c) => io.observe(c));
    if (st) io.observe(st);
    return () => {
      live = false;
      io.disconnect();
    };
  }, [desktop]);

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      data-journey={desktop || undefined}
      style={desktop ? { height: `calc(100svh * ${(1 + JOURNEY).toFixed(2)})` } : undefined}
      aria-labelledby="hakkimizda-baslik"
    >
      <div className={styles.pin}>
        <div className={styles.side}>
          <h2 id="hakkimizda-baslik" className={styles.title}>
            {aboutCopy.title}
          </h2>
          <p className={styles.lead}>{aboutCopy.lead}</p>
          <Link href="/hakkimizda" className={styles.more}>
            {nav.about}
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M4 10h11M11 5.5 15.5 10 11 14.5" />
            </svg>
          </Link>
          <dl className={styles.stats} ref={statsRef}>
            {shownStats.map((s) => (
              <div key={s.label} className={styles.stat}>
                <dt className={styles.statLabel}>{s.label}</dt>
                <dd className={styles.statValue}>
                  {s.prefix}
                  {s.value !== null ? <span data-count={s.value}>{s.value}</span> : null}
                  {s.suffix}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className={styles.stage} ref={stageRef}>
          <ul className={styles.cards}>
            {shownPillars.map((p, i) => (
              <li key={p.name}>
                <PillarCard
                  pillar={p}
                  families={families}
                  index={i}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                />
              </li>
            ))}
          </ul>
          {desktop && (
            <>
              {wings.map((w, i) => (
                <div
                  key={w.key}
                  className={styles.wing}
                  style={{ clipPath: wingClip(w) }}
                  ref={(el) => {
                    wingRefs.current[i] = el;
                  }}
                >
                  <Image src="/brand/akya-kelebek.svg" alt="" fill unoptimized />
                </div>
              ))}
              <div className={styles.mark} ref={markRef} aria-hidden="true">
                <Image src="/brand/akya-kelebek.svg" alt="" width={1332} height={803} unoptimized />
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

/**
 * Yetkinlik kartı: kelebeğe bakan köşesi kesik (kristal kesim). Kanadın rengi
 * numarada ve kesik kenardaki çizgide. Kart bir sayfaya gitmez; altında bu
 * yetkinliğe giren çözüm alanlarının bağlantıları vardır.
 * --reveal: kartın kesik köşesinden açılma oranı (150% tam açık).
 */
export function PillarCard({
  pillar,
  families,
  index,
  ref,
}: {
  pillar: Pillar;
  families: ReturnType<typeof familiesIn>;
  index: number;
  ref?: React.Ref<HTMLDivElement>;
}) {
  const w = wings[index];
  return (
    <div className={styles.card} data-corner={index} ref={ref} style={{ "--accent": w.accent, "--at": CORNERS[index] } as React.CSSProperties}>
      <span className={styles.face}>
        <span className={styles.edge} aria-hidden="true" />
        <span className={styles.body}>
          <span className={styles.no}>{String(index + 1).padStart(2, "0")}</span>
          <span className={styles.name}>{pillar.name}</span>
          <span className={styles.text}>{pillar.text}</span>
          <span className={styles.links}>
            {pillar.solutions.map((slug) => {
              const f = families.find((family) => family.slug === slug);
              return f ? (
                <Link key={slug} href={`/cozumler/${slug}`} className={styles.go}>
                  {f.name}
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M4 10h11M11 5.5 15.5 10 11 14.5" />
                  </svg>
                </Link>
              ) : null;
            })}
          </span>
        </span>
      </span>
    </div>
  );
}

function countUp(root: HTMLElement, reduce: boolean) {
  if (reduce) return;
  const els = [...root.querySelectorAll<HTMLElement>("[data-count]")];
  import("animejs").then(({ animate }) => {
    els.forEach((el, i) => {
      const to = Number(el.dataset.count);
      const o = { v: 0 };
      el.textContent = "0";
      animate(o, { v: to, duration: 1300, delay: i * 110, ease: "outExpo", onUpdate: () => (el.textContent = String(Math.round(o.v))) });
    });
  });
}
