"use client";

import { Link, useLocale, useT } from "@/i18n/client";
import { useLocalizedRouter } from "@/i18n/client";
import { familiesIn, groupName } from "@/i18n/data";
import { homeTx } from "@/i18n/home";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { cardToHero, modelBox } from "@/lib/frame-zoom";
import { network } from "@/lib/network";
import { processIntro, processSteps } from "@/lib/process";
import { solutionFamilies } from "@/lib/solutions";
import { ContactForm, ContactInfo, ContactSection, PinIcon } from "./contact-block";
import { ProcessSteps } from "./family/process-steps";
import { NetworkMap } from "./network-map";
import type { Slot, TurntableFloor } from "./ring/floor";
import type { CardModels } from "./ring/renderer";
import { clock, getCardModels, warmCardModels } from "./ring/shared";
import styles from "./solution-ring.module.css";

const N = solutionFamilies.length;
const STEP = (Math.PI * 2) / N;
const AUTO_MS = 5000; // otomatik dönüş aralığı
const PERSPECTIVE = 1800; // solution-ring.module.css .stage ile aynı
const SLEEVE = 26; // pistonun sabit gövdesi (ring/floor.ts ile aynı)
const LIFT = 44; // öndeki kartın pistonunun uzama miktarı

/* Çalışma yaklaşımına kaydırma yolculuğu (ekran yüksekliği birimi) */
const RING = 0.3; // halka olduğu gibi durur
const GATHER = [0.3, 0.9]; // kartlar merkeze kayıp tek desteye toplanır
const TILT = [0.85, 1.55]; // tabla kalkar; en üstteki kart kadranın ortasındaki yüz olur
const DIAL = 1.55; // adımlar başlar
const STEP_U = 0.8; // her adım
const HOLD = 0.45;
const STEPS_END = DIAL + processSteps.length * STEP_U;
const MAP = [STEPS_END + 0.1, STEPS_END + 0.9]; // kadran Ankara'daki konum halkasına dönüşür, harita çizilir
const CITIES = [MAP[1], MAP[1] + 1.3]; // İstanbul, İzmir
const ZOOM = [CITIES[1] + 0.35, CITIES[1] + 1.35]; // harita Ankara'ya yakınlaşır, halka adres işareti olur, iletişim açılır
const JOURNEY = ZOOM[1] + HOLD;
const ZOOM_SCALE = 7;
const MAP_MS = 2250; // harita zaman çizelgesi (anime.js, kaydırmayla ilerler)
/* Harita kutusunun viewBox'ı (network-map.tsx) ve Ankara noktası */
const MAP_VB = { x: -60, y: -70, w: 1120, h: 564.2 };
const ANKARA = { x: 381.0, y: 151.2, ring: 14 };
const DESKTOP = "(min-width: 901px)";
const ARC_MS = 5000; // kadran zaman çizelgesi (anime.js, kaydırmayla ilerler)
const TICKS = 60;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const span = (v: number, [a, b]: number[]) => clamp01((v - a) / (b - a));
const easeIO = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
const smooth = (a: number, b: number, v: number) => {
  const x = clamp01((v - a) / (b - a));
  return x * x * (3 - 2 * x);
};

