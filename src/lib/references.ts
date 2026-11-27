/**
 * Referans projeler. Metinler akya.net/referanslar ve proje detay sayfalarından
 * (2026-11-24 itibarıyla) alındı; yapılan işlerin başlıkları sitedekiyle aynıdır.
 * `step`: işin, ana sayfadaki üç adımdan (Tasarlıyoruz / Kuruyoruz / Ölçüyoruz) hangisine düştüğü.
 * `families`: projenin dokunduğu çözüm alanları (aile sayfalarındaki "Sahada" bölümü için;
 * yapılan işlerden çıkarılmış yorumdur).
 */

export type Step = "Tasarlıyoruz" | "Kuruyoruz" | "Ölçüyoruz";

export type Reference = {
  slug: string;
  title: string;
  client: string;
  status: "Tamamlandı" | "Devam ediyor";
  summary: string;
  works: { title: string; step: Step }[];
  image: string;
  logo: { src: string; w: number; h: number };
  families: string[];
  /** Projenin sektörleri (sektör sayfalarının "Sahada" bölümü için; kurumdan çıkarılmış yorumdur) */
  sectors: string[];
};

export const references: Reference[] = [
  {
    slug: "rtuk-veri-merkezi",
    title: "RTÜK Veri Merkezi",
    client: "RTÜK",
    status: "Devam ediyor",
    summary:
      "Kapasite artırımı, ek soğutma, güç dağıtımı, kablolama ve Verimet PDU çözümleriyle veri merkezi altyapısı daha güçlü, izlenebilir ve sürdürülebilir hale getiriliyor.",
    works: [
      { title: "Kontrollü kapasite artırımı", step: "Tasarlıyoruz" },
      { title: "Soğutma kapasitesinin güçlendirilmesi", step: "Kuruyoruz" },
      { title: "Enerji altyapısı ve pano düzenlemeleri", step: "Kuruyoruz" },
      { title: "Verimet akıllı PDU çözümleri", step: "Kuruyoruz" },
    ],
    image: "/projeler/rtuk-koridor.jpeg",
    logo: { src: "/referanslar/rtuk.png", w: 334, h: 154 },
    families: ["veri-merkezi"],
    sectors: ["veri-merkezleri", "kamu-ve-kritik-altyapilar"],
  },
  {
    slug: "turk-telekom-umitkoy-veri-merkezi",
    title: "Türk Telekom Ümitköy Veri Merkezi",
    client: "Türk Telekom",
    status: "Devam ediyor",
    summary:
      "DCIM yazılımı, merkezi izleme ve gelişmiş entegrasyonlarla veri merkezi operasyonları daha görünür, ölçülebilir ve yönetilebilir hale getiriliyor.",
    works: [
      { title: "Merkezi DCIM yönetim platformu", step: "Kuruyoruz" },
      { title: "Canlı izleme ve alarm yönetimi", step: "Ölçüyoruz" },
      { title: "Enerji ve kapasite görünürlüğü", step: "Ölçüyoruz" },
    ],
    image: "/projeler/turk-telekom-umitkoy-veri-merkezi.jpg",
    logo: { src: "/referanslar/turk-telekom.svg", w: 130, h: 44 },
    families: ["dcim-yazilimlari", "veri-merkezi"],
    sectors: ["veri-merkezleri", "teknoloji-operasyonlari"],
  },
  {
    slug: "cevre-ve-sehircilik-bakanligi-veri-merkezi",
    title: "Çevre ve Şehircilik Bakanlığı Veri Merkezi",
    client: "Çevre, Şehircilik ve İklim Değişikliği Bakanlığı",
    status: "Tamamlandı",
    summary:
      "Yapısal kablolama, termal ve CFD analizleri, sensör ağı ve gelişmiş erişim kontrol çözümleriyle veri merkezi daha ölçülebilir, güvenli ve yönetilebilir hale getirildi.",
    works: [
      { title: "Yapısal kablolama altyapısı", step: "Kuruyoruz" },
      { title: "Termal analiz ve CFD analizi", step: "Ölçüyoruz" },
      { title: "Basınç ve hava kaçağı analizi", step: "Ölçüyoruz" },
      { title: "Çevresel sensör ağı", step: "Kuruyoruz" },
    ],
    image: "/projeler/cevre-sehircilik-veri-merkezi.jpg",
    logo: { src: "/referanslar/cevre-bakanligi.svg", w: 280, h: 79 },
    families: ["zayif-akim-sistemleri", "termal-testler", "basinc-testleri", "dcim-yazilimlari"],
    sectors: ["veri-merkezleri", "kamu-ve-kritik-altyapilar"],
  },
  {
    slug: "ptt-veri-merkezi",
    title: "PTT Veri Merkezi",
    client: "PTT",
    status: "Tamamlandı",
    summary:
      "Kartlı geçiş sistemi panosu, merkezi yetkilendirme ve yazılım entegrasyonlarıyla kritik alan erişimleri güvenli, izlenebilir ve yönetilebilir hale getirildi.",
    works: [
      { title: "Merkezi PDKS kontrol panosu", step: "Kuruyoruz" },
      { title: "Yazılım entegrasyonları", step: "Kuruyoruz" },
      { title: "Devreye alma ve sistem kontrolleri", step: "Ölçüyoruz" },
    ],
    image: "/projeler/ptt-pdks-panosu.jpeg",
    logo: { src: "/referanslar/ptt.png", w: 1010, h: 310 },
    families: ["zayif-akim-sistemleri"],
    sectors: ["veri-merkezleri", "kamu-ve-kritik-altyapilar"],
  },
];

/** Canlı sitedeki adres yapısı: /referanslar/[durum]/[proje] */
export type StatusSlug = "tamamlanan" | "devam-eden";
export const statusSlug = (r: Reference): StatusSlug => (r.status === "Tamamlandı" ? "tamamlanan" : "devam-eden");
export const referenceHref = (r: Reference) => `/referanslar/${statusSlug(r)}/${r.slug}`;
export const referenceBySlug = (slug: string) => references.find((r) => r.slug === slug);

/** Durum grupları: başlık ve açıklama canlı sitedeki /referanslar sayfasından */
export const referenceGroups: { slug: StatusSlug; title: string; text: string }[] = [
  { slug: "tamamlanan", title: "Tamamlanan projeler", text: "Teslim edilmiş veri merkezi, erişim kontrolü ve kritik altyapı çalışmalarımız." },
  {
    slug: "devam-eden",
    title: "Devam eden projeler",
    text: "Operasyonel görünürlük, kapasite ve altyapı sürekliliği odağında devam eden çalışmalarımız.",
  },
];
