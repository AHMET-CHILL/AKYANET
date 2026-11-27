/**
 * İletişim. Metinler, adres, e-posta, telefon ve form seçenekleri yayındaki
 * www.akya.net "Projeniz mi var?" bölümü ve footer'ıyla aynıdır.
 */
export const contact = {
  title: "Projeniz mi var?",
  lead: "Dijital dönüşüm yol haritanızı, mevcut sistemlerinizi veya yeni ürün fikrinizi birlikte değerlendirelim.",
  address: "1552. Sokak, Çiğdem Mahallesi, No:1, Kat:4, Çankaya, Ankara, Türkiye",
  email: "info@akya.net",
  phone: "0312 511 22 22",
  phoneHref: "tel:+903125112222",
  /* Google Haritalar: AKYA Group işletme kaydının gömme adresi ve konumu */
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3061.5989156520295!2d32.8058128793457!3d39.883221199999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8d355c010dfe80fb%3A0x4692ed960bfc44f0!2sAKYA%20Group!5e0!3m2!1str!2str!4v1795764526942!5m2!1str!2str",
  directionsHref: "https://www.google.com/maps/dir/?api=1&destination=39.8832212,32.8058129",
  topics: ["Bir projem var", "Bilgi almak istiyorum", "İş ortaklığı konuşmak istiyorum"],
} as const;

/**
 * Sosyal hesaplar. LinkedIn yayındaki akya.net'te; GitHub AKYA'nın AyMON
 * duyurusundaki hesap. Instagram adresi doğrulanınca buraya eklenecek.
 */
export const social = [
  { name: "LinkedIn", href: "https://tr.linkedin.com/company/akya-group", icon: "linkedin" },
  { name: "GitHub", href: "https://github.com/akya-dev", icon: "github" },
] as const;

export const footer = {
  tagline: "Kritik tesisler ve dijital altyapılar için ölçülebilir mühendislik çözümleri.",
  copyright: "© 2026 AKYA DİJİTAL DÖNÜŞÜM A.Ş. Tüm hakları saklıdır.",
  /* Kurumsal sayfalar (menüde Hakkımızda doğrudan; diğerleri footer'da) */
  company: [
    { name: "Hakkımızda", href: "/hakkimizda" },
    { name: "Projeler", href: "/projeler" },
    { name: "Referanslar", href: "/referanslar" },
    { name: "Teknik içgörüler", href: "/teknik-icgoruler" },
    { name: "İletişim", href: "/iletisim" },
    { name: "E-posta yasal uyarı", href: "/hakkimizda/e-posta-disclaimer" },
  ],
} as const;
