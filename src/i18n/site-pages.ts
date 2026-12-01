import { sitePages, type SitePage } from "@/lib/site-index";
import { brandsIn, familiesIn, projectsIn, referencesIn, sectorsIn } from "./data";
import { insightsIn } from "./insights";
import type { Locale } from "./config";

const sectionRoot: Record<SitePage["section"], string> = {
  Kurumsal: "/",
  Çözümler: "/cozumler",
  Sektörler: "/sektorler",
  Markalar: "/markalar",
  Projeler: "/projeler",
  Referanslar: "/referanslar",
  "Teknik içgörüler": "/teknik-icgoruler",
};

export function sitePagesIn(locale: Locale): SitePage[] {
  if (locale === "tr") {
    return sitePages();
  }

  const families = familiesIn(locale);
  const sectors = sectorsIn(locale);
  const brands = brandsIn(locale);
  const projects = projectsIn(locale);
  const references = referencesIn(locale);
  const insights = insightsIn(locale);
  const en = locale === "en";
  const pages: SitePage[] = [
    { path: "/", title: en ? "Home" : "Homepage", description: en ? "Engineering solutions for critical facilities and digital infrastructure." : "Soluzioni ingegneristiche per impianti critici e infrastrutture digitali.", section: "Kurumsal" },
    { path: "/hakkimizda", title: en ? "About us" : "Chi siamo", description: en ? "AKYA Group’s engineering approach, capabilities and companies." : "Approccio ingegneristico, competenze e società di AKYA Group.", section: "Kurumsal" },
    { path: "/iletisim", title: en ? "Contact" : "Contatti", description: en ? "Contact AKYA Group about your project." : "Contattate AKYA Group per il vostro progetto.", section: "Kurumsal" },
    { path: "/iletisim/genel-basvuru", title: en ? "General job application" : "Candidatura spontanea", description: en ? "Send a general job application and CV to AKYA Group." : "Inviate una candidatura spontanea e il CV ad AKYA Group.", section: "Kurumsal" },
    { path: "/iletisim/is-gelistirme-ekibi", title: en ? "Business development team" : "Team di sviluppo commerciale", description: en ? "Contact details for the sales and business development team." : "Contatti del team vendite e sviluppo commerciale.", section: "Kurumsal" },
    { path: "/hakkimizda/e-posta-disclaimer", title: en ? "Email disclaimer" : "Disclaimer e-mail", description: en ? "Legal notice for email communications." : "Avviso legale per le comunicazioni e-mail.", section: "Kurumsal" },
    { path: "/cozumler", title: en ? "Solutions" : "Soluzioni", description: en ? "All digital infrastructure, critical facility engineering and sustainability solutions." : "Tutte le soluzioni per infrastrutture digitali, impianti critici e sostenibilità.", section: "Çözümler" },
    ...families.flatMap((family) => [
      { path: `/cozumler/${family.slug}`, title: family.heroTitle, description: family.heroLead, section: "Çözümler" as const, image: family.image },
      ...family.subs.map((sub) => ({ path: `/cozumler/${family.slug}/${sub.slug}`, title: sub.title, description: family.summary, section: "Çözümler" as const })),
    ]),
    { path: "/sektorler", title: en ? "Sectors" : "Settori", description: en ? "Solutions designed for each sector’s operational requirements." : "Soluzioni progettate per le esigenze operative di ogni settore.", section: "Sektörler" },
    ...sectors.map((sector) => ({ path: `/sektorler/${sector.slug}`, title: sector.name, description: sector.summary, section: "Sektörler" as const })),
    { path: "/markalar", title: en ? "Brands" : "Marchi", description: en ? "AKYA Group brands and specialist fields." : "I marchi AKYA Group e i rispettivi ambiti specialistici.", section: "Markalar" },
    ...brands.map((brand) => ({ path: `/markalar/${brand.slug}`, title: brand.name, description: brand.summary, section: "Markalar" as const, image: brand.hero })),
    { path: "/projeler", title: en ? "Projects" : "Progetti", description: en ? "Engineering projects delivered across four continents." : "Progetti ingegneristici realizzati in quattro continenti.", section: "Projeler" },
    { path: "/projeler/ar-ge-portfoyu", title: en ? "R&D portfolio" : "Portafoglio R&S", description: en ? "Research and product development projects." : "Progetti di ricerca e sviluppo prodotto.", section: "Projeler" },
    { path: "/projeler/akya-global", title: "AKYA Global", description: en ? "International engineering projects across Europe, the Middle East, Africa and the Americas." : "Progetti ingegneristici internazionali in Europa, Medio Oriente, Africa e Americhe.", section: "Projeler" },
    ...projects.map((project) => ({ path: `/projeler/${project.slug}`, title: `${project.title} (${project.client})`, description: en ? `A project delivered with ${project.technology}.` : `Un progetto realizzato con ${project.technology}.`, section: "Projeler" as const })),
    { path: "/referanslar", title: en ? "References" : "Referenze", description: en ? "Completed and ongoing critical infrastructure projects." : "Progetti completati e in corso per infrastrutture critiche.", section: "Referanslar" },
    { path: "/referanslar/tamamlanan", title: en ? "Completed projects" : "Progetti completati", description: en ? "Delivered data centre and critical infrastructure work." : "Lavori consegnati per data center e infrastrutture critiche.", section: "Referanslar" },
    { path: "/referanslar/devam-eden", title: en ? "Ongoing projects" : "Progetti in corso", description: en ? "Current infrastructure and operational visibility work." : "Lavori in corso su infrastrutture e visibilità operativa.", section: "Referanslar" },
    ...references.map((reference) => ({ path: `/referanslar/${reference.status === "Tamamlandı" ? "tamamlanan" : "devam-eden"}/${reference.slug}`, title: reference.title, description: en ? "Critical infrastructure project reference." : "Referenza di progetto per infrastrutture critiche.", section: "Referanslar" as const, image: reference.image })),
    { path: "/teknik-icgoruler", title: en ? "Technical insights" : "Approfondimenti tecnici", description: en ? "Engineering assessments and application notes." : "Valutazioni ingegneristiche e note applicative.", section: "Teknik içgörüler" },
    ...insights.map((insight) => ({ path: `/teknik-icgoruler/${insight.slug}`, title: insight.title, description: insight.lead, section: "Teknik içgörüler" as const, image: insight.cover })),
  ];

  // Keep internal section keys stable; their user-facing labels are translated by SiteSearch.
  return pages.filter((page) => sectionRoot[page.section] !== undefined);
}

