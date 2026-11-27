"use client";

import { useEffect, useRef } from "react";
import { closingLeds } from "@/lib/closing-leds";
import styles from "./closing-backdrop.module.css";

const PHOTO = "/brand/akya-veri-merkezi.jpg";
/** Fotoğrafın ekranda tutulan noktası (CSS'teki center 40% ile aynı) ve koridorun kaçış noktası */
const FOCUS = { x: 0.5, y: 0.4 };
const VANISH = { x: 0.5, y: 0.42 };
const LOOP = 26; // s: koridorda ileri-geri bir tur

/** Her ışığa sabit bir karakter: hız, faz, yanıp sönme biçimi (aynı sayfada hep aynı) */
const leds = closingLeds.map(([x, y, a, color], i) => {
  const r = (n: number) => {
    const v = Math.sin((i + 1) * 12.9898 * n) * 43758.5453;
    return v - Math.floor(v);
  };
  return {
    x,
    y,
    color,
    size: 1.4 + Math.min(1, a / 30) * 2.2,
    speed: 0.35 + r(1) * 1.6,
    phase: r(2) * Math.PI * 2,
    // Bir kısmı durum ışığı gibi kesik kesik yanar, kalanı hafifçe titrer
    blink: r(3) < 0.35,
  };
});

/**
 * Kapanış bölümünün hareketli arka planı: aynı veri merkezi fotoğrafı, ama
 * canlı. Koridorda çok yavaş ileri geri ilerleme (kesintisiz döngü) ve
 * fotoğraftaki gerçek durum ışıklarının yanıp sönmesi. Bölüm ekranda
 * değilken ya da "hareketi azalt" açıkken durur; görüntü yüklenene kadar
 * aynı fotoğraf duran hâliyle görünür.
 */
export function ClosingBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const root = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !root || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = false;
    let ready = false;
    let disposed = false;
    let W = 0;
    let H = 0;
    let dpr = 1;

    const img = new Image();
    img.decoding = "async";
    // Next görsel uç noktası: ekran boyuna uygun, sıkıştırılmış kopya
    const want = Math.min(2560, Math.ceil(root.clientWidth * Math.min(window.devicePixelRatio || 1, 1.5) * 1.12));
    const w = [640, 750, 828, 1080, 1200, 1920, 2048, 3840].find((x) => x >= want) ?? 1920;
    img.src = `/_next/image?url=${encodeURIComponent(PHOTO)}&w=${w}&q=75`;

    // Her renk için bir kez çizilen ışık lekesi; karede yalnız kopyalanır
    const glows = new Map<string, HTMLCanvasElement>();
    const glow = (color: string) => {
      let c = glows.get(color);
      if (!c) {
        c = document.createElement("canvas");
        c.width = c.height = 32;
        const g2 = c.getContext("2d")!;
        const g = g2.createRadialGradient(16, 16, 0, 16, 16, 16);
        g.addColorStop(0, color);
        g.addColorStop(0.35, color + "99");
        g.addColorStop(1, color + "00");
        g2.fillStyle = g;
        g2.fillRect(0, 0, 32, 32);
        glows.set(color, c);
      }
      return c;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = root.clientWidth;
      H = root.clientHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    };

    const draw = (t: number) => {
      if (!ready) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      // object-fit: cover, odak noktası FOCUS
      const cover = Math.max(W / img.width, H / img.height);
      // Koridorda ileri-geri: kaçış noktasına doğru yumuşak yakınlaşma (döngü dikişsiz)
      const zoom = reduce ? 1.03 : 1.03 + 0.035 * (0.5 - 0.5 * Math.cos((t / LOOP) * Math.PI * 2));
      const s = cover * zoom;
      const iw = img.width * s;
      const ih = img.height * s;
      const baseX = (W - img.width * cover) * FOCUS.x;
      const baseY = (H - img.height * cover) * FOCUS.y;
      // Kaçış noktası ekranda sabit kalır, çevresi büyür
      const vx = baseX + img.width * cover * VANISH.x;
      const vy = baseY + img.height * cover * VANISH.y;
      const ox = vx - iw * VANISH.x;
      const oy = vy - ih * VANISH.y;
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(img, ox, oy, iw, ih);

      // Durum ışıkları: fotoğraftaki yerlerinde parlar ve söner
      ctx.globalCompositeOperation = "lighter";
      for (const l of leds) {
        const x = ox + l.x * iw;
        const y = oy + l.y * ih;
        if (x < -10 || y < -10 || x > W + 10 || y > H + 10) continue;
        const wave = Math.sin(t * l.speed * Math.PI * 2 + l.phase);
        const a = reduce ? 0.35 : l.blink ? (wave > 0.2 ? 0.95 : 0.05) : 0.3 + 0.35 * (0.5 + 0.5 * wave);
        if (a < 0.06) continue;
        const r = l.size * (s / cover) * 3.2;
        ctx.globalAlpha = a;
        ctx.drawImage(glow(l.color), x - r, y - r, r * 2, r * 2);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    };

    const frame = (now: number) => {
      raf = 0;
      if (!visible || disposed) return;
      draw(now / 1000);
      if (!reduce) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf && visible && ready) raf = requestAnimationFrame(frame);
    };

    // Fotoğraf ilk çizimden önce arka planda çözülür: kaydırırken takılmasın
    img
      .decode()
      .then(() => {
        if (disposed) return;
        ready = true;
        resize();
        draw(performance.now() / 1000);
        root.dataset.ready = "";
        kick();
      })
      .catch(() => {
        // Yüklenemezse duran fotoğraf (CSS arka planı) görünür kalır
      });

    const ro = new ResizeObserver(() => {
      resize();
      draw(performance.now() / 1000);
    });
    ro.observe(root);
    // Bölüm ekrana girmeden biraz önce başlar: ilk kare kaydırma anına denk gelmez
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        kick();
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(root);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <div className={styles.root} data-backdrop aria-hidden="true">
      <canvas ref={canvasRef} className={styles.canvas} />
      <span className={styles.shade} />
    </div>
  );
}
