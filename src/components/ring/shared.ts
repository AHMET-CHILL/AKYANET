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
 * Halkaya gelmeden önce: çizici kurulur ve her model bir kez çizilerek
 * derlenir. Her model ayrı bir boş anda (en geç 300 ms sonra) ısıtılır; iş
 * birkaç saniyede, ziyaretçi henüz sayfanın üstündeyken biter ve tek uzun
 * iş kaydırmayı dondurmaz. (Sayfadaki animasyonlar tarayıcıyı nadiren boş
 * bıraktığı için bekleme süresi kısa tutulur.)
 */
let warming: Promise<void> | null = null;
export function warmCardModels() {
  if (typeof window === "undefined") return Promise.resolve();
  const idle = (fn: () => void) =>
    "requestIdleCallback" in window ? window.requestIdleCallback(fn, { timeout: 300 }) : setTimeout(fn, 60);
  warming ??= new Promise<void>((done) => {
    idle(() =>
      getCardModels().then((m) => {
        const queue = m.slugs;
        const next = () => {
          const slug = queue.shift();
          if (!slug) return done();
          m.warm(slug);
          idle(next);
        };
        idle(next);
      }),
    );
  });
  return warming;
}
