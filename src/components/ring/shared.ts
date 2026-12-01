import { solutionFamilies } from "@/lib/solutions";
import type { CardModels } from "./renderer";

/**
 * Ana sayfadaki kart halkası ile aile sayfasının hero'su aynı 3B çiziciyi
 * kullanır: modeller, ışık ve gölgeler bir kez kurulup derlenir, sayfalar
 * arasında gezinirken korunur. Karttan sayfaya geçişte model aynı hâliyle
 * (aynı açı, aynı yükseklik) devam eder ve sayfa beklemeden çizer.
 */
let shared: Promise<CardModels> | null = null;

export function getCardModels() {
  shared ??= import("./renderer").then(({ CardModels }) => new CardModels(solutionFamilies.map((f) => f.slug)));
  return shared;
}

/** İki sayfada da aynı zaman tabanı: model kaldığı açıdan döner */
export const clock = () => performance.now() / 1000;

/**
 * Halkaya gelmeden önce: çizici kurulur ve her model bir kez derlenip
 * çizilir. Hero'nun açılış dönüşü bitene kadar (sayfa yüklendikten ~2 sn
 * sonra) beklenir; yoksa çizicinin kurulumu ve derleme açılışı takılttırır.
 * Sonra her model ayrı bir boş anda, sırayla ısıtılır.
 */
const AFTER_INTRO_MS = 2800;
let warming: Promise<void> | null = null;
export function warmCardModels() {
  if (typeof window === "undefined") return Promise.resolve();
  const idle = (fn: () => void) =>
    "requestIdleCallback" in window ? window.requestIdleCallback(fn, { timeout: 400 }) : setTimeout(fn, 60);
  const afterIntro = (fn: () => void) => {
    const go = () => setTimeout(() => idle(fn), AFTER_INTRO_MS);
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
  };
  warming ??= new Promise<void>((done) => {
    afterIntro(() =>
      getCardModels().then((m) => {
        const queue = m.slugs;
        const next = () => {
          const slug = queue.shift();
          if (!slug) return done();
          m.warm(slug).then(() => idle(next));
        };
        idle(next);
      }),
    );
  });
  return warming;
}
