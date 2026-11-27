export type Brand = {
  slug: string;
  name: string;
  field: string;
  summary: string;
  site: string;
  /** Marka sayfasının tam ekran görseli; karttan geçişte bu görsele varılır. */
  hero: string;
};

export const brands: Brand[] = [
  {
    slug: "hekimhan-dijital",
    name: "Hekimhan Dijital",
    field: "Tarım teknolojileri",
    summary:
      "Malatya Teknokent'te anahtar teslim sera, ürün kurutma makineleri, akıllı damla sulama ve güneş enerjili tarım sistemleri geliştiriyor.",
    site: "https://hekimhandijital.com/",
    hero: "/markalar/hekimhan-tarla.webp",
  },
  {
    slug: "ankasera",
    name: "Ankasera",
    field: "Akıllı tarım Ar-Ge",
    summary:
      "Tarım ve sanayi için Ar-Ge yapıyor: akıllı sulama, otonom hasat ve plazma teknolojisiyle su arıtma projeleri.",
    site: "https://ankasera.net/",
    hero: "/markalar/ankasera-sulama.png",
  },
  {
    slug: "noa-teknoloji",
    name: "Noa Teknoloji",
    field: "Çevre teknolojileri",
    summary:
      "Yenilenebilir enerji ve çevre teknolojileri alanında, fikirden ürüne yazılımın her katmanında çalışıyor.",
    site: "https://noateknoloji.com.tr/",
    hero: "/markalar/noa-enerji-depolama.jpg",
  },
  {
    slug: "mdb-medikal",
    name: "MDB Medikal",
    field: "Sağlık yazılımları",
    summary:
      "Klinik süreçleri hızlandıran sağlık yazılımları: yapay zekâ destekli teşhis, HL7 ve FHIR entegrasyonu, hastane kamera sistemleri.",
    site: "https://mdbmedikal.com.tr/",
    hero: "/markalar/mdb-yazilim.jpg",
  },
  {
    slug: "bozok-dijital",
    name: "Bozok Dijital",
    field: "Veri merkezi müşavirliği",
    summary:
      "Veri merkezi yatırımlarında fizibiliteden kabul testlerine kadar yatırımcı adına bağımsız teknik müşavirlik veriyor.",
    site: "https://bozokdijital.com/",
    hero: "/projeler/rtuk-genel.jpeg",
  },
];

export const brandBySlug = (slug: string) => brands.find((b) => b.slug === slug);
