import type { ExplorerGroup } from "@/components/sector-explorer";
import type { SectorSolution } from "@/components/sector-solutions";
import { references } from "./references";
import { sectorDetails } from "./sector-details";
import { sectorHighlights } from "./sector-highlights";
import { sectorGroups, sectors } from "./sectors";
import { solutionDetails } from "./solution-details";
import { familyBySlug } from "./solutions";

/** Sektörde sunulan çözüm alanları (canlı sektör sayfasındaki sırayla) */
export function sectorSolutions(slug: string): SectorSolution[] {
  return (sectorDetails[slug]?.solutions ?? []).flatMap((f) => {
    const fam = familyBySlug(f);
    return fam ? [{ slug: fam.slug, name: fam.name }] : [];
  });
}

/** Sektör seçicinin verisi: tanım ve alanlar canlı siteden, öne çıkanlar sector-highlights'tan */
export function explorerGroups(): ExplorerGroup[] {
  return sectorGroups.map((g) => ({
    title: g.title,
    sectors: g.slugs.map((slug) => {
      const s = sectors.find((x) => x.slug === slug)!;
      return {
        slug,
        name: s.name,
        lead: sectorDetails[slug]?.lead ?? s.summary,
        solutions: sectorSolutions(slug),
        highlights: (sectorHighlights[slug] ?? []).flatMap((key) => {
          const [fam, sub] = key.split("/");
          const item = familyBySlug(fam)?.subs.find((x) => x.slug === sub);
          return item && solutionDetails[key] ? [{ title: item.title, href: `/cozumler/${key}` }] : [];
        }),
        projects: references.filter((r) => r.sectors.includes(slug)).map((r) => r.title),
      };
    }),
  }));
}
