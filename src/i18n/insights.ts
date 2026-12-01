import { insights, type Insight } from "@/lib/insights";
import type { Locale } from "./config";
import { overlay } from "./overlay";

const tx: Record<string, { en: [string, string, string]; it: [string, string, string] }> = {
  "veri-merkezlerinde-termal-performans": {
    en: [
      "Why Is Thermal Performance Critical in Data Centres?",
      "Thermal performance directly affects equipment reliability, energy use and usable capacity in data centres.",
      "Data Centre",
    ],
    it: [
      "Perché le prestazioni termiche sono cruciali nei data center?",
      "Le prestazioni termiche influenzano direttamente affidabilità delle apparecchiature, consumi energetici e capacità utilizzabile.",
      "Data center",
    ],
  },
  "dcim-enerji-kapasite-yonetimi": {
    en: [
      "How Does DCIM Strengthen Energy and Capacity Management?",
      "DCIM platforms combine physical infrastructure data in a shared operational view that supports better decisions.",
      "DCIM",
    ],
    it: [
      "Come il DCIM migliora la gestione di energia e capacità?",
      "Le piattaforme DCIM riuniscono i dati dell’infrastruttura fisica in una vista operativa condivisa che migliora le decisioni.",
      "DCIM",
    ],
  },
  "kritik-tesislerde-zayif-akim": {
    en: [
      "The Role of Low-Voltage Infrastructure in Critical Facilities",
      "Low-voltage systems form the security and communications backbone of critical facilities and should be designed as an integrated whole.",
      "Low-Voltage Systems",
    ],
    it: [
      "Il ruolo delle infrastrutture a bassa tensione negli impianti critici",
      "I sistemi a bassa tensione costituiscono la dorsale di sicurezza e comunicazione degli impianti critici e devono essere progettati in modo integrato.",
      "Bassa tensione",
    ],
  },
  "karbon-su-analizleri": {
    en: [
      "Measuring Infrastructure Performance with Carbon and Water Analysis",
      "Carbon and water analysis links sustainability goals to actual consumption patterns and operating conditions.",
      "Sustainability",
    ],
    it: [
      "Misurare le prestazioni dell’infrastruttura con analisi di carbonio e acqua",
      "Le analisi di carbonio e acqua collegano gli obiettivi di sostenibilità ai consumi reali e alle condizioni operative.",
      "Sostenibilità",
    ],
  },
  "sicak-nokta-tespiti-sogutma-optimizasyonu": {
    en: [
      "Hotspot Detection and Cooling Optimisation",
      "Early hotspot detection reduces equipment risk and helps prevent unnecessary use of cooling capacity.",
      "Thermal Testing",
    ],
    it: [
      "Rilevamento dei punti caldi e ottimizzazione del raffreddamento",
      "L’individuazione tempestiva dei punti caldi riduce i rischi e previene l’uso non necessario della capacità di raffreddamento.",
      "Test termici",
    ],
  },
  "kritik-alanlarda-basinc-farki": {
    en: [
      "Pressure Differential and Airtightness Control in Critical Areas",
      "Pressure balance in controlled technical spaces must be measured for effective airflow management and fire suppression.",
      "Pressure Testing",
    ],
    it: [
      "Differenza di pressione e controllo della tenuta nelle aree critiche",
      "Negli ambienti tecnici controllati l’equilibrio di pressione va misurato per la gestione dell’aria e l’efficacia antincendio.",
      "Test di pressione",
    ],
  },
  "poe-guc-butcesi-ve-kapasite": {
    en: [
      "How Should PoE Power Budget and Switch Capacity Be Planned?",
      "Because PoE carries data and power over the same cable, device load and network capacity must be planned together.",
      "PoE Analysis",
    ],
    it: [
      "Come pianificare il budget di potenza PoE e la capacità degli switch?",
      "Poiché il PoE trasporta dati e alimentazione sullo stesso cavo, carico dei dispositivi e capacità di rete vanno pianificati insieme.",
      "Analisi PoE",
    ],
  },
  "su-tuketimi-geri-kazanim-firsatlari": {
    en: [
      "Identifying Water Consumption and Recovery Opportunities",
      "Total billing data shows the consumption trend; identifying efficiency opportunities requires visibility by point of use.",
      "Water Analysis",
    ],
    it: [
      "Individuare opportunità di consumo e recupero dell’acqua",
      "I dati complessivi mostrano l’andamento dei consumi; per individuare le opportunità serve visibilità sui singoli punti d’uso.",
      "Analisi dell’acqua",
    ],
  },
};

const dates: Record<Exclude<Locale, "tr">, string[]> = {
  en: [
    "5 June 2026",
    "29 May 2026",
    "21 May 2026",
    "14 May 2026",
    "2 May 2026",
    "24 April 2026",
    "11 April 2026",
    "28 March 2026",
  ],
  it: [
    "5 giugno 2026",
    "29 maggio 2026",
    "21 maggio 2026",
    "14 maggio 2026",
    "2 maggio 2026",
    "24 aprile 2026",
    "11 aprile 2026",
    "28 marzo 2026",
  ],
};

/** Başlık, giriş ve etiket buradaki tx'ten; görsel metni, bölümler ve not Türkçe yazının birebir çevirisi (overlay). */
export function insightsIn(locale: Locale): Insight[] {
  if (locale === "tr") return insights;
  return overlay(locale, "insights", insights).map((item, index) => {
    const [title, lead, tag] = tx[item.slug][locale];
    return { ...item, title, lead, tag, date: dates[locale][index] };
  });
}

export const insightBySlugIn = (slug: string, locale: Locale) => insightsIn(locale).find((item) => item.slug === slug);
