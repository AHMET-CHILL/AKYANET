"use client";

import { useEffect, useRef } from "react";
import type { Showcase } from "./showcase";
import styles from "./contact-showcase.module.css";
import { useLocale } from "@/i18n/client";

/**
 * İletişim sayfasındaki 3B vitrin (showcase.ts): sade bir veri merkezi modülü,
 * beyaz zeminde yavaşça süzülür. Formdan bağımsızdır.
 * Sürükleyerek çevrilebilir. three.js yalnız ekrana gelince yüklenir; ekran
 * dışındayken çizim durur.
 */
export function ContactShowcase() {
  const locale = useLocale();
  const label = locale === "tr" ? "Veri merkezi modülünün üç boyutlu görünümü" : locale === "en" ? "Three-dimensional view of a data centre module" : "Vista tridimensionale di un modulo data center";
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    if (!box || !canvas) return;
    let disposed = false;
    let scene: Showcase | null = null;
    let ro: ResizeObserver | null = null;
    let drag: number | null = null;

    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return scene?.stop();
      if (scene) return scene.start();
      import("./showcase").then(({ Showcase }) => {
        if (disposed || scene) return;
        scene = new Showcase(canvas, {
          mobile: window.matchMedia("(max-width: 900px)").matches,
          reduce: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        });
        const fit = () => scene?.resize(box.clientWidth, box.clientHeight);
        fit();
        ro = new ResizeObserver(fit);
        ro.observe(box);
        scene.start();
        box.dataset.ready = "";
      });
    });
    io.observe(box);

    const down = (e: PointerEvent) => {
      drag = e.clientX;
      box.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (drag === null) return;
      scene?.turn((e.clientX - drag) / 220);
      drag = e.clientX;
    };
    const up = () => (drag = null);
    box.addEventListener("pointerdown", down);
    box.addEventListener("pointermove", move);
    box.addEventListener("pointerup", up);
    box.addEventListener("pointercancel", up);

    return () => {
      disposed = true;
      io.disconnect();
      ro?.disconnect();
      box.removeEventListener("pointerdown", down);
      box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerup", up);
      box.removeEventListener("pointercancel", up);
      scene?.dispose();
    };
  }, []);

  return (
    <div className={styles.box} ref={boxRef}>
      <canvas
        ref={canvasRef}
        className={styles.canvas}
        role="img"
        aria-label={label}
      />
    </div>
  );
}
