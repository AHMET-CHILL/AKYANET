import { catalogProjects, catalogSectors, catalogWorks, footprint } from "./catalog";
import { project } from "./world-map";

/**
 * AKYA Global: katalogdaki Türkiye dışı işler. Kaynak catalog.ts (proje
 * kataloğu); burada yalnız süzülür ve gruplanır, yeni bilgi eklenmez.
 * Sayfa girişindeki cümle yayındaki akya.net "Hizmet ağı" bölümünden.
 */

export const GLOBAL_PATH = "/projeler/akya-global";
/** Sayfanın açılış çerçevesinin lacivert zemini; ana sayfadaki kart bu görsele büyür, harita üstünde belirir */
export const GLOBAL_HERO = "/markalar/akya-global-zemin.jpg";

export const globalIntro = {
  title: "Türkiye merkezli, global standartlarda teslimat",
  text: "Akya; saha ekipleri, yazılım takımları ve yönetim kadroları için ölçülebilir, sürdürülebilir ve güvenli dijital sistemler kurar.",
};

/** Haritada çıkış noktası */
export const ANKARA = project(32.85, 39.93);

/**
 * Haritadaki ülke noktaları: ülkenin başkenti ya da katalogda geçen şehri
 * (ABD: Teksas, BAE: Abu Dabi). Nokta ülkeyi gösterir, projenin tam yerini değil.
 */
const POINTS: Record<string, [number, number]> = {
  İtalya: [12.5, 41.9],
  Fransa: [2.35, 48.86],
  İspanya: [-3.7, 40.42],
  Polonya: [21.01, 52.23],
  Çekya: [14.42, 50.08],
  Yunanistan: [23.73, 37.98],
  "Birleşik Krallık": [-0.13, 51.51],
  BAE: [54.37, 24.45],
  Umman: [58.41, 23.59],
  Ürdün: [35.93, 31.95],
  Irak: [44.36, 33.31],
  "Suudi Arabistan": [46.68, 24.71],
  Libya: [13.19, 32.89],
  ABD: [-95.37, 29.76],
  Meksika: [-99.13, 19.43],
};

export type GlobalCountry = { name: string; iso: string; region: string; x: number; y: number };

export const globalCountries: GlobalCountry[] = footprint
  .filter((r) => r.region !== "Türkiye")
  .flatMap((r) =>
    r.countries.map((c) => {
      const [lon, lat] = POINTS[c.name];
      return { name: c.name, iso: c.iso, region: r.region, ...project(lon, lat) };
    }),
  );

const byName = new Map(globalCountries.map((c) => [c.name, c]));

/** Bölge sırası (sayfadaki gruplar) */
export const globalRegions = ["Avrupa", "Orta Doğu ve Afrika", "Amerika"] as const;
export const MULTI_REGION = "Birden fazla bölgede";

export type GlobalItem = {
  key: string;
  title: string;
  client: string;
  /** Türkiye dışındaki ülkeler (haritada yanar) */
  countries: GlobalCountry[];
  /** Türkiye de projenin ülkelerinden mi */
  alsoTurkey: boolean;
  sector?: string;
  technology?: string;
  place?: string;
  href?: string;
  group: string;
};

const groupOf = (cs: GlobalCountry[]) => {
  const regions = new Set(cs.map((c) => c.region));
  return regions.size > 1 ? MULTI_REGION : [...regions][0];
};

/** Sayfası olan yurt dışı projeler */
export const globalProjects: GlobalItem[] = catalogProjects
  .filter((p) => p.countries.some((c) => byName.has(c)))
  .map((p) => {
    const countries = p.countries.map((c) => byName.get(c)).filter((c): c is GlobalCountry => !!c);
    return {
      key: p.slug,
      title: p.title,
      client: p.client,
      countries,
      alsoTurkey: p.countries.includes("Türkiye"),
      sector: p.label,
      technology: p.technology,
      href: `/projeler/${p.slug}`,
      group: groupOf(countries),
    };
  });

/**
 * Sayfası olmayan yurt dışı işler. Katalogdaki iş listesi projeleri de
 * içerir; aynı işi anlatan kayıt (aynı kurum, aynı ülke ve başlığının
 * kelimelerinin çoğu projenin başlığında) projenin sayfasında anlatıldığı
 * için tekrar edilmez.
 */
const GENERIC = new Set(["ve", "scada", "rtu", "sistemi", "projesi"]);
const words = (t: string) =>
  t
    .toLocaleLowerCase("tr")
    .split(/[^\p{L}]+/u)
    .filter((w) => w.length > 1 && !GENERIC.has(w));
const coveredByProject = (w: { org: string; work: string; country?: string }) =>
  globalProjects.some((p) => {
    if (!p.client.includes(w.org) || !p.countries.some((c) => c.name === w.country)) return false;
    const ws = words(w.work);
    const pw = new Set(words(p.title));
    return ws.length > 0 && ws.filter((x) => pw.has(x)).length / ws.length >= 0.75;
  });
export const globalWorks: GlobalItem[] = Object.entries(catalogWorks)
  .flatMap(([slug, ws]) => ws.map((w) => ({ ...w, slug })))
  .filter((w) => w.country && byName.has(w.country) && !coveredByProject(w))
  .map((w, i) => {
    const c = byName.get(w.country!)!;
    return {
      key: `is-${i}`,
      title: w.work,
      client: w.org,
      countries: [c],
      alsoTurkey: false,
      sector: catalogSectors.find((x) => x.slug === w.slug)?.name,
      place: w.place && w.place !== w.country ? w.place : undefined,
      group: c.region,
    };
  });

export const globalStats = [
  { value: String(globalCountries.length), label: "ülke (Türkiye dışında)" },
  { value: String(globalProjects.length), label: "yurt dışı proje" },
  { value: String(globalWorks.length), label: "diğer iş" },
  { value: String(globalRegions.length), label: "bölge" },
];

/**
 * Ana sayfadaki ölçek çizgisine asılan küçük kartlar: sayfası olan yurt dışı
 * projeler. Ülke yazısı projenin Türkiye dışındaki ilk ülkesi (çok ülkeliyse
 * "+N" ile).
 */
export const globalPins = globalProjects.map((p) => ({
  key: p.key,
  title: p.title,
  country: p.countries.length > 1 ? `${p.countries[0].name} +${p.countries.length - 1}` : p.countries[0].name,
  sector: p.sector,
  href: p.href!,
}));
