import type { SitePage } from "./site-index";
import { fold } from "./text";

/** Aramadaki kelimeler: Türkçe harf ve şapka farkı yok, 2 harften kısa olanlar atılır */
export const queryWords = (s: string) =>
  fold(s)
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 2);

/**
 * Sayfa puanı: kelime başlıkta ya da adreste geçerse 3 (başlık o kelimeyle
 * başlıyorsa 4), açıklamada geçerse 1. Yazım hatasına karşı uzun kelimelerde
 * ilk dört harfin eşleşmesi de 1 puan ("termal-tst" → Termal Testler).
 * Bütün kelimeler bir yerde geçmiyorsa sayfa elenir (aramada); 404'teki
 * adres tahmininde (loose) kısmi eşleşme de yeter.
 */
export function rankPages(pages: SitePage[], words: string[], { limit = 8, loose = false } = {}) {
  if (!words.length) return [];
  return pages
    .map((p) => {
      const title = fold(p.title);
      const head = `${title} ${fold(p.path)}`;
      const body = fold(p.description);
      let score = 0;
      let hits = 0;
      for (const w of words) {
        if (title.startsWith(w)) score += 4;
        else if (head.includes(w)) score += 3;
        else if (body.includes(w)) score += 1;
        else if (w.length >= 5 && head.includes(w.slice(0, 4))) score += 1;
        else continue;
        hits++;
      }
      if (!loose && hits < words.length) score = 0;
      // Eşitlikte üst sayfa (kısa adres) önce gelir
      return { p, score: score - p.path.split("/").length * 0.01 };
    })
    .filter((x) => x.score > 0.5)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.p);
}
