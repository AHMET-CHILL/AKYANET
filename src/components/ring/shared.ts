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
