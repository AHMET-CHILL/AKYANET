/**
 * Hakkımızda. Metinler yayındaki www.akya.net/hakkimizda sayfasıyla aynıdır
 * (2026-11-24 taraması). Rakamlar canlı ana sayfanın hero'sundaki dört
 * göstergeden. Yetkinliklerin hangi çözüm alanlarını kapsadığı yetkinlik
 * metinlerinden (canlıda yetkinlikler bağlantısız).
 */

export const about = {
  title: "Kritik tesisler ve dijital altyapılar için mühendislik odaklı teknoloji şirketi",
  lead: "AKYA Group; veri merkezi, zayıf akım, DCIM yazılımları, test ve analiz hizmetleriyle kritik altyapıların güvenli, izlenebilir ve sürdürülebilir çalışmasına katkı sağlar.",
  approachTitle: "Mühendislikten operasyona bütüncül yaklaşım",
  paragraphs: [
    "AKYA Group, dijital altyapılar ve kritik tesisler için mühendislik, yazılım, saha uygulama, test ve analiz hizmetleri sunan teknoloji odaklı bir şirkettir. Veri merkezi altyapılarından zayıf akım sistemlerine, DCIM yazılımlarından termal ve basınç testlerine kadar geniş bir çözüm alanında çalışır.",
    "Şirket; yalnızca sistem kurulumuna değil, kurulan altyapıların ölçülebilir, izlenebilir ve sürdürülebilir şekilde yönetilmesine odaklanır. Tasarım, uygulama, devreye alma, raporlama ve operasyon süreçleri bütüncül bir mühendislik modeliyle ele alınır.",
  ],
};

/** solutions: bu yetkinliğe giren çözüm alanları (aile sayfaları) */
export type Pillar = { name: string; text: string; solutions: string[] };

export const pillars: Pillar[] = [
  {
    name: "Dijital altyapı",
    text: "Veri merkezi, zayıf akım, ağ altyapısı ve izleme sistemlerini bütünleşik bir mühendislik bakışıyla ele alır.",
    solutions: ["veri-merkezi", "zayif-akim-sistemleri"],
  },
  {
    name: "Yazılım ve izleme",
    text: "DCIM, HMI, SCADA, raporlama ve operasyonel görünürlük sağlayan yazılım çözümleri geliştirir.",
    solutions: ["dcim-yazilimlari"],
  },
  {
    name: "Test ve doğrulama",
    text: "Termal testler, basınç testleri, POE analizleri ve saha ölçümleriyle sistem performansını doğrular.",
    solutions: ["termal-testler", "basinc-testleri", "poe-analizleri"],
  },
  {
    name: "Sürdürülebilirlik",
    text: "Karbon ve su analizleriyle tesislerin çevresel performansını ölçülebilir hale getirir.",
    solutions: ["karbon-analizi", "su-analizi"],
  },
];

/** Rakamlar: AKYA Group Proje Kataloğu (Kasım 2026). value sayarak artar, prefix/suffix sabit.
 *  (Önceki 360°, +25, 7/24, %100 canlı ana sayfanın hero göstergeleriydi.) */
export const stats = [
  { value: 16, prefix: "", suffix: "", label: "ülkede proje referansı" },
  { value: 4, prefix: "", suffix: "", label: "kıtada proje" },
  { value: 50, prefix: "", suffix: "+", label: "kurum ve iş ortağı" },
  { value: 30, prefix: "", suffix: "", label: "Ar-Ge ve ürün geliştirme projesi" },
] as const;

/** Hakkımızda sayfasındaki 6 adım (canlıda yalnızca adlar var). Metinler:
 *  Uygulama canlıdaki Veri Merkezi tanıtımından, diğerleri ana sayfa süreç metinlerinden. */
export const aboutApproach = {
  title: "Aynı hedefe bağlı entegre süreçler",
  text: "AKYA Group'un çalışma yaklaşımı; analiz, tasarım, uygulama, test, entegrasyon ve optimizasyon adımlarından oluşur. Her proje, saha gerçekleri ve operasyonel ihtiyaçlar dikkate alınarak değerlendirilir. Böylece veri merkezi, zayıf akım, yazılım, kalite ve saha uygulama süreçleri birbirinden kopuk değil, aynı hedefe hizmet eden entegre bir sistem olarak yönetilir.",
  steps: [
    { name: "Analiz", text: "Mevcut altyapı, tesis koşulları, operasyonel ihtiyaçlar ve teknik riskler değerlendirilir." },
    { name: "Tasarım", text: "İhtiyaçlara uygun mühendislik çözümleri proje gereksinimlerine göre planlanır." },
    { name: "Uygulama", text: "Saha uygulaması, enerji altyapısı, soğutma, kablolama ve PDU entegrasyonu kendi ekiplerimizle yürütülür." },
    { name: "Test", text: "Termal testler, basınç testleri, POE analizleri ve saha ölçümleriyle tasarım kararları doğrulanır." },
    { name: "Entegrasyon", text: "DCIM, izleme ve raporlama altyapıları tesis süreçlerine entegre edilir." },
    { name: "Optimizasyon", text: "Enerji, kapasite ve çevresel performans düzenli olarak analiz edilir." },
  ],
};

