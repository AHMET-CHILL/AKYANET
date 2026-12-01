import type { Locale } from "./config";
import familiesEn from "./tx/families.en.json";
import familiesIt from "./tx/families.it.json";
import solutionDetailsEn from "./tx/solution-details.en.json";
import solutionDetailsIt from "./tx/solution-details.it.json";
import sectorDetailsEn from "./tx/sector-details.en.json";
import sectorDetailsIt from "./tx/sector-details.it.json";
import referenceDetailsEn from "./tx/reference-details.en.json";
import referenceDetailsIt from "./tx/reference-details.it.json";
import insightsEn from "./tx/insights.en.json";
import insightsIt from "./tx/insights.it.json";
import catalogProjectsEn from "./tx/catalog-projects.en.json";
import catalogProjectsIt from "./tx/catalog-projects.it.json";
import catalogWorksEn from "./tx/catalog-works.en.json";
import catalogWorksIt from "./tx/catalog-works.it.json";
import rndEn from "./tx/rnd.en.json";
import rndIt from "./tx/rnd.it.json";

/**
 * Uzun içerik çevirileri (çözüm, sektör, referans, içgörü, katalog). Türkçe
 * veri src/lib'de kalır; src/i18n/tx/<modül>.<dil>.json dosyaları her metnin
 * veri içindeki yolunu (ör. "veri-merkezi.intro.paragraphs.0") çevirisine
 * eşler. overlay() Türkçe nesneyi aynı yapıda, metinleri çevrilmiş olarak
 * döndürür; böylece EN/IT sayfaları Türkçeyle birebir aynı bölümleri gösterir.
 * Yol: nesnede anahtar; dizide öğenin slug'ı (varsa), yoksa sırası.
 * Çeviri bulunmayan metin Türkçe kalır. Yalnız sunucuda (JSON'lar istemci
 * paketine girmesin): istemci bileşenlerinden içe aktarmayın.
 */

const maps = {
  families: { en: familiesEn, it: familiesIt },
  "solution-details": { en: solutionDetailsEn, it: solutionDetailsIt },
  "sector-details": { en: sectorDetailsEn, it: sectorDetailsIt },
  "reference-details": { en: referenceDetailsEn, it: referenceDetailsIt },
  insights: { en: insightsEn, it: insightsIt },
  "catalog-projects": { en: catalogProjectsEn, it: catalogProjectsIt },
  "catalog-works": { en: catalogWorksEn, it: catalogWorksIt },
  rnd: { en: rndEn, it: rndIt },
} satisfies Record<string, Record<Exclude<Locale, "tr">, Record<string, string>>>;

export type TxModule = keyof typeof maps;

function walk(value: unknown, path: string, map: Record<string, string>): unknown {
  if (typeof value === "string") return map[path] ?? value;
  const at = (seg: string) => (path ? `${path}.${seg}` : seg);
  if (Array.isArray(value)) {
    return value.map((item, i) => {
      const slug =
        item && typeof item === "object" && typeof (item as { slug?: unknown }).slug === "string"
          ? (item as { slug: string }).slug
          : String(i);
      return walk(item, at(slug), map);
    });
  }
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, walk(v, at(k), map)]));
  }
  return value;
}

const cache = new Map<string, unknown>();

/** Türkçe veriyi (data) seçilen dile çevirir; Türkçede olduğu gibi döner. */
export function overlay<T>(locale: Locale, module: TxModule, data: T): T {
  if (locale === "tr") return data;
  const key = `${module}:${locale}`;
  if (!cache.has(key)) cache.set(key, walk(data, "", maps[module][locale]));
  return cache.get(key) as T;
}
