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
  topics: ["Bir projem var", "Bilgi almak istiyorum", "İş ortaklığı konuşmak istiyorum"],
} as const;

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
