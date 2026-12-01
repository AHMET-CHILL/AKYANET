import { brands, type Brand } from "@/lib/brands";
import { catalogProjects, catalogSectors, type CatalogProject, type CatalogSector } from "@/lib/catalog";
import { references } from "@/lib/references";
import { sectors } from "@/lib/sectors";
import { solutionFamilies, type SolutionFamily } from "@/lib/solutions";
import type { Locale } from "./config";
import {
  brandTx,
  catalogSectorTx,
  countryTx,
  familyTx,
  groupTx,
  labelTx,
  pick,
  projectTx,
  referenceTx,
  sectorTx,
  subTx,
} from "./content";

/**
 * Verinin geçerli dildeki görünümü: aynı yapı, çevrilmiş ad ve özetler.
 * Kayıt kısaltmaları (slug), gruplama anahtarları ve görseller değişmez.
 * Türkçede verinin kendisi döner.
 */

const memo = <T>(make: (l: Locale) => T) => {
  const cache = new Map<Locale, T>();
  return (l: Locale) => {
    if (!cache.has(l)) cache.set(l, make(l));
    return cache.get(l)!;
  };
};

/** Grup adı (çözüm grupları, sektör grupları, alt çözüm grupları) */
export const groupName = (g: string, l: Locale) => pick(l, g, groupTx[g]);

export const countryName = (c: string, l: Locale) => pick(l, c, countryTx[c]);

export const familiesIn = memo((l: Locale): SolutionFamily[] =>
  l === "tr"
    ? solutionFamilies
    : solutionFamilies.map((f) => {
        const t = familyTx[f.slug];
        return {
          ...f,
          name: pick(l, f.name, t?.name),
          summary: pick(l, f.summary, t?.summary),
          heroTitle: pick(l, f.heroTitle, t?.heroTitle),
          heroLead: pick(l, f.heroLead, t?.heroLead),
          subs: f.subs.map((s) => ({ ...s, title: pick(l, s.title, subTx[s.slug]) })),
        };
      }),
);

export const subTitle = (slug: string, tr: string, l: Locale) => pick(l, tr, subTx[slug]);

export const sectorsIn = memo((l: Locale) =>
  l === "tr"
    ? sectors
    : sectors.map((s) => ({ ...s, name: pick(l, s.name, sectorTx[s.slug]?.name), summary: pick(l, s.summary, sectorTx[s.slug]?.summary) })),
);

export const brandsIn = memo((l: Locale): Brand[] =>
  l === "tr"
    ? brands
    : brands.map((b) => ({ ...b, field: pick(l, b.field, brandTx[b.slug]?.field), summary: pick(l, b.summary, brandTx[b.slug]?.summary) })),
);

export const catalogSectorsIn = memo((l: Locale): CatalogSector[] =>
  l === "tr"
    ? catalogSectors
    : catalogSectors.map((s) => ({
        ...s,
        name: pick(l, s.name, catalogSectorTx[s.slug]?.name),
        intro: pick(l, s.intro, catalogSectorTx[s.slug]?.intro),
      })),
);

/**
 * Projeler: ad, etiket, tanım olan müşteri adı, yer ve teknoloji çevrilir.
 * Proje sayfasındaki uzun anlatım (ne, nasıl, fayda, adımlar) sonraki turda.
 * `countries` haritada eşleştirme anahtarı olduğu için Türkçe kalır.
 */
export const projectsIn = memo((l: Locale): CatalogProject[] =>
  l === "tr"
    ? catalogProjects
    : catalogProjects.map((p) => {
        const t = projectTx[p.slug];
        return {
          ...p,
          title: pick(l, p.title, t?.title),
          label: pick(l, p.label, labelTx[p.label]),
          client: pick(l, p.client, t?.client),
          location: p.location === null ? null : pick(l, p.location, t?.location),
          technology: pick(l, p.technology, t?.technology),
        };
      }),
);

export const referencesIn = memo((l: Locale) =>
  l === "tr" ? references : references.map((r) => ({ ...r, title: pick(l, r.title, referenceTx[r.slug]) })),
);
