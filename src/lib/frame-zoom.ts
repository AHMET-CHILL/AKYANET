/**
 * Kart → sayfa geçişi. Ana sayfadaki çözüm kartı bulunduğu yerden, açılacak
 * aile sayfasının üstündeki yuvarlak çerçeveye büyür; kartın 3B modeli de
 * sayfadaki model alanına taşınır.
 *
 * Beklemesiz olması için:
 *  - sayfaya animasyonun ortasında geçilir (sayfa, örtünün altında yüklenir);
 *  - arkadaki sayfa o ana kadar beyaza karışır, sayfa değişimi görünmez;
 *  - modelin son görüntüsü sayfadaki kadrajla önceden çizilir (heroSnapshot),
 *    kartın görüntüsü yol boyunca ona karışır: sonda sıçrama olmaz;
 *  - sayfa aynı 3B çiziciyi kullandığı için ilk karesi hemen gelir, örtü kalkar;
 *  - örtü sayfanın yazılarını da taşır: sayfa geç gelse bile ekranda son hâl durur
 *    (geliştirme sunucusunda ilk açılışta saniyeler sürebilir).
 */

const HEADER_H = 68;
const DURATION = 700;
const NAVIGATE_AT = 0.5;

/** Çerçeveli alan: globals.css --frame-gap / --frame-radius ile aynı formül. */
export function frameBox(W: number, H: number) {
  const gap = Math.min(28, Math.max(12, W * 0.02));
  const radius = Math.min(36, Math.max(20, W * 0.026));
  return { x: gap, y: HEADER_H + gap, w: W - gap * 2, h: H - HEADER_H - gap * 2, radius };
}

/** Aile sayfası hero'sunda modelin alanı: geniş ekranda sağ yarı, dar ekranda üst %55
 *  (cozumler/[slug]/page.module.css .frame ile aynı) */
