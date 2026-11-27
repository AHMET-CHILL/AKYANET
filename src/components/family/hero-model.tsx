"use client";

import { useEffect, useRef, useState } from "react";
import { modelAnchors } from "../ring/models";
import type { CardModels } from "../ring/renderer";
import { clock, getCardModels } from "../ring/shared";
import styles from "./hero-model.module.css";

/** Kapsam sekmeleriyle haberleşme: etikete tıklayınca sekme açılır, sekme değişince çizgi yanar */
export const SCOPE_SELECT = "akya:scope-select";
export const SCOPE_ACTIVE = "akya:scope-active";

/**
 * Aile sayfasının hero'sundaki 3B model: ana sayfadaki kartın modelinin aynısı,
 * büyük hâli. Sürükleyerek döndürülür; bırakınca kendi yavaş dönüşüne döner.
 * İlk kare çizilince data-ready alır (kart → sayfa geçişinin örtüsü bunu bekler).
 * Ana sayfadaki halkayla aynı 3B çiziciyi ve zaman tabanını kullanır.
 *
 * Teknik çizim gibi işaret çizgileri: soldaki etiketler (kapsam başlıkları)
 * modelin ilgili parçasına ince çizgiyle bağlanır; çizgiler model dönerken
 * parçayı izler. Sayfa açılınca anime.js ile çizilerek gelir.
 */