function subscribeDesktop(cb: () => void) {
  const mq = window.matchMedia(DESKTOP);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

const norm = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

/**
 * Çözüm alanlarımız: 8 alanın kartı yatay dönen bir halkada (döner tabla gibi,
 * dışarıdan ve hafif yukarıdan bakılır). Her kartta alanın 3B modeli var;
 * öndeki kart büyük ve "İncele" bağlantısı görünür. Sürükleyerek, oklarla ya da
 * karta tıklayarak çevrilir; boşta yavaşça kendisi döner. Öndeki karta
 * tıklayınca kart, aile sayfasının üst çerçevesine büyür (lib/frame-zoom.ts).
 * Kartlar, three.js ile çizilen döner tablanın üstünde pistonlara oturur;
 * öne gelen kartın pistonu uzayıp kartı yukarı iter (ring/floor.ts).
 *
 * Çalışma yaklaşımımız (geniş ekran): bölüm kaydırma boyunca sabit kalır.
 * Halka durur, 8 kart tablanın yüzeyinde merkeze kayıp tek bir desteye
 * toplanır. Tabla kalkıp ekrana dönük bir kadrana dönüşürken en üstteki kart
 * kadranın ortasındaki beyaz yüz olur, alttakiler solar. Kaydırdıkça kadranın
 * mavi yayı 5 adım boyunca ilerler, o yüzde etkin adımın metni yazar.
 * Yukarı kaydırınca deste dağılır, kartlar halkadaki yerlerine döner.
 *
 * Hizmet ağı: yay tamamlanınca kadran küçülüp haritada Ankara'nın üstündeki
 * konum halkası olur; Türkiye sınırı çizilir, Ankara'dan İstanbul ve İzmir'e
 * hatlar gider.
 *
 * Projeniz mi var?: harita Ankara'ya doğru büyüyüp ekranın dışına taşarak solar;
 * Ankara'nın konum halkası haritadan ayrılıp küçük bir adres işaretine dönüşür
 * ve iletişim bilgilerindeki adresin yanına oturur, sağda form belirir.
 * Dar ekranda halka aynı kalır, adımlar, harita ve iletişim alt alta gelir.
 */
export function SolutionRing() {
  const router = useLocalizedRouter();
  const locale = useLocale();
  const t = useT();
  const families = familiesIn(locale);
  const translated = locale === "tr" ? null : homeTx[locale];
  const process = translated?.process ?? processIntro;
  const steps = translated
    ? processSteps.map((step, i) => ({ ...step, name: translated.process.steps[i].name, text: translated.process.steps[i].text }))
    : processSteps;
  const net = translated ? { ...network, ...translated.network } : network;
  const total = families.reduce((n, family) => n + family.subs.length, 0);
  const ui =
    locale === "en"
      ? {
          solutions: "Our solution areas",
          lead: `From digital infrastructure to sustainability analysis: ${N} areas, ${total} solutions.`,
          prev: "Previous area",
          next: "Next area",
          review: "View",
          subs: (n: number) => `${n} solutions`,
        }
      : locale === "it"
        ? {
            solutions: "Le nostre aree di soluzione",
            lead: `Dall'infrastruttura digitale all'analisi di sostenibilità: ${N} aree, ${total} soluzioni.`,
            prev: "Area precedente",
            next: "Area successiva",
            review: "Scopri",
            subs: (n: number) => `${n} soluzioni`,
          }
        : {
            solutions: "Çözüm alanlarımız",
            lead: `Dijital altyapıdan sürdürülebilirlik analizine ${N} alan, ${total} alt çözüm.`,
            prev: "Önceki alan",
            next: "Sonraki alan",
            review: "İncele",
            subs: (n: number) => `${n} alt çözüm`,
          };
  const [front, setFront] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [loc, setLoc] = useState<string | undefined>(undefined);
  const headCRef = useRef<HTMLDivElement>(null);
  const netRef = useRef<HTMLDivElement>(null);
  const netPanelRef = useRef<HTMLDivElement>(null);
  const headDRef = useRef<HTMLDivElement>(null);
  const contactInfoRef = useRef<HTMLDivElement>(null);
  const contactFormRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const pinSlotRef = useRef<HTMLSpanElement>(null);
  const desktop = useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(DESKTOP).matches,
    () => false,
  );
  const sectionRef = useRef<HTMLElement>(null);
  const headARef = useRef<HTMLDivElement>(null);
  const headBRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null); // kenarlardaki oklar
  const counterRef = useRef<HTMLSpanElement>(null);
  const dialRef = useRef<HTMLDivElement>(null);
  const dialTextRef = useRef<HTMLDivElement>(null);
  const journeyOn = useRef(false); // geçiş başladı: halka etkileşimi kapalı
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const canvasRefs = useRef<(HTMLCanvasElement | null)[]>([]);
  const floorRef = useRef<HTMLCanvasElement>(null);
  const modelsRef = useRef<CardModels | null>(null);
  const target = useRef(0); // hedef açı (sürekli)
  const frontRef = useRef(0);
  const hold = useRef(false); // fare üstünde / odakta / geçişte: otomatik dönüş durur
  const dragged = useRef(false);
  const lastTurn = useRef(0);

  // Belirli karta en kısa yoldan dön
  const turnTo = (i: number) => {
    const goal = -i * STEP;
    target.current += norm(goal - target.current);
    frontRef.current = ((i % N) + N) % N;
    setFront(frontRef.current);
    lastTurn.current = performance.now();
  };
  const step = (d: number) => turnTo(frontRef.current + d);

  // Öndeki kartın sayfası önceden hazırlanır: tıklayınca beklemesin
  useEffect(() => {
    router.prefetch(`/cozumler/${families[front].slug}`);
  }, [families, front, router]);

  // Öne gelen kart (anime.js): yazıları sırayla belirir, alt çözüm sayısı sayarak artar
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = cardRefs.current[front];
    const countEl = card?.querySelector<HTMLElement>("[data-count]");
    if (!card || !countEl) return;
    const n = families[front].subs.length;
    const label = ui.subs;
    let cancelled = false;
    let anims: { revert(): unknown }[] = [];
    import("animejs").then(({ animate, stagger }) => {
      if (cancelled) return;
      const parts = card.querySelectorAll<HTMLElement>("[data-reveal]");
      const counter = { v: 0 };
      anims = [
        animate(parts, {
          opacity: [0, 1],
          translateY: [10, 0],
          duration: 520,
          delay: stagger(70, { start: 140 }),
          ease: "outCubic",
        }),
        animate(counter, {
          v: n,
          duration: 800,
          delay: 120,
          ease: "outExpo",
          onUpdate: () => (countEl.textContent = label(Math.round(counter.v))),
        }),
      ];
    });
    return () => {
      cancelled = true;
      anims.forEach((a) => a.revert());
      countEl.textContent = label(n);
    };
  }, [families, front, ui.subs]);

  // Kadranın ortasındaki yazı adım değişince yumuşakça yenilenir (anime.js)
  useEffect(() => {
    const el = dialTextRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let a: { revert(): unknown } | null = null;
    let cancelled = false;
    import("animejs").then(({ animate, stagger }) => {
      if (cancelled) return;
      a = animate(el.children, { opacity: [0, 1], translateY: [10, 0], duration: 450, delay: stagger(60), ease: "outCubic" });
    });
    return () => {
      cancelled = true;
      a?.revert();
    };
  }, [stepIdx]);

  useEffect(() => {
    const stage = stageRef.current;
    const section = sectionRef.current;
    if (!stage || !section) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let disposed = false;
    let visible = false;
    let raf = 0;
    let angle = target.current;
    const ctxs: (CanvasRenderingContext2D | null)[] = [];
    const lifts = families.map((_, i) => (i === frontRef.current ? 1 : 0));
    let floor: TurntableFloor | null = null;
    let floorSize = "";
    let shownU = -1;
    let lastStep = -1;
    let arc: { seek(t: number): unknown; revert(): unknown } | null = null;
    let mapTl: { seek(t: number): unknown; revert(): unknown } | null = null;
    let lastLoc: string | undefined;
    let contactTop = -1; // iletişim bloğunun dikey yeri
    let lastShift = -1; // son ekranın dikey ortalama kayması
    lastTurn.current = performance.now();

    // Kadranın yayı ve ölçek çizgileri: kaydırmayla ilerleyen anime.js zaman çizelgesi
    const dialEl = dialRef.current;
    if (dialEl)
      import("animejs").then(({ createTimeline, stagger }) => {
        if (disposed) return;
        const tl = createTimeline({ autoplay: false });
        tl.add(dialEl.querySelector("[data-arc]")!, { strokeDashoffset: [1, 0], duration: ARC_MS, ease: "linear" }, 0);
        tl.add([...dialEl.querySelectorAll("[data-lit]")], { opacity: [0, 1], duration: 140, delay: stagger(ARC_MS / TICKS) }, 0);
        arc = tl as unknown as typeof arc;

        // Harita: sınır ve şehir hatları
        const svg = netRef.current?.querySelector("svg");
        if (svg) {
          const q = (sel: string) => [...svg.querySelectorAll(sel)];
          const m = createTimeline({ autoplay: false, defaults: { ease: "inOutQuad" } });
          m.add(q('[data-draw="outline"]'), { strokeDashoffset: [1, 0], duration: 900 }, 0)
            .add(q('[data-show="ankara"]'), { opacity: [0, 1], duration: 250 }, 700)
            .add(q('[data-draw="istanbul"]'), { strokeDashoffset: [1, 0], duration: 450 }, 1000)
            .add(q('[data-show="istanbul"]'), { opacity: [0, 1], duration: 200 }, 1400)
            .add(q('[data-draw="izmir"]'), { strokeDashoffset: [1, 0], duration: 450 }, 1650)
            .add(q('[data-show="izmir"]'), { opacity: [0, 1], duration: 200 }, 2050);
          svg.dataset.armed = "";
          mapTl = m as unknown as typeof mapTl;
        }
      });

    // Sürükleme
    let drag: { x: number; base: number; id: number } | null = null;
    const radius = () => Math.min(stage.clientWidth * 0.43, 640);
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 || journeyOn.current) return;
      drag = { x: e.clientX, base: target.current, id: e.pointerId };
      dragged.current = false;
    };
    const onMove = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 6 && !dragged.current) {
        dragged.current = true;
        stage.setPointerCapture(e.pointerId);
      }
      if (dragged.current) target.current = drag.base + dx / (radius() * 1.1);
    };
    const onUp = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      drag = null;
      if (dragged.current) turnTo(Math.round(-target.current / STEP));
    };
    stage.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);

    let tick = 0;
    const frame = (now: number) => {
      raf = 0;
      if (!visible || disposed) return;
      tick++;
      const t = clock();

      // Kaydırma yolculuğu (yalnız geniş ekran)
      const isDesktop = window.matchMedia(DESKTOP).matches;
      const rawU = isDesktop ? Math.min(JOURNEY, Math.max(0, -section.getBoundingClientRect().top / window.innerHeight)) : 0;
      shownU = shownU < 0 || reduce ? rawU : shownU + (rawU - shownU) * 0.14;
      if (Math.abs(rawU - shownU) < 0.0005) shownU = rawU;
      const u = shownU;
      const gather = easeIO(span(u, GATHER));
      const tilt = easeIO(span(u, TILT));
      const progress = clamp01((u - DIAL) / (steps.length * STEP_U));
      const mm = easeIO(span(u, MAP)); // kadran → Ankara
      const cc = span(u, CITIES); // şehirler
      const zz = easeIO(span(u, ZOOM)); // Ankara'ya yakınlaşma, iletişim
      const zp = easeIO(smooth(0, 0.72, span(u, ZOOM))); // işaretin yolu: yazılar belirmeden yerine varır
      journeyOn.current = u > RING + 0.01;

      if (!reduce && !hold.current && !drag && !journeyOn.current && now - lastTurn.current > AUTO_MS) step(1);
      angle += (target.current - angle) * (reduce ? 1 : 0.075);

      const W = stage.clientWidth;
      const H = stage.clientHeight;
      const R = radius();
      const cardW = cardRefs.current[0]?.offsetWidth ?? 300;
      const cardH = cardRefs.current[0]?.offsetHeight ?? 400;
      // Tabla yüzeyi: öndeki kartın alt kenarı sahnenin ~%74'üne gelecek şekilde;
      // tablanın ön kenarı sahnenin içinde kalır (dünya y, sahne ortasına göre)
      const floorY = -H * 0.24 - (SLEEVE + LIFT);
      const slots: Slot[] = [];
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const models = modelsRef.current;
      // Kadran ve çevresindeki adım adları sahneye sığsın
      const dialR = Math.min(H * 0.32, W * 0.22);
      const dialY = H * 0.01;
      const face = dialR * 1.56; // kadranın ortasındaki yüzün çapı (yay çemberinin içi)
      const deckZ = -R * 1.25; // tablanın merkezi
      const deckY = floorY + SLEEVE + cardH / 2;
      const front = frontRef.current;

      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        const th = norm(i * STEP + angle);
        const c = Math.cos(th);
        const s = Math.sin(th);
        const depth = (1 - c) / 2; // 0 önde, 1 arkada
        const x = s * R;
        const z = -(1 - c) * R * 1.25;
        // Piston: öne gelen kartınki uzar (geçişte hepsi iner)
        lifts[i] += ((i === front && !journeyOn.current ? 1 : 0) - lifts[i]) * (reduce ? 1 : 0.07);
        const lift = lifts[i] * LIFT;
        const ringRot = -s * 24;
        const ringY = floorY + SLEEVE + lift + cardH / 2;

        // Toplanma: kart tablanın yüzeyinde merkeze kayar; destede öndeki en üstte,
        // ötekiler arkasında hafif kaymış durur
        const order = (i - front + N) % N; // 0 = destenin üstü
        const fan = order === 0 ? 0 : (order <= N / 2 ? order : order - N) * 10;
        let px = x + (fan - x) * gather;
        let pz = z + (deckZ - order * 3 - z) * gather;
        let py = ringY + (deckY - ringY) * gather + order * 4 * gather;
        let rot = ringRot * (1 - gather) + fan * 0.25 * gather;
        let sx = 1;
        let sy = 1;
        let round = 0;
        let alpha = 1;
        let content = 1;
        if (tilt > 0) {
          if (order === 0) {
            // En üstteki kart kadranın ortasına gelir ve dairesel yüze dönüşür
            px += (0 - px) * tilt;
            pz += (0 - pz) * tilt;
            py += (dialY - py) * tilt;
            rot *= 1 - tilt;
            sx = 1 + (face / cardW - 1) * tilt;
            sy = 1 + (face / cardH - 1) * tilt;
            round = tilt;
            content = 1 - smooth(0, 0.35, tilt);
          } else {
            alpha = 1 - smooth(0, 0.45, tilt);
          }
        }
        card.style.transform = `translate(-50%, -50%) translate3d(${px.toFixed(1)}px, ${(-py).toFixed(1)}px, ${pz.toFixed(1)}px) rotateY(${rot.toFixed(2)}deg) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
        card.style.borderRadius = round > 0 ? `max(22px, ${(round * 50).toFixed(2)}%)` : "";
        if (order === 0) alpha *= 1 - smooth(0, 0.3, mm);
        card.style.opacity = alpha < 1 ? alpha.toFixed(3) : "";
        card.style.visibility = alpha <= 0.001 ? "hidden" : "";
        card.style.setProperty("--content", content.toFixed(3));
        card.style.pointerEvents = journeyOn.current ? "none" : "";
        // Pistonlar kartla birlikte gelir; tabla kalkarken içine çekilir
        slots.push({ x: px, z: pz, lift, rot: (-rot * Math.PI) / 180, width: cardW, keep: 1 - smooth(0, 0.3, tilt) });
        // Kart opak kalır; arkadakiler üstlerine gelen beyaz örtüyle soluklaşır (destede örtü yok)
        card.style.setProperty("--fade", (depth * 0.7 * (1 - gather)).toFixed(3));
        card.style.zIndex = String(journeyOn.current ? 200 - order : Math.round(100 - depth * 100));

        const cv = canvasRefs.current[i];
        if (!models || !cv || tilt >= 0.4) return;
        const w = Math.round(cv.clientWidth * dpr);
        const h = Math.round(cv.clientHeight * dpr);
        if (w < 2 || h < 2) return;
        // Öndeki kart her karede çizilir; arkadakiler yavaş döndüğü için sırayla,
        // her karede ikisi (her biri 4 karede bir). İlk kez ya da boyut değişince hemen.
        const fresh = !cv.dataset.ready || cv.width !== w || cv.height !== h;
        const due = i === frontRef.current || fresh || reduce || i === tick % N || i === (tick + N / 2) % N;
        if (!due) return;
        if (cv.width !== w || cv.height !== h) {
          cv.width = w;
          cv.height = h;
        }
        models.ensure(w, h);
        models.render(families[i].slug, w, h, t, i === frontRef.current, !reduce);
        const ctx = (ctxs[i] ??= cv.getContext("2d"));
        if (!ctx || models.lost) return;
        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(models.canvas, 0, models.canvas.height - h, w, h, 0, 0, w, h);
        cv.dataset.ready = "";
      });

      // Tabla ve pistonlar
      const fc = floorRef.current;
      if (floor && fc) {
        const dprF = Math.min(window.devicePixelRatio || 1, 1.5);
        const size = `${W}x${H}x${dprF}`;
        if (size !== floorSize) {
          floorSize = size;
          floor.resize(W, H, PERSPECTIVE, dprF);
        }
        floor.render(floorY, R, R * 1.25, -R * 1.25, angle, slots, {
          keep: 1,
          tilt,
          center: { x: 0, y: dialY, z: 0 },
          radius: dialR,
        });
        fc.dataset.ready = "";
        fc.style.opacity = mm > 0 ? String(1 - smooth(0, 0.35, mm)) : "";

        // Kadranın yayı, ölçek çizgileri ve yazıları: dik duran tablanın üstünde
        const dial = dialRef.current;
        // Harita kutusu ve Ankara'nın ekrandaki yeri
        const boxW = W * 0.6;
        const boxH = (boxW * MAP_VB.h) / MAP_VB.w;
        const boxL = W * 0.37;
        const boxT = H / 2 - boxH / 2 + 10;
        const k = boxW / MAP_VB.w;
        const ankX = boxL + (ANKARA.x - MAP_VB.x) * k;
        const ankY = boxT + (ANKARA.y - MAP_VB.y) * k;
        const net = netRef.current;
        if (net) {
          Object.assign(net.style, { left: `${boxL}px`, top: `${boxT}px`, width: `${boxW}px`, height: `${boxH}px` });
          // Yakınlaşma: Ankara noktası etrafında büyür, Ankara adres işaretinin yerine kayar
          const slot = pinSlotRef.current;
          let tx = ankX;
          let ty = ankY;
          if (slot && zz > 0) {
            const sr = stage.getBoundingClientRect();
            const pr = slot.getBoundingClientRect();
            tx = pr.left - sr.left + pr.width / 2;
            ty = pr.top - sr.top + pr.height / 2;
          }
          const sc = 1 + (ZOOM_SCALE - 1) * zz;
          net.style.transformOrigin = `${(ankX - boxL).toFixed(1)}px ${(ankY - boxT).toFixed(1)}px`;
          net.style.transform =
            zz > 0
              ? `translate(${((tx - ankX) * zp).toFixed(1)}px, ${((ty - ankY) * zp).toFixed(1)}px) scale(${sc.toFixed(4)})`
              : "";
          if (zz > 0) net.dataset.zoom = "";
          else delete net.dataset.zoom;
          const vis = smooth(0, 0.25, mm) * (1 - smooth(0.1, 0.7, zz));
          net.style.opacity = String(vis);
          net.style.visibility = vis <= 0 ? "hidden" : "visible";
          mapTl?.seek(u < CITIES[0] ? smooth(0.15, 1, mm) * 1000 : 1000 + cc * (MAP_MS - 1000));
        }
        // Konum halkası → adres işareti: haritadan ayrılır, iletişimdeki yerine oturur
        const pin = pinRef.current;
        if (pin && net) {
          const show = zz > 0;
          pin.style.visibility = show ? "visible" : "hidden";
          if (show) {
            const slot = pinSlotRef.current;
            const sr = stage.getBoundingClientRect();
            const pr = slot?.getBoundingClientRect();
            const tx = pr ? pr.left - sr.left + pr.width / 2 : ankX;
            const ty = pr ? pr.top - sr.top + pr.height / 2 : ankY;
            const d0 = (ANKARA.ring + 1) * 2 * k; // haritadaki halkanın çapı (çizgi dahil)
            const d1 = pr?.width || 40;
            const d = d0 + (d1 - d0) * zp;
            const m = smooth(0.35, 0.9, zp); // halka → işaret
            Object.assign(pin.style, {
              width: `${d}px`,
              height: `${d}px`,
              left: `${ankX + (tx - ankX) * zp - d / 2}px`,
              top: `${ankY + (ty - ankY) * zp - d / 2}px`,
              borderWidth: `${(2 * k * (1 - m)).toFixed(2)}px`,
            });
            pin.style.setProperty("--m", m.toFixed(3));
            pin.style.setProperty("--dot", `${(9 * k).toFixed(1)}px`);
          }
        }

        const where = cc >= 0.6 ? "izmir" : cc >= 0.2 ? "istanbul" : mm > 0.5 ? "ankara" : undefined;
        if (where !== lastLoc) {
          lastLoc = where;
          setLoc(where);
        }

        if (dial) {
          // Kadran küçülüp Ankara'daki konum halkasına oturur (yay çemberi r=84 / 300)
          const full = dialR * 2 * 1.5;
          const small = (ANKARA.ring * k * 300) / 84;
          const size = full + (small - full) * mm;
          const cx = W / 2 + (ankX - W / 2) * mm;
          const cy = H / 2 - dialY + (ankY - (H / 2 - dialY)) * mm;
          dial.style.width = `${size}px`;
          dial.style.height = `${size}px`;
          dial.style.left = `${cx - size / 2}px`;
          dial.style.top = `${cy - size / 2}px`;
          dial.style.setProperty("--r", `${dialR}px`);
          dial.style.setProperty("--deco", String(1 - smooth(0, 0.4, mm)));
          const show = smooth(TILT[1] - 0.2, TILT[1], u) * (1 - smooth(0.85, 1, mm));
          dial.style.opacity = String(show);
          dial.style.visibility = show <= 0 ? "hidden" : "visible";
          arc?.seek(progress * ARC_MS);
          const a = Math.min(steps.length - 1, Math.floor(progress * steps.length));
          if (a !== lastStep) {
            lastStep = a;
            setStepIdx(a);
          }
        }
      }

      // Başlık değişir, halkanın okları kaybolur
      // Önce eski başlık tamamen solar, sonra yenisi gelir (üst üste binmez)
      const swap = smooth(0.4, 0.62, u);
      const swapIn = smooth(0.66, 0.9, u);
      if (headARef.current) {
        headARef.current.style.opacity = String(1 - swap);
        headARef.current.style.visibility = swap >= 1 ? "hidden" : "visible";
      }
      // Çalışma yaklaşımı → hizmet ağı
      const bOut = smooth(MAP[0], MAP[0] + 0.25, u);
      const cIn = smooth(MAP[0] + 0.3, MAP[0] + 0.55, u);
      // Hizmet ağı → Projeniz mi var?
      const zl = span(u, ZOOM);
      const cOut = smooth(0, 0.25, zl);
      const dIn = smooth(0.3, 0.55, zl);
      if (headBRef.current) {
        const o = swapIn * (1 - bOut);
        headBRef.current.style.opacity = String(o);
        headBRef.current.style.visibility = o <= 0 ? "hidden" : "visible";
      }
      if (headCRef.current) {
        const o = cIn * (1 - cOut);
        headCRef.current.style.opacity = String(o);
        headCRef.current.style.visibility = o <= 0 ? "hidden" : "visible";
      }
      if (headDRef.current) {
        headDRef.current.style.opacity = String(dIn);
        headDRef.current.style.visibility = dIn <= 0 ? "hidden" : "visible";
      }
      const infoIn = smooth(0.62, 0.95, zl);
      if (contactInfoRef.current) {
        contactInfoRef.current.style.opacity = String(infoIn);
        contactInfoRef.current.style.visibility = infoIn <= 0 ? "hidden" : "visible";
      }
      // İletişim bloğunun yeri ve altındaki boşluk
      const info = contactInfoRef.current;
      const form = contactFormRef.current;
      if (info && form) {
        // Başlığın hemen altında
        const goal = Math.max(24, Math.min(64, H * 0.06));
        if (goal !== contactTop) {
          contactTop = goal;
          info.style.top = form.style.top = `${goal.toFixed(1)}px`;
        }
        // Son ekran (başlık + iletişim) sabit ekranda dikey ortalanır: üstte ve
        // altta eşit boşluk kalır, sonraki bölüm sabit ekranın içine kaymaz.
        // Form adımı değişip yükseklik değişince yenilenir.
        const used = Math.max(info.offsetTop + info.offsetHeight, form.offsetTop + form.offsetHeight);
        const empty = Math.max(0, H - used);
        const head = section.querySelector<HTMLElement>("header");
        const above = head ? head.offsetTop - 68 : 0; // menünün altından başlığa
        const shift = Math.max(0, (empty - above) / 2) * smooth(0, 0.6, zl);
        if (Math.abs(shift - lastShift) > 0.5) {
          lastShift = shift;
          (section.firstElementChild as HTMLElement).style.setProperty("--shift", `${shift.toFixed(1)}px`);
        }
      }
      const formIn = smooth(0.55, 1, zl);
      if (contactFormRef.current) {
        const el = contactFormRef.current;
        el.style.opacity = String(formIn);
        el.style.transform = `translateY(${((1 - formIn) * 28).toFixed(1)}px)`;
        el.style.visibility = formIn <= 0 ? "hidden" : "visible";
      }
      if (netPanelRef.current) {
        const o = smooth(MAP[0] + 0.35, MAP[0] + 0.65, u) * (1 - cOut);
        netPanelRef.current.style.opacity = String(o);
        netPanelRef.current.style.visibility = o <= 0 ? "hidden" : "visible";
      }
      for (const el of [controlsRef.current, counterRef.current]) {
        if (!el) continue;
        el.style.opacity = String(1 - swap);
        el.style.visibility = swap >= 1 ? "hidden" : "visible";
      }
      raf = requestAnimationFrame(frame);
    };

    // Tabla (ayrı 3B bağlam) bir kez kurulur; kaydırma sırasında değil, önceden
    const buildFloor = () => {
      if (floor || !floorRef.current) return;
      import("./ring/floor").then(({ TurntableFloor }) => {
        if (disposed || floor || !floorRef.current) return;
        floor = new TurntableFloor(floorRef.current, N);
      });
    };

    // Sayfa açılıp tarayıcı boşta kalınca: modeller kurulur ve derlenir, tabla
    // hazırlanır. Ziyaretçi halkaya geldiğinde ilk kare beklemeden çizilir.
    warmCardModels().then(() => {
      if (disposed) return;
      buildFloor();
    });

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (!visible) return;
        lastTurn.current = performance.now();
        getCardModels().then((m) => {
          if (disposed) return;
          modelsRef.current = m;
          if (visible && !raf) raf = requestAnimationFrame(frame);
        });
        buildFloor();
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(stage);

    return () => {
      disposed = true;
      io.disconnect();
      cancelAnimationFrame(raf);
      stage.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      floor?.dispose();
      arc?.revert();
      mapTl?.revert();
      // Ortak model çizicisi kapatılmaz: aile sayfası da kullanır
    };
    // turnTo/step yalnızca ref'lere ve setFront'a dokunur. Geniş/dar ekran değişince
    // (ve ilk yüklemede geniş ekran bilgisi gelince) kadranla birlikte yeniden kurulur.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [desktop]);

  // Öndeki karta tıklayınca sayfaya gider; arkadakine tıklayınca onu öne getirir
  const onCardClick = (i: number) => (e: React.MouseEvent) => {
    if (journeyOn.current) {
      e.preventDefault();
      return;
    }
    if (dragged.current) {
      e.preventDefault();
      dragged.current = false;
      return;
    }
    if (i !== frontRef.current) {
      e.preventDefault();
      turnTo(i);
      return;
    }
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = cardRefs.current[i];
    const cv = canvasRefs.current[i];
    const models = modelsRef.current;
    if (!card || !cv || !models) return;
    e.preventDefault();
    hold.current = true;

    // Sayfadaki kadrajla son görüntü: model aynı açıda, aynı boyda oraya oturur
    const slug = families[i].slug;
    const m = modelBox(document.documentElement.clientWidth, window.innerHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const hero = models.snapshot(slug, Math.round(m.w * dpr), Math.round(m.h * dpr), clock());

    cardToHero({
      card: card.getBoundingClientRect(),
      radius: 22,
      model: (cv.parentElement ?? cv).getBoundingClientRect(),
      snapshot: cv.toDataURL("image/png"),
      heroSnapshot: hero.toDataURL("image/png"),
      text: {
        group: families[i].group,
        title: families[i].heroTitle,
        lead: families[i].heroLead,
        count: ui.subs(families[i].subs.length),
        action: "Hizmet kapsamını görün",
      },
      navigate: () => router.push(`/cozumler/${slug}`),
    });
  };

  const onKey = (e: React.KeyboardEvent) => {
    // Formda yazarken oklar halkayı çevirmesin
    if ((e.target as HTMLElement).closest("input, textarea, select")) return;
    if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(-1);
    else return;
    e.preventDefault();
  };

  return (
    <>
      <section
        ref={sectionRef}
        className={styles.section}
        data-journey={desktop || undefined}
        style={desktop ? { height: `calc(100svh * ${(1 + JOURNEY).toFixed(2)})` } : undefined}
        aria-labelledby="cozumler-baslik"
      >
        <div className={styles.pin}>
          <header className={styles.head}>
            <div className={styles.heads}>
              <div ref={headARef}>
                <h2 id="cozumler-baslik" className={styles.title}>
                  {ui.solutions}
                </h2>
                <p className={styles.lead}>{ui.lead}</p>
              </div>
              {desktop && (
                <div ref={headBRef} className={styles.headB}>
                  <h2 id="yaklasim-baslik" className={styles.title}>
                    {process.title}
                  </h2>
                  <p className={styles.lead}>{process.lead}</p>
                </div>
              )}
              {desktop && (
                <div ref={headCRef} className={styles.headB}>
                  <h2 id="ag-baslik" className={styles.title}>
                    {net.title}
                  </h2>
                  <p className={styles.lead}>{net.lead}</p>
                </div>
              )}
              {desktop && (
                <div ref={headDRef} className={styles.headB}>
                  <h2 id="iletisim-baslik" className={styles.title}>
                    {t.contact.title}
                  </h2>
                  <p className={styles.lead}>{t.contact.lead}</p>
                </div>
              )}
            </div>
            <span ref={counterRef} className={styles.counter} aria-live="polite">
              {front + 1} / {N}
            </span>
          </header>

          <div
            className={styles.stage}
            ref={stageRef}
            onPointerEnter={(e) => e.pointerType === "mouse" && (hold.current = true)}
            onPointerLeave={() => (hold.current = false)}
            onFocus={() => (hold.current = true)}
            onBlur={() => (hold.current = false)}
            onKeyDown={onKey}
          >
            <canvas ref={floorRef} className={styles.floor} aria-hidden="true" />

            {/* Oklar halkanın iki yanında */}
            <div className={styles.controls} ref={controlsRef}>
              <button type="button" className={styles.arrow} data-side="prev" aria-label={ui.prev} onClick={() => step(-1)}>
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M12.5 4.5 7 10l5.5 5.5" />
                </svg>
              </button>
              <button type="button" className={styles.arrow} data-side="next" aria-label={ui.next} onClick={() => step(1)}>
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M7.5 4.5 13 10l-5.5 5.5" />
                </svg>
              </button>
            </div>

            {/* Kadran: tablanın dik hâlinin üstünde yay, ölçek, adım adları ve ortada metin */}
            {desktop && (
              <div ref={dialRef} className={styles.dial} aria-labelledby="yaklasim-baslik">
                <svg viewBox="-150 -150 300 300" className={styles.dialSvg} aria-hidden="true">
                  <circle r={84} className={styles.track} />
                  <circle r={84} pathLength={1} className={styles.arc} data-arc transform="rotate(-90)" />
                  <g className={styles.deco}>
                    {Array.from({ length: TICKS }, (_, i) => {
                      const a = (i / TICKS) * Math.PI * 2;
                      const major = i % (TICKS / steps.length) === 0;
                      const r0 = major ? 89 : 91;
                      const r1 = major ? 101 : 96;
                      const d = `M${Math.sin(a) * r0} ${-Math.cos(a) * r0} L${Math.sin(a) * r1} ${-Math.cos(a) * r1}`;
                      return (
                        <g key={i}>
                          <path d={d} className={major ? styles.tickMajor : styles.tick} />
                          <path d={d} className={styles.tickLit} data-lit />
                        </g>
                      );
                    })}
                    {steps.map((st, i) => {
                      const a = ((i + 0.5) / steps.length) * Math.PI * 2;
                      const x = Math.sin(a) * 118;
                      const y = -Math.cos(a) * 118;
                      return (
                        <text
                          key={st.name}
                          x={x}
                          y={y}
                          textAnchor={Math.abs(x) < 10 ? "middle" : x > 0 ? "start" : "end"}
                          className={styles.sector}
                          data-active={i === stepIdx || undefined}
                          data-done={i < stepIdx || undefined}
                        >
                          <tspan className={styles.sectorNo}>{String(i + 1).padStart(2, "0")} </tspan>
                          {st.name}
                        </text>
                      );
                    })}
                  </g>
                </svg>
                <div ref={dialTextRef} className={styles.dialText}>
                  <p className={styles.dialNo}>
                    {String(stepIdx + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
                  </p>
                  <h3 className={styles.dialName}>{steps[stepIdx].name}</h3>
                  <p className={styles.dialBody}>{steps[stepIdx].text}</p>
                </div>
              </div>
            )}
            {/* Hizmet ağı: harita ve solda konumlar */}
            {desktop && (
              <>
                <div ref={netRef} className={styles.net}>
                  <NetworkMap active={loc} />
                </div>
                <div ref={netPanelRef} className={styles.netPanel} aria-labelledby="ag-baslik">
                  <p className={styles.netText}>{net.text}</p>
                  <ul className={styles.netList}>
                    {net.locations.map((l) => (
                      <li key={l.key} data-active={loc === l.key || undefined}>
                        {l.name}
                      </li>
                    ))}
                  </ul>
                </div>
                {/* Projeniz mi var?: solda iletişim bilgileri, sağda form; Ankara halkası adres işaretine döner */}
                <div ref={contactInfoRef} className={styles.contactInfo} aria-labelledby="iletisim-baslik">
                  <ContactInfo pinSlot={pinSlotRef} />
                </div>
                <div ref={contactFormRef} className={styles.contactForm}>
                  <ContactForm idPrefix="ana" />
                </div>
                <div ref={pinRef} className={styles.pinMove} aria-hidden="true">
                  <span className={styles.pinDot} />
                  <PinIcon />
                </div>
              </>
            )}
            {families.map((f, i) => (
              <Link
                key={f.slug}
                href={`/cozumler/${f.slug}`}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className={styles.card}
                data-front={i === front || undefined}
                aria-label={`${f.name}: ${ui.subs(f.subs.length)}`}
                onClick={onCardClick(i)}
                onFocus={() => i !== frontRef.current && turnTo(i)}
                draggable={false}
              >
                <span className={styles.model}>
                  <canvas
                    ref={(el) => {
                      canvasRefs.current[i] = el;
                    }}
                    className={styles.canvas}
                  />
                  <span className={styles.count} data-count>
                    {ui.subs(f.subs.length)}
                  </span>
                </span>
                <span className={styles.body}>
                  <span className={styles.name} data-reveal>
                    {f.name}
                  </span>
                  <span className={styles.summary} data-reveal>
                    {f.summary}
                  </span>
                  <span className={styles.foot} data-reveal>
                    <span className={styles.group}>{groupName(f.group, locale)}</span>
                    <span className={styles.cta}>{ui.review}</span>
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Dar ekran: çalışma yaklaşımı halkanın altında, dikey hat */}
      {!desktop && (
        <section className={styles.mobileSteps} aria-labelledby="yaklasim-baslik-m">
          <h2 id="yaklasim-baslik-m" className={styles.title}>
            {process.title}
          </h2>
          <p className={styles.lead}>{process.lead}</p>
          <div className={styles.mobileList}>
            <ProcessSteps steps={steps} />
          </div>
        </section>
      )}
      {!desktop && (
        <section className={styles.mobileSteps} aria-labelledby="ag-baslik-m">
          <h2 id="ag-baslik-m" className={styles.title}>
            {net.title}
          </h2>
          <p className={styles.lead}>{net.lead}</p>
          <p className={styles.netText}>{net.text}</p>
          <div className={styles.mobileMap}>
            <NetworkMap />
          </div>
          <ul className={styles.netList}>
            {net.locations.map((l) => (
              <li key={l.key}>{l.name}</li>
            ))}
          </ul>
        </section>
      )}
      {!desktop && <ContactSection idPrefix="ana-m" />}
    </>
  );
}
