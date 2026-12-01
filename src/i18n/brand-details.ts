import type { BrandDetail } from "@/lib/brand-details";
import type { Locale } from "./config";

type TranslatedDetail = Omit<BrandDetail, "gallery"> & { gallery?: BrandDetail["gallery"] };
type Translation = Partial<Record<Exclude<Locale, "tr">, TranslatedDetail>>;

/** Marka sitelerinden alınan uzun detay metinlerinin çevirileri. */
export const brandDetailTx: Record<string, Translation> = {
  "hekimhan-dijital": {
    en: {
      quote: { title: "From field data to higher yields.", text: "We set out to make producers' work easier with agricultural technology, turning field data into clear and practical decisions." },
      activitiesTitle: "Solutions",
      activities: [
        { title: "Modern greenhouse systems", text: "Turnkey modern greenhouses equipped with climate control, heating, screening, ventilation and irrigation systems." },
        { title: "Fruit and crop drying machines", text: "Energy-efficient, hygienic and high-capacity industrial drying ovens and machines for Malatya apricots and other crops." },
        { title: "Smart drip irrigation and fertilisation", text: "Valve automation activated by soil moisture and crop needs, reducing water and fertiliser consumption by up to 40%." },
        { title: "TKDK and IPARD grant consultancy", text: "Project preparation, technical specifications and grant approval support for state-backed farming and greenhouse investments." },
        { title: "R&D and industrial automation", text: "Agricultural telemetry, sensor stations and microcontroller-based control panels developed at Malatya Teknokent." },
        { title: "Solar power and independent energy", text: "Solar-assisted agricultural systems for uninterrupted operation in fields and sites without a grid connection." },
      ],
    },
    it: {
      quote: { title: "Dai dati sul campo a una resa maggiore.", text: "Semplifichiamo il lavoro dei produttori con tecnologie agricole, trasformando i dati sul campo in decisioni chiare e concrete." },
      activitiesTitle: "Soluzioni",
      activities: [
        { title: "Sistemi di serre moderne", text: "Serre moderne chiavi in mano con climatizzazione, riscaldamento, schermatura, ventilazione e irrigazione." },
        { title: "Essiccatori per frutta e prodotti agricoli", text: "Forni e macchine industriali efficienti, igienici e ad alta capacità per albicocche di Malatya e altri prodotti agricoli." },
        { title: "Irrigazione a goccia e fertilizzazione intelligenti", text: "Automazione delle valvole basata sull'umidità del suolo e sulle esigenze delle colture, con risparmi fino al 40% di acqua e fertilizzanti." },
        { title: "Consulenza per contributi TKDK e IPARD", text: "Preparazione dei progetti, specifiche tecniche e assistenza nell'approvazione dei contributi per investimenti agricoli e serre." },
        { title: "R&S e automazione industriale", text: "Telemetria agricola, stazioni di sensori e quadri di controllo a microcontrollore sviluppati presso Malatya Teknokent." },
        { title: "Energia solare e alimentazione indipendente", text: "Sistemi agricoli assistiti dal fotovoltaico per il funzionamento continuo in campi e aree prive di rete elettrica." },
      ],
    },
  },
  ankasera: {
    en: {
      quote: { title: "The future of R&D in agriculture and industry.", text: "Smart farming, high efficiency, zero waste." },
      activitiesTitle: "R&D projects",
      activities: [
        {
          title: "AI-assisted harvesting robot with image processing",
          text: "A new era in fruit and vegetable harvesting, combining AI-based image processing with an autonomous harvesting arm for smart and economical farming.",
        },
        {
          title: "Plasma water treatment device for improved water efficiency",
          text: "An ecological solution that uses plasma technology in soilless farming to improve water efficiency and provide hygienic treatment.",
        },
        {
          title: "Millimetre-wave hazelnut yield analyser",
          text: "Fast, non-destructive quality and yield analysis of agricultural products using millimetre-wave technology.",
        },
        {
          title: "Weight measurement device and software for moving robotic arms",
          text: "Real-time process control through a precision weight sensor integrated into robotic arms and intelligent software integration.",
        },
        {
          title: "Self-powered motorised solar chimney",
          text: "Maximum energy efficiency through a self-powered autonomous lighting and ventilation chimney system that uses solar energy.",
        },
      ],
      gallery: [
        { src: "/markalar/ankasera-sulama.png", alt: "Two specialists in an irrigated field" },
        { src: "/markalar/ankasera-tarla.png", alt: "Aerial view of a circular irrigation field" },
        { src: "/markalar/ankasera-hasat.png", alt: "Robotic arm harvesting tomatoes" },
      ],
    },
    it: {
      quote: { title: "Il futuro della R&S nell'agricoltura e nell'industria.", text: "Agricoltura intelligente, alta efficienza, zero sprechi." },
      activitiesTitle: "Progetti di R&S",
      activities: [
        {
          title: "Robot di raccolta assistito dall'IA con elaborazione delle immagini",
          text: "Una nuova era nella raccolta di frutta e verdura, con elaborazione delle immagini basata sull'IA e un braccio di raccolta autonomo per un'agricoltura intelligente ed economica.",
        },
        {
          title: "Dispositivo al plasma per aumentare l'efficienza dell'acqua",
          text: "Una soluzione ecologica che utilizza la tecnologia al plasma nelle coltivazioni fuori suolo per aumentare l'efficienza dell'acqua e garantire un trattamento igienico.",
        },
        {
          title: "Analizzatore della resa delle nocciole a onde millimetriche",
          text: "Analisi rapida e non distruttiva della qualità e della resa dei prodotti agricoli mediante tecnologia a onde millimetriche.",
        },
        {
          title: "Dispositivo e software per la misura del peso su bracci robotici in movimento",
          text: "Controllo del processo in tempo reale mediante un sensore di peso di precisione integrato nei bracci robotici e un software intelligente.",
        },
        {
          title: "Camino solare motorizzato e autosufficiente",
          text: "Massima efficienza energetica con un sistema autonomo di illuminazione e ventilazione alimentato dall'energia solare.",
        },
      ],
      gallery: [
        { src: "/markalar/ankasera-sulama.png", alt: "Due specialisti in un campo irrigato" },
        { src: "/markalar/ankasera-tarla.png", alt: "Vista aerea di un campo con irrigazione circolare" },
        { src: "/markalar/ankasera-hasat.png", alt: "Braccio robotico che raccoglie pomodori" },
      ],
    },
  },
  "mdb-medikal": {
    en: {
      quote: { title: "The digital strength of healthcare.", text: "MDB Medikal provides innovative software that accelerates clinical processes and prepares workflows for the future with a reliable professional infrastructure." },
      activitiesTitle: "Products and solutions",
      activities: [
        { title: "Smart camera systems", text: "AI connected to existing cameras detects people, vehicles and risky situations in real time and issues alerts within seconds." },
        { title: "Hospital camera optimisation", text: "Hospital camera infrastructure that closes blind spots, detects patient falls and unauthorised access, and works with hospital information systems." },
        { title: "Portable mini operating cabin", text: "A rapidly deployable modular sterile operating cabin for disasters and emergencies, equipped with HEPA filtration and autonomous HVAC." },
        { title: "Wireless ECG device", text: "A new-generation, mobile-compatible ECG monitoring system with wireless connectivity and live data transfer." },
        { title: "Biochemistry test kit", text: "A locally manufactured chemistry test kit designed for fast, precise measurement at low cost." },
      ],
    },
    it: {
      quote: { title: "La forza digitale della sanità.", text: "MDB Medikal offre software innovativi che accelerano i processi clinici e preparano i flussi di lavoro al futuro con un'infrastruttura professionale e affidabile." },
      activitiesTitle: "Prodotti e soluzioni",
      activities: [
        { title: "Sistemi di telecamere intelligenti", text: "L'IA collegata alle telecamere esistenti riconosce in tempo reale persone, veicoli e situazioni di rischio, inviando avvisi in pochi secondi." },
        { title: "Ottimizzazione delle telecamere ospedaliere", text: "Infrastruttura che elimina i punti ciechi, rileva cadute dei pazienti e accessi non autorizzati e si integra con i sistemi informativi ospedalieri." },
        { title: "Mini cabina operatoria portatile", text: "Cabina operatoria sterile modulare e rapidamente installabile per emergenze e calamità, con filtrazione HEPA e HVAC autonomo." },
        { title: "Dispositivo ECG wireless", text: "Sistema ECG di nuova generazione, compatibile con dispositivi mobili, con connessione wireless e trasferimento dati in tempo reale." },
        { title: "Kit per test biochimici", text: "Kit chimico di produzione locale per misure rapide e precise a costi contenuti." },
      ],
    },
  },
  "bozok-dijital": {
    en: {
      quote: { title: "The employer's technical decision partner in data centre investments.", text: "Bozok Dijital evaluates interconnected power, cooling, architecture, security, ICT and operational decisions against capacity, continuity, operability, cost and growth goals." },
      activitiesTitle: "Services",
      activities: [
        { title: "Strategy, feasibility and investment planning" },
        { title: "Data centre design consultancy" },
        { title: "Tender and technical procurement consultancy" },
        { title: "Owner's engineering and construction supervision" },
        { title: "Acceptance and performance validation consultancy" },
        { title: "Operational readiness and documentation consultancy" },
        { title: "Existing facility, modernisation and efficiency consultancy" },
        { title: "DCIM strategy and technical specification consultancy" },
      ],
    },
    it: {
      quote: { title: "Il partner tecnico del committente negli investimenti in data center.", text: "Bozok Dijital valuta le decisioni interconnesse su energia, raffreddamento, architettura, sicurezza, ICT e operazioni rispetto a capacità, continuità, gestibilità, costi e obiettivi di crescita." },
      activitiesTitle: "Servizi",
      activities: [
        { title: "Strategia, fattibilità e pianificazione degli investimenti" },
        { title: "Consulenza per la progettazione di data center" },
        { title: "Consulenza per gare e acquisti tecnici" },
        { title: "Ingegneria del committente e supervisione dei lavori" },
        { title: "Consulenza per collaudo e verifica delle prestazioni" },
        { title: "Consulenza per preparazione operativa e documentazione" },
        { title: "Consulenza per impianti esistenti, modernizzazione ed efficienza" },
        { title: "Consulenza per strategia DCIM e specifiche tecniche" },
      ],
    },
  },
};

export function brandDetailIn(slug: string, locale: Locale, fallback: BrandDetail | undefined) {
  if (locale === "tr") return fallback;
  const translated = brandDetailTx[slug]?.[locale];
  if (!translated) return fallback;
  return { ...translated, gallery: translated.gallery ?? fallback?.gallery ?? [] };
}
