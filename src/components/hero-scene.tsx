"use client";

import Image from "next/image";
import { Link, useLocale } from "@/i18n/client";
import { useLocalizedRouter } from "@/i18n/client";
import { homeTx } from "@/i18n/home";
import { useEffect, useMemo, useRef } from "react";
import type { Brand } from "@/lib/brands";
import { AkyaLogo } from "./akya-logo";
import { RingScale, scaleAnchors } from "./ring-scale";
import styles from "./hero-scene.module.css";

/**
 * Halkadaki kart. `hero` varsa tıklayınca kart, gideceği sayfanın açılış
 * çerçevesine büyür (marka sayfaları, AKYA Global); yoksa doğrudan gidilir.
 * `brand`: menüdeki marka bağlantılarının aynı yakınlaşmayı istemesi için.
 */
export type RingItem = {
  src: string;
  alt: string;
  name: string;
  field: string;
  href: string;
  /** Tıklayınca kartın büyüyüp oturacağı sayfa çerçevesinin görseli */
  hero?: string;
  brand?: Brand;
};

const MIN_SLOTS = 12;
const TAU = Math.PI * 2;
const HEADER_H = 68;

/* Kaydırma evreleri: ekran yüksekliği cinsinden kaydırma miktarı */
const TURN_END = 0.9; // Akya kartı arkadan öne döner
const DIVE_END = 1.8; // kart çerçeveye büyür
const STEPS_START = 1.95; // çerçevenin içinde adımlar başlar
const STEP_LEN = 1; // her adım bir ekran boyu
const SCENE_U = STEPS_START + 3 * STEP_LEN + 0.2; // toplam kaydırma

/* Akya'nın içi: işin sırası */
const STEPS = [
  {
    title: "Tasarlıyoruz",
    text: "Fizibilite, kapasite planı ve proje. Enerji, soğutma, güvenlik ve izleme kararlarını en baştan birlikte ele alıyoruz.",
    image: null, // içine girdiğimiz görsel
  },
  {
    title: "Kuruyoruz",
    text: "Saha uygulaması, enerji altyapısı, soğutma, kablolama ve PDU entegrasyonu. Kendi ekiplerimizle, çalışır teslime kadar.",
    image: "/projeler/rtuk-genel.jpeg",
  },
  {
    title: "Ölçüyoruz",
    text: "Termal ve basınç testleri, PoE analizleri ve DCIM yazılımlarıyla tesisin gerçekte nasıl çalıştığını ölçüp izliyoruz.",
    image: "/projeler/termal-test.jpg",
  },
] as const;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const smooth = (a: number, b: number, t: number) => {
  const x = clamp01((t - a) / (b - a));
  return x * x * (3 - 2 * x);
};
const norm = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Çerçeveli görsel alanı: globals.css --frame-gap / --frame-radius ile aynı formül. */
const frameBox = (W: number, H: number) => {
  const gap = Math.min(28, Math.max(12, W * 0.02));
  const radius = Math.min(36, Math.max(20, W * 0.026));
  return { x: gap, y: HEADER_H + gap, w: W - gap * 2, h: H - HEADER_H - gap * 2, radius };
};

/** Next görsel uç noktasının, tam ekran <Image sizes="100vw"> ile aynı seçeceği adres. */
const heroUrl = (src: string) => {
  const need = window.innerWidth * window.devicePixelRatio;
  const w = [640, 750, 828, 1080, 1200, 1920, 2048, 3840].find((x) => x >= need) ?? 3840;
  return `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=90`;
};

/** Ölçeğin büyük çentiklerine asılan küçük proje kartı */
export type ScalePin = { key: string; title: string; country: string; sector?: string; href: string };

type Props = {
  items: RingItem[];
  /** Ölçek çizgisindeki küçük kartlar (yurt dışı projeler); iki kartta bir aralığa asılır */
  pins?: ScalePin[];
  title: React.ReactNode;
  lead?: string;
  children?: React.ReactNode;
};

type Zoom = {
  i: number;
  start: number;
  from: number;
  to: number;
  turn: number; // s
  href: string;
  heroReady: boolean;
  navigated: boolean;
};