export const organization = {
  title: "Organizasyon yapımız",
  text: "AKYA Group organizasyon yapısı; teknoloji, operasyon, kalite, finans, satış ve insan kaynakları fonksiyonlarının birlikte çalıştığı bir yönetim modeli üzerine kuruludur. Bu yapı; yazılım geliştirme, saha uygulama, kalite kontrol, ürün geliştirme ve müşteri süreçlerinin net sorumluluklarla yürütülmesini sağlar.",
  note: "CTO, COO, CQO, CFO, CSO ve CHRO fonksiyonları ayrı sorumluluk alanları olarak konumlandırılır.",
  roles: [
    { code: "CTO", name: "Teknoloji" },
    { code: "COO", name: "Operasyon" },
    { code: "CQO", name: "Kalite" },
    { code: "CFO", name: "Finans" },
    { code: "CSO", name: "Satış" },
    { code: "CHRO", name: "İnsan kaynakları" },
  ],
};

export const quality = {
  title: "Kaliteyi tüm proje yaşam döngüsüne yayıyoruz",
  paragraphs: [
    "AKYA Group, kritik altyapı projelerinde kaliteyi yalnızca final kontrol aşaması olarak değil, tüm proje yaşam döngüsüne yayılan bir süreç olarak ele alır. Tasarım kontrolü, ürün giriş kontrolü, saha uygulama kontrolü, test ve devreye alma doğrulaması bu yaklaşımın temel adımlarıdır.",
    "Uygunsuzlukların önlenmesi, düzeltici faaliyetlerin takibi, standart raporlama ve sürekli iyileştirme bu yapının ayrılmaz parçalarıdır.",
  ],
  checks: ["Tasarım kontrolü", "Ürün giriş kontrolü", "Saha uygulama kontrolü", "Test ve devreye alma doğrulaması"],
};

export const verimet = {
  title: "PDU ürün geliştirme kabiliyeti",
  paragraphs: [
    "Verimet, AKYA Group'un PDU ürün geliştirme ve ürün yönetimi odağında konumlanan markasıdır. Akıllı PDU çözümleri, ürün tasarımı, üretim, test ve kalite doğrulama süreçleri bu yapı altında ele alınır.",
    "Marka; veri merkezi ve kritik tesis projelerinde enerji dağıtımı, izleme ve operasyonel görünürlük ihtiyaçlarına yönelik ürün geliştirme kabiliyetini temsil eder.",
  ],
};

/**
 * Organizasyon şeması: canlıdaki görselin (akya.net/organizasyon-semasi.png)
 * kutuları birebir; görsel yerine okunaklı ve telefona uyumlu HTML olarak çizilir.
 */
export type OrgUnit = { name: string; items: string[] };
export const orgChart: { top: string; directors: { code: string; title: string; units: OrgUnit[] }[] } = {
  top: "CEO / Genel Müdür",
  directors: [
    {
      code: "CTO",
      title: "Teknoloji Direktörü",
      units: [
        { name: "Yazılım Geliştirme Ekibi", items: ["DCIM Yazılımı", "HMI Arayüzleri", "SCADA Entegrasyonları", "Raporlama & Dashboard"] },
        { name: "Sistem ve Altyapı Ekibi", items: ["Veri Merkezi İzleme Sistemleri", "Ağ ve Sunucu Altyapısı", "Siber Güvenlik Altyapısı"] },
        { name: "Ürün ve Ar-Ge Ekibi", items: ["Yeni Ürün Geliştirme", "IoT / Sensör Entegrasyonları", "Teknik Dokümantasyon"] },
        { name: "VERİMET", items: ["Ürün Tasarımı", "Üretim", "Test ve Kalite", "Ürün Yönetimi"] },
      ],
    },
    {
      code: "COO",
      title: "Operasyon Direktörü",
      units: [
        { name: "Proje Yönetimi", items: ["Veri Merkezi Projeleri", "Zayıf Akım Projeleri", "Kritik Tesis Projeleri"] },
        { name: "Saha Uygulama Ekibi", items: ["Montaj ve Devreye Alma", "Fiber / Cat6 Altyapı", "Rack, PDU, UPS, Soğutma Koordinasyonu"] },
        { name: "Bakım ve Destek", items: ["Servis Süreçleri", "Arıza Müdahale", "Periyodik Kontrol"] },
      ],
    },
    {
      code: "CQO",
      title: "Kalite ve Süreç Direktörü",
      units: [
        { name: "Kalite Yönetim Sistemi", items: ["ISO 9001 Süreçleri", "Prosedür ve Talimatlar", "İç Tetkik"] },
        {
          name: "Kalite Kontrol Süreci",
          items: ["Tasarım Kontrolü", "Malzeme / Ürün Giriş Kontrolü", "Saha Uygulama Kontrolü", "Test ve Devreye Alma Kontrolü", "Final Kabul / Raporlama"],
        },
        { name: "Sürekli İyileştirme", items: ["Uygunsuzluk Yönetimi", "Düzeltici Faaliyetler", "Performans Göstergeleri"] },
      ],
    },
    {
      code: "CFO",
      title: "Finans Direktörü",
      units: [{ name: "", items: ["Muhasebe", "Satın Alma", "Bütçe ve Maliyet Kontrol", "Sözleşme / Hakediş Takibi"] }],
    },
    {
      code: "CSO",
      title: "Satış ve İş Geliştirme Direktörü",
      units: [{ name: "", items: ["Kurumsal Satış", "Teklif Hazırlama", "Müşteri İlişkileri", "Pazarlama / Kurumsal İletişim"] }],
    },
    {
      code: "CHRO",
      title: "İnsan Kaynakları ve İdari İşler",
      units: [{ name: "", items: ["İşe Alım", "Eğitim ve Yetkinlik Yönetimi", "İSG Koordinasyonu", "İdari İşler"] }],
    },
  ],
};

