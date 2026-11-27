/**
 * Sektörler. Adlar ve tanımlar yayındaki www.akya.net/sektorler sayfalarıyla
 * birebir aynıdır (2026-11-24 taraması). URL'ler de aynı: /sektorler/[slug].
 */

export type Sector = { slug: string; name: string; summary: string };

export const sectors: Sector[] = [
  {
    slug: "veri-merkezleri",
    name: "Veri Merkezleri",
    summary:
      "Kesintisiz operasyon gerektiren veri merkezleri için güç, soğutma, izleme, zayıf akım ve sürdürülebilirlik odaklı mühendislik yaklaşımı.",
  },
  {
    slug: "kamu-ve-kritik-altyapilar",
    name: "Kamu ve Kritik Altyapılar",
    summary:
      "Yüksek güvenilirlik ve süreklilik gerektiren kamu, savunma, iletişim ve kritik operasyon alanları için mühendislik hizmetleri.",
  },
  {
    slug: "teknoloji-operasyonlari",
    name: "Teknoloji Operasyonları",
    summary: "BT, ağ, izleme, DCIM ve operasyonel veri yönetimi süreçleri için dijital altyapı ve görünürlük çözümleri.",
  },
  {
    slug: "endustriyel-tesisler",
    name: "Endüstriyel Tesisler",
    summary:
      "Üretim sürekliliği, güvenlik, enerji verimliliği ve saha izlenebilirliği için teknik analiz, test ve altyapı çözümleri.",
  },
  {
    slug: "ticari-yapilar",
    name: "Ticari Yapılar",
    summary: "Ofis, kampüs ve ticari yapılarda güvenlik, otomasyon, zayıf akım ve sürdürülebilirlik performansını artıran çözümler.",
  },
  {
    slug: "akilli-binalar-kurumsal-kampusler",
    name: "Akıllı Binalar ve Kurumsal Kampüsler",
    summary:
      "Dağıtık bina sistemlerinde güvenlik, ağ, merkezi izleme ve kaynak verimliliğini birlikte yöneten dijital altyapılar.",
  },
  {
    slug: "enerji-ve-surdurulebilirlik",
    name: "Enerji ve Sürdürülebilirlik",
    summary: "Karbon, su, enerji tüketimi ve çevresel performans göstergelerini ölçülebilir hale getiren analiz çözümleri.",
  },
  {
    slug: "karbon-ve-su-yonetimi",
    name: "Karbon ve Su Yönetimi",
    summary:
      "Emisyon ve su tüketim verilerini tesis operasyonlarıyla ilişkilendirerek azaltım, tasarruf ve geri kazanım fırsatlarını belirleyen yaklaşım.",
  },
];

/** Menü ve footer için sektör grupları (aynı sırayla) */
export const sectorGroups: { title: string; slugs: string[] }[] = [
  { title: "Kritik altyapılar", slugs: ["veri-merkezleri", "kamu-ve-kritik-altyapilar", "teknoloji-operasyonlari"] },
  { title: "Yapılar ve tesisler", slugs: ["endustriyel-tesisler", "ticari-yapilar", "akilli-binalar-kurumsal-kampusler"] },
  { title: "Sürdürülebilirlik odaklı alanlar", slugs: ["enerji-ve-surdurulebilirlik", "karbon-ve-su-yonetimi"] },
];