export function modelBox(W: number, H: number) {
  const f = frameBox(W, H);
  return W > 900 ? { x: f.x + f.w / 2, y: f.y, w: f.w / 2, h: f.h } : { x: f.x, y: f.y, w: f.w, h: f.h * 0.55 };
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (a: number, b: number, t: number) => {
  const x = clamp01((t - a) / (b - a));
  return x * x * (3 - 2 * x);
};
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

type Rect = { left: number; top: number; width: number; height: number };

type Options = {
  card: Rect;
  radius: number;
  /** Kartın model alanı ve o anki görüntüsü */
  model: Rect;
  snapshot: string;
  /** Aynı modelin sayfadaki kadrajla çizilmiş görüntüsü */
  heroSnapshot: string;
  /** Sayfanın üst kısmındaki yazılar (cozumler/[slug] hero ile aynı) */
  text: { group: string; title: string; lead: string; count: string; action: string };
  navigate: () => void;
};

let running = false;

export function cardToHero({ card, radius, model, snapshot, heroSnapshot, text, navigate }: Options) {
  if (running) return;
  running = true;
  // Sayfa kendi yazı animasyonunu yapmasın: yazılar örtüden olduğu gibi devralınır
  document.documentElement.dataset.cardTransition = "";

  const layer = (z: number, styles: Partial<CSSStyleDeclaration>) => {
    const el = document.createElement("div");
    el.setAttribute("aria-hidden", "true");
    Object.assign(el.style, { position: "fixed", zIndex: String(z), pointerEvents: "none" }, styles);
    document.body.append(el);
    return el;
  };
  // Arkadaki sayfa beyaza karışır (menünün altında kalır)
  const veil = layer(39, { left: "0", top: "0", right: "0", bottom: "0", background: "#fff", opacity: "0" });
  const shell = layer(40, {
    overflow: "hidden",
    background: "radial-gradient(90% 80% at 70% 40%, #ffffff 0%, #e9eef6 80%)",
  });
  const img = (src: string) => {
    const i = document.createElement("img");
    i.alt = "";
    i.src = src;
    Object.assign(i.style, { position: "fixed", zIndex: "41", objectFit: "contain", pointerEvents: "none" });
    document.body.append(i);
    return i;
  };
  // Sayfanın yazıları (page.module.css .text ile aynı ölçüler)
  const copy = layer(41, { display: "grid", alignContent: "end", opacity: "0", color: "var(--ink)" });
  const el = (tag: string, css: Partial<CSSStyleDeclaration>, content: string) => {
    const e = document.createElement(tag);
    e.textContent = content;
    Object.assign(e.style, { margin: "0" }, css);
    return e;
  };
  const textBox = document.createElement("div");
  // Aile sayfasındaki .text ile aynı pay (cozumler/[slug]/page.module.css)
  Object.assign(textBox.style, { padding: "0 clamp(24px, 4vw, 64px) clamp(28px, 7vh, 80px) var(--frame-x)" });
  const actions = document.createElement("div");
  Object.assign(actions.style, { display: "flex", alignItems: "center", gap: "18px", marginTop: "28px" });
  actions.append(
    el(
      "span",
      {
        display: "inline-flex",
        alignItems: "center",
        height: "46px",
        padding: "0 22px",
        borderRadius: "var(--radius-btn)",
        background: "var(--navy)",
        color: "#fff",
        fontSize: "15px",
        fontWeight: "500",
      },
      text.action,
    ),
    el("span", { fontSize: "15px", color: "var(--ink-soft)" }, text.count),
  );
  textBox.append(
    el("p", { marginBottom: "12px", fontSize: "15px", color: "var(--ink-soft)" }, text.group),
    el(
      "p",
      {
        maxWidth: "12em",
        fontSize: "clamp(40px, 6vw, 80px)",
        lineHeight: "1",
        fontWeight: "650",
        letterSpacing: "-0.04em",
        textWrap: "balance",
      } as Partial<CSSStyleDeclaration>,
      text.title,
    ),
    el(
      "p",
      {
        maxWidth: "32em",
        marginTop: "18px",
        fontSize: "clamp(16px, 1.5vw, 19px)",
        lineHeight: "1.55",
        color: "var(--ink-soft)",
        textWrap: "pretty",
      } as Partial<CSSStyleDeclaration>,
      text.lead,
    ),
    actions,
  );
  copy.append(textBox);

  const fromImg = img(snapshot);
  const toImg = img(heroSnapshot);
  toImg.style.opacity = "0";

  const startPath = location.pathname;
  const start = performance.now();
  let navigated = false;
  let done = false;

  const place = (t: number) => {
    const W = document.documentElement.clientWidth;
    const H = window.innerHeight;
    const f = frameBox(W, H);
    const m = modelBox(W, H);
    veil.style.opacity = String(smooth(0, NAVIGATE_AT - 0.05, t));
    Object.assign(shell.style, {
      left: `${lerp(card.left, f.x, t)}px`,
      top: `${lerp(card.top, f.y, t)}px`,
      width: `${lerp(card.width, f.w, t)}px`,
      height: `${lerp(card.height, f.h, t)}px`,
      borderRadius: `${lerp(radius, f.radius, t)}px`,
    });
    const box = {
      left: `${lerp(model.left, m.x, t)}px`,
      top: `${lerp(model.top, m.y, t)}px`,
      width: `${lerp(model.width, m.w, t)}px`,
      height: `${lerp(model.height, m.h, t)}px`,
    };
    Object.assign(fromImg.style, box);
    Object.assign(toImg.style, box);
    const mix = smooth(0.2, 0.75, t);
    fromImg.style.opacity = String(1 - mix);
    toImg.style.opacity = String(mix);
    // Yazılar son yerlerinde, çerçeve büyürken belirir (dar ekranda sayfa düzeni farklı: gösterilmez)
    const wide = W > 900;
    Object.assign(copy.style, { left: `${f.x}px`, top: `${f.y}px`, width: `${wide ? f.w / 2 : 0}px`, height: `${f.h}px` });
    copy.style.opacity = wide ? String(smooth(0.55, 1, t)) : "0";
  };
  place(0);

  const finish = () => {
    done = true;
    const fade = { duration: 220, easing: "ease-out" } as const;
    const els = [veil, shell, fromImg, toImg, copy];
    els.slice(1).forEach((el) => el.animate([{ opacity: el.style.opacity || "1" }, { opacity: 0 }], fade));
    veil.animate([{ opacity: 1 }, { opacity: 0 }], fade).finished.finally(() => {
      els.forEach((el) => el.remove());
      running = false;
      delete document.documentElement.dataset.cardTransition;
    });
  };

  const tick = (now: number) => {
    if (done) return;
    const raw = clamp01((now - start) / DURATION);
    place(ease(raw));
    if (!navigated && raw >= NAVIGATE_AT) {
      navigated = true;
      navigate();
    }
    if (raw >= 1) {
      const ready = location.pathname !== startPath && document.querySelector("[data-family-model][data-ready]");
      if (ready || now - start > DURATION + 4000) {
        finish();
        return;
      }
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
