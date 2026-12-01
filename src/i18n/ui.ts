import type { Locale } from "./config";

/** Sayfa ve etkileşim bileşenlerinde kullanılan kısa arayüz metinleri. */
export const pageUi: Record<Locale, {
  solutionsDirectory: {
    searchLabel: string;
    placeholder: string;
    results: (n: number) => string;
    noResults: string;
    totals: (areas: number, solutions: number) => string;
    groups: string;
    show: (n: number) => string;
    hide: string;
    empty: (query: string) => string;
    write: string;
    together: string;
  };
  sectorExplorer: { choose: string; go: (name: string) => string; highlights: string; field: string };
  catalog: { filter: string; all: string };
  faqEmpty: string;
}> = {
  tr: {
    solutionsDirectory: {
      searchLabel: "Çözümlerde ara",
      placeholder: "Ne arıyorsunuz? Örneğin UPS",
      results: (n) => `${n} sonuç`,
      noResults: "Sonuç yok",
      totals: (areas, solutions) => `${areas} alan, ${solutions} çözüm`,
      groups: "Çözüm grupları",
      show: (n) => `${n} alt çözümü göster`,
      hide: "Alt çözümleri gizle",
      empty: (query) => `“${query}” için çözüm bulamadık.`,
      write: "İhtiyacınızı bize yazın",
      together: "birlikte değerlendirelim.",
    },
    sectorExplorer: { choose: "Sektör seçin", go: (name) => `${name} sayfasına gidin`, highlights: "Öne çıkan çözümler", field: "Sahada" },
    catalog: { filter: "Sektöre göre süzün", all: "Tümü" },
    faqEmpty: "Bu konuda eşleşen soru yok.",
  },
  en: {
    solutionsDirectory: {
      searchLabel: "Search solutions",
      placeholder: "What are you looking for? For example UPS",
      results: (n) => `${n} ${n === 1 ? "result" : "results"}`,
      noResults: "No results",
      totals: (areas, solutions) => `${areas} areas, ${solutions} solutions`,
      groups: "Solution groups",
      show: (n) => `Show ${n} solutions`,
      hide: "Hide solutions",
      empty: (query) => `We couldn't find a solution for “${query}”.`,
      write: "Tell us what you need",
      together: "and we will assess it together.",
    },
    sectorExplorer: { choose: "Choose a sector", go: (name) => `Go to ${name}`, highlights: "Featured solutions", field: "In the field" },
    catalog: { filter: "Filter by sector", all: "All" },
    faqEmpty: "No matching questions in this topic.",
  },
  it: {
    solutionsDirectory: {
      searchLabel: "Cerca nelle soluzioni",
      placeholder: "Cosa state cercando? Ad esempio UPS",
      results: (n) => `${n} ${n === 1 ? "risultato" : "risultati"}`,
      noResults: "Nessun risultato",
      totals: (areas, solutions) => `${areas} aree, ${solutions} soluzioni`,
      groups: "Gruppi di soluzioni",
      show: (n) => `Mostra ${n} soluzioni`,
      hide: "Nascondi le soluzioni",
      empty: (query) => `Non abbiamo trovato una soluzione per “${query}”.`,
      write: "Scriveteci ciò di cui avete bisogno",
      together: "e lo valuteremo insieme.",
    },
    sectorExplorer: { choose: "Scegliete un settore", go: (name) => `Vai a ${name}`, highlights: "Soluzioni in evidenza", field: "Sul campo" },
    catalog: { filter: "Filtra per settore", all: "Tutti" },
    faqEmpty: "Nessuna domanda corrispondente in questo argomento.",
  },
};