/** E-posta gizlilik ve yasal uyarı: canlıdaki /hakkimizda/e-posta-disclaimer sayfası birebir */
export const emailDisclaimer = {
  title: "E-posta Gizlilik ve Yasal Uyarı",
  lead: "AKYA Dijital Dönüşüm A.Ş. tarafından gönderilen e-postalara ilişkin gizlilik ve yasal uyarı metni.",
  teaser: "AKYA Dijital Dönüşüm A.Ş. tarafından gönderilen e-postalar ve eklerine ilişkin gizlilik, sorumluluk ve fikri mülkiyet koşullarını inceleyebilirsiniz.",
  heading: "Gizlilik ve Yasal Uyarı",
  paragraphs: [
    "Bu e-posta ve ekleri gizli ve/veya özel nitelikte bilgiler içerebilir ve yalnızca gönderildiği kişi veya kurumun kullanımına yöneliktir. E-postanın muhatabı değilseniz veya içeriği ile ilgili yetkiniz bulunmuyorsa, gönderenin ve/veya ilgili hak sahibinin önceden yazılı izni olmaksızın bu e-postanın okunması, değiştirilmesi, kopyalanması, üçüncü kişilerle paylaşılması, yayımlanması, ifşa edilmesi, iletilmesi veya herhangi bir amaçla kullanılması yasaktır.",
    "Bu e-postanın amaçlanan muhatabı değilseniz veya e-posta tarafınıza yanlışlıkla ulaşmışsa, lütfen göndereni derhal bilgilendiriniz ve e-postayı ekleriyle birlikte sisteminizden siliniz.",
    "Elektronik posta iletişiminin güvenli, kesintisiz veya hatasız olduğuna ilişkin herhangi bir garanti verilmemektedir. Bu nedenle mesajın iletiminde gecikme, eksiklik, kayıp, değişiklik veya virüs bulunması söz konusu olabilir. AKYA Dijital Dönüşüm A.Ş., e-posta iletimi sırasında meydana gelebilecek bu tür aksaklıklardan ve mesajın yetkisiz kullanımı, paylaşılması, iletilmesi veya depolanmasından kaynaklanabilecek zararlardan, yürürlükteki mevzuatın izin verdiği ölçüde sorumlu tutulamaz.",
    "Bu e-postanın içeriğinde yer alan görüş ve değerlendirmeler, aksi açıkça belirtilmedikçe, yalnızca mesajı gönderen kişiye aittir ve AKYA Dijital Dönüşüm A.Ş.'nin resmi görüş veya beyanı olarak değerlendirilmemelidir.",
    "Bu e-posta ve eklerinde yer alan veya bunlar aracılığıyla paylaşılan, AKYA Dijital Dönüşüm A.Ş.'ye ait ya da şirket adına oluşturulmuş fikri ve sınai mülkiyet hakları, ilgili hak sahiplerine aittir. Bu kapsamda yer alan her türlü bilgi, belge, tasarım, yazılım, teknik doküman ve diğer fikri ürün üzerindeki maddi ve manevi haklar saklıdır. İlgili hak sahibinin yazılı izni olmaksızın bunların çoğaltılması, kullanılması, değiştirilmesi veya üçüncü kişilerle paylaşılması yasaktır.",
  ],
};