export function HeroModel({ slug, label, callouts = [] }: { slug: string; label: string; callouts?: string[] }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const tagRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const anchors = (modelAnchors[slug] ?? []).slice(0, Math.min(4, callouts.length));

  // Kapsam sekmesi değişince ilgili çizgi yanar
  useEffect(() => {
    const on = (e: Event) => setActive((e as CustomEvent<number>).detail);
    window.addEventListener(SCOPE_ACTIVE, on);
    return () => window.removeEventListener(SCOPE_ACTIVE, on);
  }, []);

  useEffect(() => {
    const box = boxRef.current;
    const cv = canvasRef.current;
    const svg = svgRef.current;
    if (!box || !cv || !svg) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let models: CardModels | null = null;
    let disposed = false;
    let raf = 0;
    let visible = true;
    let drawn = false;
    let order: number[] | null = null; // etiketlerin yukarıdan aşağı sırası (ilk karede sabitlenir)
    const ctx = cv.getContext("2d");
    const paths = [...svg.querySelectorAll<SVGPathElement>("path")];
    const dots = [...svg.querySelectorAll<SVGGElement>("g[data-dot]")];

    // Sürükleyerek döndürme (etiketlerin üstünde değil)
    let turn = 0;
    let goal = 0;
    let drag: { x: number; base: number } | null = null;
    const down = (e: PointerEvent) => {
      if ((e.target as Element).closest("button")) return;
      drag = { x: e.clientX, base: goal };
      box.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (drag) goal = drag.base + (e.clientX - drag.x) / 160;
    };
    const up = () => {
      drag = null;
    };
    box.addEventListener("pointerdown", down);
    box.addEventListener("pointermove", move);
    box.addEventListener("pointerup", up);
    box.addEventListener("pointercancel", up);

    // İşaret çizgileri ilk kez çizilirken (anime.js)
    const reveal = () => {
      if (reduce || !paths.length) {
        svg.dataset.shown = "";
        return;
      }
      import("animejs").then(({ animate, stagger }) => {
        if (disposed) return;
        svg.dataset.shown = "";
        const tags = tagRefs.current.filter((t): t is HTMLButtonElement => !!t);
        animate(tags, { opacity: [0, 1], translateX: [-12, 0], duration: 600, delay: stagger(110, { start: 350 }), ease: "outCubic" });
        animate(paths, { strokeDashoffset: [1, 0], duration: 900, delay: stagger(110, { start: 450 }), ease: "inOutQuad" });
        const pops = dots.map((d) => d.firstElementChild).filter((x): x is Element => !!x);
        animate(pops, { opacity: [0, 1], scale: [0.4, 1], duration: 500, delay: stagger(110, { start: 1100 }), ease: "outBack" });
      });
    };

    const frame = () => {
      raf = 0;
      if (!models || !ctx || disposed || !visible) return;
      if (!drag) goal *= 0.97; // bırakınca yavaşça kendi açısına döner
      turn += (goal - turn) * 0.15;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(cv.clientWidth * dpr);
      const h = Math.round(cv.clientHeight * dpr);
      if (w > 1 && h > 1) {
        if (cv.width !== w || cv.height !== h) {
          cv.width = w;
          cv.height = h;
        }
        models.ensure(w, h);
        models.render(slug, w, h, clock(), true, !reduce, turn);
        if (!models.lost) ctx.clearRect(0, 0, w, h);
        if (!models.lost) ctx.drawImage(models.canvas, 0, models.canvas.height - h, w, h, 0, 0, w, h);
        box.dataset.ready = "";

        // İşaret çizgileri: etiketten modeldeki parçaya
        if (anchors.length && box.clientWidth > 0) {
          const bw = box.clientWidth;
          const bh = box.clientHeight;
          const pts = models.project(slug, anchors).map((p) => ({ x: p.x * bw, y: p.y * bh }));
          order ??= pts.map((_, i) => i).sort((a, b) => pts[a].y - pts[b].y);
          order.forEach((i, slot) => {
            const tag = tagRefs.current[i];
            if (!tag) return;
            const ty = bh * (0.24 + (slot / Math.max(1, anchors.length - 1)) * 0.5);
            tag.style.top = `${ty - tag.offsetHeight / 2}px`;
            const tx = tag.offsetLeft + tag.offsetWidth + 8;
            const p = pts[i];
            const knee = Math.max(tx + 16, p.x - 36);
            paths[i]?.setAttribute("d", `M${tx},${ty} H${knee} L${p.x},${p.y}`);
            dots[i]?.setAttribute("transform", `translate(${p.x} ${p.y})`);
          });
          if (!drawn) {
            drawn = true;
            reveal();
          }
        }
      }
      raf = requestAnimationFrame(frame);
    };

    getCardModels().then((m) => {
      if (disposed) return;
      models = m;
      raf = requestAnimationFrame(frame);
    });
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && models && !raf) raf = requestAnimationFrame(frame);
    });
    io.observe(box);

    return () => {
      disposed = true;
      io.disconnect();
      cancelAnimationFrame(raf);
      box.removeEventListener("pointerdown", down);
      box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerup", up);
      box.removeEventListener("pointercancel", up);
      // Ortak çizici kapatılmaz: ana sayfaya dönünce de kullanılır
    };
    // anchors slug'a bağlı; slug değişince yeniden kurulur
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  const select = (i: number) => {
    setActive(i);
    window.dispatchEvent(new CustomEvent(SCOPE_SELECT, { detail: i }));
    document.getElementById("kapsam")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className={styles.box} ref={boxRef} data-family-model>
      <canvas ref={canvasRef} className={styles.canvas} role="img" aria-label={label} />
      <svg ref={svgRef} className={styles.lines} aria-hidden="true">
        {anchors.map((_, i) => (
          <path key={i} pathLength={1} data-active={i === active || undefined} />
        ))}
        {anchors.map((_, i) => (
          <g key={i} data-dot data-active={i === active || undefined}>
            {/* Konum dış grupta (SVG transform), büyüme iç grupta (anime.js CSS transform) */}
            <g className={styles.pop}>
              <circle r={9} className={styles.ring} />
              <circle r={3.5} className={styles.dot} />
            </g>
          </g>
        ))}
      </svg>
      {anchors.map((_, i) => (
        <button
          key={i}
          type="button"
          ref={(el) => {
            tagRefs.current[i] = el;
          }}
          className={styles.tag}
          data-active={i === active || undefined}
          onClick={() => select(i)}
        >
          {callouts[i]}
        </button>
      ))}
    </div>
  );
}
