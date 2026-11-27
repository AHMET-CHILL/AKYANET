import { frameBox } from "./frame-zoom";

/**
 * Fotoğraflı kart → sayfa geçişi (marka kartları). Kartın fotoğrafı bulunduğu
 * yerden sayfanın üstündeki yuvarlak çerçeveye büyür; arkadaki sayfa beyaza
 * karışır, yolun ortasında sayfaya geçilir. Marka sayfasının hero'su aynı
 * fotoğrafı aynı çerçevede gösterdiği için sonda sıçrama olmaz; örtü yeni sayfa
 * çizilince söner. Hareket azaltılmışsa doğrudan gezinilir.
 */

const DURATION = 650;
const NAVIGATE_AT = 0.55;

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

let running = false;

export function photoToFrame({
  card,
  radius,
  src,
  navigate,
}: {
  card: { left: number; top: number; width: number; height: number };
  radius: number;
  src: string;
  navigate: () => void;
}) {
  if (running) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    navigate();
    return;
  }
  running = true;

  const layer = (z: number, styles: Partial<CSSStyleDeclaration>) => {
    const el = document.createElement("div");
    el.setAttribute("aria-hidden", "true");
    Object.assign(el.style, { position: "fixed", zIndex: String(z), pointerEvents: "none" }, styles);
    document.body.append(el);
    return el;
  };
  const veil = layer(39, { inset: "0", background: "#fff", opacity: "0" });
  const shell = layer(40, { overflow: "hidden", background: "#0e1a3a" });
  const img = document.createElement("img");
  img.alt = "";
  img.src = src;
  Object.assign(img.style, { width: "100%", height: "100%", objectFit: "cover", display: "block" });
  // Marka sayfasındaki karartma (markalar/[slug]/page.module.css .shade)
  const shade = document.createElement("span");
  Object.assign(shade.style, {
    position: "absolute",
    inset: "0",
    background: "linear-gradient(to top, rgb(6 14 34 / 0.82) 0%, rgb(6 14 34 / 0.35) 45%, rgb(6 14 34 / 0.08) 100%)",
    opacity: "0",
  });
  shell.append(img, shade);

  const W = document.documentElement.clientWidth;
  const f = frameBox(W, window.innerHeight);
  let navigated = false;
  const t0 = performance.now();

  const step = (now: number) => {
    const t = Math.min(1, (now - t0) / DURATION);
    const e = ease(t);
    Object.assign(shell.style, {
      left: `${lerp(card.left, f.x, e)}px`,
      top: `${lerp(card.top, f.y, e)}px`,
      width: `${lerp(card.width, f.w, e)}px`,
      height: `${lerp(card.height, f.h, e)}px`,
      borderRadius: `${lerp(radius, f.radius, e)}px`,
    });
    veil.style.opacity = String(Math.min(1, t * 2));
    shade.style.opacity = String(e);
    if (!navigated && t >= NAVIGATE_AT) {
      navigated = true;
      window.scrollTo(0, 0);
      navigate();
    }
    if (t < 1) {
      requestAnimationFrame(step);
      return;
    }
    // Yeni sayfa çizilsin, sonra örtü sönsün
    window.setTimeout(() => {
      for (const el of [shell, veil]) {
        el.style.transition = "opacity 0.25s ease";
        el.style.opacity = "0";
      }
      window.setTimeout(() => {
        shell.remove();
        veil.remove();
        running = false;
      }, 280);
    }, 220);
  };
  requestAnimationFrame(step);
}