/**
 * Giriş sahnesi.
 * - Açılış: halka dönerek gelir, kartlar merkezden dışa doğru belirir.
 * - Kaydırma: halkanın görünmeyen arka yüzüne Akya kartı yerleşir, yarım
 *   turla öne gelir, sonra büyüyüp ekranı kaplar (sonraki bölüm).
 * - Karta tıklama: kart öne döner, büyüyüp ekranı kaplar, marka sayfası açılır.
 */
export function HeroScene({ items, pins = [], title, lead, children }: Props) {
  const router = useLocalizedRouter();
  const locale = useLocale();
  const steps = useMemo(
    () => (locale === "tr" ? STEPS : homeTx[locale].steps.map((step, i) => ({ ...step, image: STEPS[i].image }))),
    [locale],
  );
  const sceneRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const akyaCardRef = useRef<HTMLDivElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const portalLogoRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const insideRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const pinRefs = useRef<(HTMLElement | null)[]>([]);

  const repeat = Math.ceil(MIN_SLOTS / items.length);
  const slots = Array.from({ length: items.length * repeat }, (_, i) => items[i % items.length]);
  const count = slots.length;
  // Kart aralıklarından ikide birine bir proje kartı (j: j. kart ile sonrakinin arası)
  const pinSlots = pins.length ? Array.from({ length: Math.floor(count / 2) }, (_, k) => k * 2) : [];

  useEffect(() => {
    const scene = sceneRef.current;
    const sticky = stickyRef.current;
    const text = textRef.current;
    const stage = stageRef.current;
    const akyaCard = akyaCardRef.current;
    const portal = portalRef.current;
    const portalLogo = portalLogoRef.current;
    const zoomEl = zoomRef.current;
    const canvas = canvasRef.current;
    const media = mediaRef.current;
    const inside = insideRef.current;
    if (!scene || !sticky || !text || !stage || !akyaCard || !portal || !portalLogo || !zoomEl || !canvas || !media || !inside)
      return;
    const stepImgs = [...media.querySelectorAll<HTMLElement>("[data-step-img]")];
    const stepEls = [...inside.querySelectorAll<HTMLElement>("[data-step]")];
    const stepFills = [...inside.querySelectorAll<HTMLElement>("[data-step-fill]")];
    const stepBtns = [...inside.querySelectorAll<HTMLButtonElement>("[data-step-btn]")];
    const zoomCardImg = zoomEl.querySelector<HTMLImageElement>("[data-zoom-card]")!;
    const zoomHeroImg = zoomEl.querySelector<HTMLImageElement>("[data-zoom-hero]")!;
    const zoomShade = zoomEl.querySelector<HTMLElement>("[data-zoom-shade]")!;
    const zoomMeta = zoomEl.querySelector<HTMLElement>("[data-zoom-meta]")!;

    const step = TAU / count;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const INTRO_SPIN = 1.3;
    const INTRO_SPIN_T = 2.2;
    const WAVE = 1.9;
    const EXPAND_T = 0.85; // s, tıklamada büyüme süresi

    let R = 500;
    let cardW = 180;
    let cardH = 260;
    let edge = 2; // kartın tam yan döndüğü açı; ötesi görünmez
    let kRatio = 0.3; // R / perspektif
    const scale = new RingScale(canvas);
    let stageCx = 0; // halkanın merkezi, sahne (tuval) koordinatında
    let stageCy = 0;
    let base = 0;
    let speed = 0;
    let hover = false;
    let drag: { x: number; t: number; v: number; moved: number } | null = null;
    let suppressClick = false;
    let raf = 0;
    let last = performance.now();
    let introStart = still ? -Infinity : 0;
    const mountedAt = performance.now();

    let pS = -1; // yumuşatılmış kaydırma ilerlemesi
    let active = false;
    let akyaSlot = -1;
    let base0 = 0;
    let travel = 0;
    let zoom: Zoom | null = null;
    let shownOffset = 0; // son karede çizilen dönüş açısı

    const measure = () => {
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      const mobile = w < 640;
      const gap = mobile ? 12 : 22;
      const k = mobile ? 0.45 : 0.3; // R / perspektif
      // Dik tutulan tablette kartlar genişliğe göre biraz büyür (yatay ekranda eski ölçü)
      const portrait = window.innerHeight > window.innerWidth;
      const byWidth = mobile ? w * 0.46 : portrait ? Math.min(250, w * 0.25) : Math.min(210, Math.max(150, w * 0.125));
      const byHeight = h / 1.42 / 1.45;
      cardW = Math.round(Math.max(110, Math.min(byWidth, byHeight)));
      cardH = Math.round(cardW * 1.45);
      R = (cardW + gap) / step;
      edge = Math.acos(-k / (1 - k));
      kRatio = k;
      stage.style.setProperty("--card-w", `${cardW}px`);
      stage.style.setProperty("--card-h", `${cardH}px`);
      stage.style.perspective = `${R / k}px`;

      const sr = sticky.getBoundingClientRect();
      const st = stage.getBoundingClientRect();
      stageCx = st.left - sr.left + st.width / 2;
      stageCy = st.top - sr.top + st.height / 2;
      scale.resize(sticky.clientWidth, sticky.clientHeight);
    };

    const imagesReady = () => {
      for (const img of stage.querySelectorAll("img")) if (!img.complete) return false;
      return true;
    };

    /** Sahnenin başından beri kaydırılan miktar, ekran yüksekliği cinsinden. */
    const rawProgress = () => {
      const vh = sticky.clientHeight;
      const total = (scene.offsetHeight - vh) / vh;
      return Math.min(total, Math.max(0, -scene.getBoundingClientRect().top / vh));
    };

    /** Ortadaki (a = 0) kartın ekran dikdörtgeni. */
    const centerRect = () => {
      const st = stage.getBoundingClientRect();
      return { x: st.left + st.width / 2 - cardW / 2, y: st.top + st.height / 2 - cardH / 2 };
    };

    const place = (el: HTMLElement, a: number, lift: number, spread: number) => {
      const x = R * Math.sin(a) * spread;
      const z = R - R * Math.cos(a);
      el.style.transform = `translate3d(${x.toFixed(2)}px,${lift.toFixed(2)}px,${z.toFixed(2)}px) rotateY(${(-a).toFixed(4)}rad)`;
    };

    const finishIntro = () => {
      if (introStart > 0) {
        const t = (performance.now() - introStart) / 1000;
        base -= INTRO_SPIN * (1 - easeOut(clamp01(t / INTRO_SPIN_T)));
      }
      introStart = -Infinity;
    };

    const startZoom = (i: number, href: string, hero: string) => {
      finishIntro();
      speed = 0;
      drag = null;
      // Kaydırma nerede kaldıysa oradan: halka o anki açısından tıklanan karta döner.
      const a = norm(i * step - shownOffset);
      zoom = {
        i,
        start: performance.now(),
        from: shownOffset,
        to: shownOffset + a,
        turn: 0.3 + (Math.abs(a) / Math.PI) * 0.9,
        href,
        heroReady: false,
        navigated: false,
      };
      const z = zoom;
      const src = heroUrl(hero);
      const pre = new window.Image();
      pre.onload = () => {
        z.heroReady = true;
      };
      pre.src = src;
      zoomHeroImg.src = src;
      zoomHeroImg.style.opacity = "0";
      const cardImg = cardRefs.current[i]?.querySelector("img");
      zoomCardImg.src = cardImg?.currentSrc || cardImg?.src || "";
      const it = slots[i];
      // Markasız kart (AKYA Global): dikey görseli yatay çerçeveyi doldurmak için
      // kırpılırsa küre devasa ve kesik görünüyordu; bütünüyle sığdırılır, kenarları zemine karışır
      zoomEl.toggleAttribute("data-contain", !it.brand);
      zoomMeta.querySelector("[data-name]")!.textContent = it.name;
      zoomMeta.querySelector("[data-field]")!.textContent = it.field;
      router.prefetch(href);
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      // Kaydırma ilerlemesi yumuşatılır: tekerlek adımları sıçrama yapmaz.
      // Yakınlaşma sürerken kaydırma durumu dondurulur.
      if (!zoom) {
        const pRaw = rawProgress();
        if (pS < 0) pS = pRaw;
        else pS += (pRaw - pS) * (1 - Math.exp(-dt * 9));
        if (Math.abs(pRaw - pS) < 0.001) pS = pRaw;
      }
      const p = pS;

      // Açılış dönüşü ve belirme dalgası
      let spin = 0;
      let wave = Infinity;
      if (introStart === 0) {
        if (imagesReady() || now - mountedAt > 1500) introStart = now;
        else wave = -1;
      }
      if (introStart > 0) {
        const t = (now - introStart) / 1000;
        spin = INTRO_SPIN * (1 - easeOut(clamp01(t / INTRO_SPIN_T)));
        wave = t * WAVE;
        if (t > INTRO_SPIN_T + 2) {
          introStart = -Infinity;
          spin = 0;
        }
      }

      // Kaydırma başladı: Akya kartını arkadaki (görünmeyen) yuvaya yerleştir.
      if (p > 0 && !active) {
        finishIntro();
        spin = 0;
        wave = Infinity;
        speed = 0;
        drag = null;
        let best = 0;
        let bestD = Infinity;
        for (let i = 0; i < count; i++) {
          const d = Math.PI - Math.abs(norm(i * step - base));
          if (d < bestD) {
            bestD = d;
            best = i;
          }
        }
        akyaSlot = best;
        base0 = base;
        const aj = norm(best * step - base);
        travel = aj >= 0 ? aj : aj + TAU;
        active = true;
      } else if (p === 0 && active) {
        active = false;
        akyaSlot = -1;
        base = base0;
      }

      if (!active && !drag && !zoom) {
        const cruise = still || hover ? 0 : 30 / R;
        speed += (cruise - speed) * Math.min(1, dt * 2.5);
        base += speed * dt;
      }

      // Tıklama yakınlaşması
      let zt = 0;
      let expand = 0;
      if (zoom) {
        zt = (now - zoom.start) / 1000;
        expand = easeInOut(clamp01((zt - zoom.turn) / EXPAND_T));
      }

      let offset: number;
      if (zoom) offset = lerp(zoom.from, zoom.to, easeInOut(clamp01(zt / zoom.turn)));
      else if (active) offset = base0 + travel * easeInOut(clamp01(p / TURN_END));
      else offset = base - spin;
      shownOffset = offset;

      const dive = active ? easeInOut(clamp01((p - TURN_END) / (DIVE_END - TURN_END))) : 0;
      const diving = active && p >= TURN_END;
      const leave = Math.max(dive, expand); // diğer kartların sahneden çıkışı
      const fade = 1 - smooth(0.15, 0.85, leave);
      const spread = 1 + leave * 1.4;

      // Başlık
      text.style.opacity = String(1 - smooth(0, 0.5, leave));
      text.style.transform = leave > 0 ? `translateY(${(-leave * 60).toFixed(1)}px)` : "";

      // Marka kartları
      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const a = norm(i * step - offset);
        const reveal = easeOut(clamp01((wave - Math.abs(a)) / 0.9));
        const hidden =
          i === akyaSlot || (zoom !== null && i === zoom.i && expand > 0) || Math.abs(a) > edge || reveal <= 0 || fade <= 0;
        if (hidden) {
          el.style.visibility = "hidden";
          continue;
        }
        el.style.visibility = "visible";
        el.style.opacity = (zoom && i === zoom.i ? reveal : reveal * fade).toFixed(3);
        place(el, a, (1 - reveal) * 90, zoom && i === zoom.i ? 1 : spread);
      }

      // Akya kartı (halkadaki hali)
      if (active && !diving && fade > 0) {
        const a = norm(akyaSlot * step - offset);
        akyaCard.style.visibility = Math.abs(a) > edge ? "hidden" : "visible";
        akyaCard.style.opacity = fade.toFixed(3);
        place(akyaCard, a, 0, spread);
      } else {
        akyaCard.style.visibility = "hidden";
      }

      // Akya portalı: kart boyundan çerçeveli alana büyür
      if (diving) {
        const sr = sticky.getBoundingClientRect();
        const c = centerRect();
        const f = frameBox(sr.width, sr.height);
        portal.style.visibility = "visible";
        portal.style.left = `${lerp(c.x - sr.left, f.x, dive)}px`;
        portal.style.top = `${lerp(c.y - sr.top, f.y, dive)}px`;
        portal.style.width = `${lerp(cardW, f.w, dive)}px`;
        portal.style.height = `${lerp(cardH, f.h, dive)}px`;
        portal.style.borderRadius = `${lerp(14, f.radius, dive)}px`;
        portalLogo.style.fontSize = `${lerp(cardW * 0.085, Math.min(30, sr.width * 0.045), dive)}px`;

        // Akya'nın içi: görsel yavaşça yaklaşır, adımlar sırayla gelir
        const deep = clamp01((p - DIVE_END) / (SCENE_U - DIVE_END));
        media.style.transform = `scale(${(1 + deep * 0.1).toFixed(4)})`;
        const logoOut = smooth(DIVE_END + 0.05, STEPS_START + 0.1, p);
        portalLogo.style.opacity = String(1 - logoOut);
        portalLogo.style.transform = `scale(${(1 + logoOut * 0.15).toFixed(3)})`;
        inside.style.opacity = String(smooth(STEPS_START - 0.1, STEPS_START + 0.15, p));
        let current = 0;
        for (let k = 0; k < steps.length; k++) {
          const start = STEPS_START + k * STEP_LEN;
          const local = (p - start) / STEP_LEN;
          if (local >= 0) current = k;
          const last = k === steps.length - 1;
          const shown = smooth(-0.12, 0.12, local) * (last ? 1 : 1 - smooth(0.82, 0.98, local));
          const el = stepEls[k];
          el.style.opacity = shown.toFixed(3);
          el.style.transform = `translateY(${((1 - shown) * (local < 0.5 ? 28 : -28)).toFixed(1)}px)`;
          // "visible" yazılmaz: çocuk öğe görünür olursa portal gizliyken bile
          // ekranda kalır. "inherit" ile portal gizlenince metin de gizlenir.
          el.style.visibility = shown > 0.01 ? "inherit" : "hidden";
          stepFills[k].style.transform = `scaleX(${clamp01(local).toFixed(4)})`;
        }
        stepBtns.forEach((b, k) => (k === current ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current")));
        // Görseller adım sınırında yumuşakça değişir (ilk adım içine girdiğimiz görsel)
        stepImgs.forEach((img, j) => {
          const at = STEPS_START + (j + 1) * STEP_LEN;
          img.style.opacity = smooth(at - 0.18, at + 0.04, p).toFixed(3);
        });
      } else {
        portal.style.visibility = "hidden";
      }

      // Marka portalı: tıklanan kart marka sayfasındaki çerçeveye büyür
      if (zoom && expand > 0) {
        const c = centerRect();
        const f = frameBox(document.documentElement.clientWidth, window.innerHeight);
        zoomEl.style.visibility = "visible";
        zoomEl.style.left = `${lerp(c.x, f.x, expand)}px`;
        zoomEl.style.top = `${lerp(c.y, f.y, expand)}px`;
        zoomEl.style.width = `${lerp(cardW, f.w, expand)}px`;
        zoomEl.style.height = `${lerp(cardH, f.h, expand)}px`;
        zoomEl.style.borderRadius = `${lerp(14, f.radius, expand)}px`;
        zoomMeta.style.opacity = String(1 - smooth(0, 0.4, expand));
        zoomShade.style.opacity = String(smooth(0.3, 1, expand));
        if (zoom.heroReady) zoomHeroImg.style.opacity = String(smooth(0.35, 0.95, expand));
        if (expand >= 1 && !zoom.navigated && (zoom.heroReady || zt > zoom.turn + EXPAND_T + 1)) {
          zoomHeroImg.style.opacity = "1";
          zoom.navigated = true;
          router.push(zoom.href);
        }
      } else {
        zoomEl.style.visibility = "hidden";
      }

      // Ölçek halkası: kartlarla aynı geometri, onlarla birlikte döner ve söner
      const geo = { cx: stageCx, cy: stageCy, R, P: R / kRatio, step, offset, cardH, edge };
      const scaleAlpha = zoom ? 1 - smooth(0, 0.6, expand) : fade;
      scale.draw(geo, wave, scaleAlpha);

      // Çentiklere asılı proje kartları: ölçekle aynı açıda, aynı görünürlükte
      if (pinSlots.length) {
        const seen = new Set<number>();
        for (const an of scaleAnchors(geo, wave, scaleAlpha, { w: sticky.clientWidth }, pinSlots)) {
          const el = pinRefs.current[an.j / 2];
          if (!el) continue;
          seen.add(an.j / 2);
          el.style.visibility = "visible";
          el.style.opacity = an.v.toFixed(3);
          el.style.transform = `translate3d(${an.x.toFixed(1)}px,${an.y.toFixed(1)}px,0) translateX(-50%) scale(${an.s.toFixed(3)})`;
          el.style.zIndex = String(Math.round(100 - Math.abs(an.a) * 30));
        }
        pinRefs.current.forEach((el, k) => {
          if (el && !seen.has(k)) el.style.visibility = "hidden";
        });
      }

      raf = requestAnimationFrame(frame);
    };

    // Etkileşim
    const cardIndex = (target: EventTarget | null) => {
      const el = (target as Element | null)?.closest<HTMLElement>("[data-card]");
      return el ? Number(el.dataset.card) : -1;
    };
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 || active || zoom) return;
      drag = { x: e.clientX, t: performance.now(), v: 0, moved: 0 };
    };
    const onMove = (e: PointerEvent) => {
      hover = e.pointerType === "mouse" && cardIndex(e.target) >= 0;
      if (!drag) return;
      const now = performance.now();
      const dx = e.clientX - drag.x;
      drag.moved += Math.abs(dx);
      if (drag.moved > 6 && !stage.hasPointerCapture(e.pointerId)) {
        stage.setPointerCapture(e.pointerId);
        stage.dataset.dragging = "";
      }
      const d = -dx / R;
      base += d;
      drag.v = d / Math.max(0.001, (now - drag.t) / 1000);
      drag.x = e.clientX;
      drag.t = now;
    };
    const onUp = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") hover = false;
      if (!drag) return;
      suppressClick = drag.moved > 6;
      speed = Math.max(-2, Math.min(2, drag.v));
      drag = null;
      delete stage.dataset.dragging;
    };
    const onClick = (e: MouseEvent) => {
      const i = cardIndex(e.target);
      if (i < 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // yeni sekme vb.
      e.preventDefault();
      if (suppressClick) {
        suppressClick = false;
        return;
      }
      // Akya kartı büyümeye başladıysa marka kartları sahneden çıkıyor demektir.
      if (zoom || (active && pS >= TURN_END)) return;
      const it = slots[i];
      if (it.hero) startZoom(i, it.href, it.hero);
      else router.push(it.href);
    };
    const onLeave = () => (hover = false);

    // Menüdeki "Markalar" listesinden gelen istek: sahne görünürse aynı yakınlaşma.
    const onBrand = (e: Event) => {
      const slug = (e as CustomEvent<{ slug: string }>).detail.slug;
      if (zoom || (active && pS >= TURN_END) || scene.getBoundingClientRect().bottom < window.innerHeight) return;
      let best = -1;
      let bestA = Infinity;
      for (let i = 0; i < count; i++) {
        if (slots[i].brand?.slug !== slug) continue;
        const a = Math.abs(norm(i * step - shownOffset));
        if (a < bestA) {
          bestA = a;
          best = i;
        }
      }
      if (best < 0) return;
      e.preventDefault();
      startZoom(best, `/markalar/${slug}`, slots[best].brand!.hero);
    };
    window.addEventListener("akya:brand", onBrand);

    // Adım çubuğu: tıklanan adımın ortasına kaydırır
    const toStep = (k: number) => () => {
      const vh = sticky.clientHeight;
      const top = scene.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + (STEPS_START + k * STEP_LEN + 0.35) * vh, behavior: still ? "auto" : "smooth" });
    };
    const stepHandlers = stepBtns.map((b, k) => {
      const h = toStep(k);
      b.addEventListener("click", h);
      return h;
    });

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);
    stage.addEventListener("click", onClick);
    stage.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("akya:brand", onBrand);
      stepBtns.forEach((b, k) => b.removeEventListener("click", stepHandlers[k]));
      ro.disconnect();
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
      stage.removeEventListener("click", onClick);
      stage.removeEventListener("pointerleave", onLeave);
    };
    // slots, items'tan türetilir; sayısı değişmedikçe sahne yeniden kurulmaz.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, router, steps]);

  return (
    <section className={styles.scene} ref={sceneRef} style={{ height: `calc(100svh * ${SCENE_U + 1})` }}>
      <div className={styles.sticky} ref={stickyRef}>
        <canvas className={styles.scale} ref={canvasRef} aria-hidden="true" />
        {pinSlots.length > 0 && (
          <div className={styles.pins}>
            {pinSlots.map((j, k) => {
              const p = pins[k % pins.length];
              return (
                <Link
                  key={j}
                  href={p.href}
                  className={styles.pin}
                  ref={(el) => {
                    pinRefs.current[k] = el;
                  }}
                  aria-hidden={k >= pins.length || undefined}
                  tabIndex={k >= pins.length ? -1 : undefined}
                >
                  <span className={styles.pinCountry}>{p.country}</span>
                  <span className={styles.pinTitle}>{p.title}</span>
                </Link>
              );
            })}
          </div>
        )}
        <div className={styles.text} ref={textRef}>
          <h1 className={styles.title}>{title}</h1>
          {lead && <p className={styles.lead}>{lead}</p>}
          {children}
        </div>

        <div className={styles.stage} ref={stageRef} aria-label={locale === "tr" ? "Grup markalarımız" : locale === "en" ? "Our group brands" : "I marchi del gruppo"}>
          {slots.map((it, i) => {
            const copy = i >= items.length;
            return (
              <Link
                key={i}
                href={it.href}
                prefetch={false}
                className={styles.card}
                data-card={i}
                aria-hidden={copy || undefined}
                tabIndex={copy ? -1 : undefined}
                draggable={false}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
              >
                <Image
                  src={it.src}
                  alt={copy ? "" : it.alt}
                  fill
                  quality={90}
                  sizes="(max-width: 640px) 60vw, 420px"
                  loading="eager"
                  draggable={false}
                />
                <span className={styles.meta}>
                  <span className={styles.brand}>{it.name}</span>
                  <span className={styles.field}>{it.field}</span>
                </span>
              </Link>
            );
          })}

          <div className={`${styles.card} ${styles.akya}`} ref={akyaCardRef} aria-hidden="true">
            <AkyaFace sizes="(max-width: 640px) 60vw, 420px" />
            <AkyaLogo layout="stack" tone="light" style={{ fontSize: "calc(var(--card-w) * 0.085)" }} />
          </div>
        </div>

        <div className={styles.portal} ref={portalRef}>
          <div className={styles.portalMedia} ref={mediaRef}>
            <AkyaFace sizes="96vw" />
            {steps.slice(1).map((s) => (
              <Image
                key={s.title}
                src={s.image!}
                alt=""
                fill
                quality={90}
                sizes="96vw"
                className={styles.stepImg}
                data-step-img=""
              />
            ))}
          </div>
          <div ref={portalLogoRef} className={styles.portalLogo}>
            <AkyaLogo layout="stack" tone="light" />
          </div>

          {/* Akya'nın içi: işin sırası */}
          <div className={styles.inside} ref={insideRef}>
            <span className={styles.insideShade} />
            <div className={styles.stepTexts}>
              {steps.map((s, k) => (
                <div key={s.title} className={styles.step} data-step={k}>
                  <h2 className={styles.stepTitle}>{s.title}</h2>
                  <p className={styles.stepText}>{s.text}</p>
                </div>
              ))}
            </div>
            <nav className={styles.stepNav} aria-label={locale === "tr" ? "İşin adımları" : locale === "en" ? "How we work" : "Come lavoriamo"}>
              {steps.map((s, k) => (
                <button key={s.title} type="button" className={styles.stepBtn} data-step-btn="">
                  <span className={styles.stepTrack}>
                    <span className={styles.stepFill} data-step-fill="" />
                  </span>
                  <span className={styles.stepLabel}>
                    <span className={styles.stepNo}>{k + 1}</span>
                    {s.title}
                  </span>
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* Tıklanan markanın büyüyen kartı */}
      <div className={styles.zoom} ref={zoomRef} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img data-zoom-card alt="" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img data-zoom-hero alt="" />
        <span data-zoom-shade className={styles.zoomShade} />
        <span data-zoom-meta className={styles.meta}>
          <span data-name className={styles.brand} />
          <span data-field className={styles.field} />
        </span>
      </div>
    </section>
  );
}

function AkyaFace({ sizes }: { sizes: string }) {
  return (
    <>
      <Image
        src="/brand/akya-veri-merkezi.jpg"
        alt=""
        fill
        quality={90}
        sizes={sizes}
        loading="eager"
        draggable={false}
        className={styles.akyaImg}
      />
      <span className={styles.akyaShade} />
    </>
  );
}
