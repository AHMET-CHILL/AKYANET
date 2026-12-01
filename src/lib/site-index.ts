import { about, emailDisclaimer } from "./about";
import { brands } from "./brands";
import { visibleProjects } from "./catalog";
import { contact } from "./contact";
import { insights, insightsPage } from "./insights";
import { referenceDetails } from "./reference-details";
import { referenceGroups, referenceHref, references } from "./references";
import { sectorDetails } from "./sector-details";
import { sectors } from "./sectors";
import { solutionDetails } from "./solution-details";
import { solutionFamilies } from "./solutions";

/**
 * Sitenin bütün sayfaları tek listede. Site haritası, llms.txt ve 404
 * sayfasındaki öneriler bu listeden üretilir; yeni sayfa eklenince burada
 * görünmesi yeterli.
 */
export type SitePage = {
  path: string;
  title: string;
  description: string;
  /** Bölüm: llms.txt ve 404'te gruplama için */
  section: "Kurumsal" | "Çözümler" | "Sektörler" | "Markalar" | "Projeler" | "Referanslar" | "Teknik içgörüler";
  image?: string;
};

export function sitePages(): SitePage[] {
  const pages: SitePage[] = [
    {
      path: "/",
      title: "Ana sayfa",
      description: "Veri merkezi, zayıf akım, DCIM yazılımları, test ve analiz: kritik tesis altyapıları.",
      section: "Kurumsal",
    },
    {
      path: "/hakkimizda",
      title: "Hakkımızda",
      description: about.lead,
      section: "Kurumsal",
      image: "/brand/akya-veri-merkezi.jpg",
    },
    { path: "/iletisim", title: "İletişim", description: contact.lead, section: "Kurumsal" },
    {
      path: "/iletisim/genel-basvuru",
      title: "Genel iş başvurusu",
      description: "AKYA Group genel iş başvurusu ve özgeçmiş gönderimi.",
      section: "Kurumsal",
    },
    {
      path: "/iletisim/is-gelistirme-ekibi",
      title: "İş geliştirme ekibi",
      description: "Satış ve iş geliştirme ekibi iletişim bilgileri.",
      section: "Kurumsal",
    },
    {
      path: "/hakkimizda/e-posta-disclaimer",
      title: emailDisclaimer.title,
      description: emailDisclaimer.lead,
      section: "Kurumsal",
    },

    {
      path: "/cozumler",
      title: "Çözümler",
      description: "Dijital altyapı, kritik tesis mühendisliği, sürdürülebilirlik ve analiz alanlarındaki tüm çözümler.",
      section: "Çözümler",
    },
    ...solutionFamilies.flatMap((f) => [
      { path: `/cozumler/${f.slug}`, title: f.heroTitle, description: f.heroLead, section: "Çözümler" as const, image: f.image },
      ...f.subs.map((s) => ({
        path: `/cozumler/${f.slug}/${s.slug}`,
        title: s.title,
        description: solutionDetails[`${f.slug}/${s.slug}`]?.lead ?? s.text ?? f.summary,
        section: "Çözümler" as const,
      })),
    ]),

    {
      path: "/sektorler",
      title: "Sektörler",
      description: "Hizmet verdiğimiz sektörler ve her sektördeki çözümlerimiz.",
      section: "Sektörler",
    },
    ...sectors.map((s) => ({
      path: `/sektorler/${s.slug}`,
      title: s.name,
      description: sectorDetails[s.slug]?.lead ?? s.summary,
      section: "Sektörler" as const,
    })),

    { path: "/markalar", title: "Markalar", description: "AKYA Group markaları ve alanları.", section: "Markalar" },
    ...brands.map((b) => ({
      path: `/markalar/${b.slug}`,
      title: b.name,
      description: b.summary,
      section: "Markalar" as const,
      image: b.hero,
    })),

    {
      path: "/projeler",
      title: "Projeler",
      description: "Dört kıtada teslim edilen projeler ve arkalarındaki kurumlar.",
      section: "Projeler",
    },
    {
      path: "/projeler/ar-ge-portfoyu",
      title: "Ar-Ge portföyü",
      description: "Grup şirketleriyle yürütülen Ar-Ge ve ürün geliştirme projeleri.",
      section: "Projeler",
    },
    {
      path: "/projeler/akya-global",
      title: "AKYA Global",
      description: "Türkiye dışında Avrupa, Orta Doğu, Afrika ve Amerika'da yürütülen projeler ve işler.",
      section: "Projeler",
      image: "/markalar/akya-global-kure.jpg",
    },
    ...visibleProjects.map((p) => ({
      path: `/projeler/${p.slug}`,
      title: `${p.title} (${p.client})`,
      description: p.what,
      section: "Projeler" as const,
    })),

    {
      path: "/referanslar",
      title: "Referanslar",
      description: "Kamu ve kurumsal veri merkezlerinde tamamlanan ve süren projeler.",
      section: "Referanslar",
    },
    ...referenceGroups.map((g) => ({
      path: `/referanslar/${g.slug}`,
      title: g.title,
      description: g.text,
      section: "Referanslar" as const,
    })),
    ...references.map((r) => ({
      path: referenceHref(r),
      title: r.title,
      description: referenceDetails[r.slug]?.lead ?? r.summary,
      section: "Referanslar" as const,
      image: r.image,
    })),

    { path: "/teknik-icgoruler", title: insightsPage.title, description: insightsPage.lead, section: "Teknik içgörüler" },
    ...insights.map((i) => ({
      path: `/teknik-icgoruler/${i.slug}`,
      title: i.title,
      description: i.lead,
      section: "Teknik içgörüler" as const,
      image: i.cover,
    })),
  ];
  return pages;
}

/** Teknik içgörü tarihleri "05 Haziran 2026" biçiminde; ISO tarihe çevrilir */
const MONTHS = ["ocak", "şubat", "mart", "nisan", "mayıs", "haziran", "temmuz", "ağustos", "eylül", "ekim", "kasım", "aralık"];
export function isoDate(tr: string): string | undefined {
  const [d, m, y] = tr.trim().split(/\s+/);
  const mi = MONTHS.indexOf(m?.toLocaleLowerCase("tr") ?? "");
  if (mi < 0 || !y) return undefined;
  return `${y}-${String(mi + 1).padStart(2, "0")}-${d.padStart(2, "0")}`;
}
