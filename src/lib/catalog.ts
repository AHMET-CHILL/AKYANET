/**
 * AKYA Group Proje Kataloğu (AKYA_Group_Project_Catalogue_EN.pdf, Kasım 2026).
 * Metinler kataloğun İngilizce sürümünden Türkçeye çevrildi; Türkçe sürüm
 * gelirse birebir onunla değiştirilmeli. Katalogda fotoğraf yok; "nasıl çalışır"
 * adımları her projede üç adım.
 *
 * Yayın öncesi karar: savunma ve güvenlik projeleri (`sensitive: true`) herkese
 * açık sitede gösterilecek mi? (bkz. visibleProjects)
 */

export type CatalogSector = { slug: string; no: string; name: string; intro: string };

export const catalogSectors: CatalogSector[] = [
  {
    slug: "su-ve-altyapi",
    no: "01",
    name: "Su ve altyapı",
    intro: "Şehir ölçeğinde su dağıtımından tuzdan arındırma tesislerine: SCADA ve RTU ile uzaktan izlenen altyapılar.",
  },
  {
    slug: "enerji",
    no: "02",
    name: "Enerji, petrol ve gaz",
    intro: "Açık deniz sahalarından güneş ve biyokütle santrallerine: kritik enerji tesislerinde otomasyon ve kontrol.",
  },
  {
    slug: "akilli-sehir-ve-guvenlik",
    no: "03",
    name: "Akıllı şehir ve güvenlik",
    intro: "Kentsel IoT altyapısından cezaevi çevre güvenliğine: sahada çalışan akıllı sistemler.",
  },
  {
    slug: "savunma-ve-havacilik",
    no: "04",
    name: "Savunma ve havacılık",
    intro: "Terahertz görüntülemeden radar sistemlerine ve güç yönetimi elektroniğine: ileri teknoloji projeleri.",
  },
  {
    slug: "endustri-ve-dijital-donusum",
    no: "05",
    name: "Endüstri ve dijital dönüşüm",
    intro: "Otomotivden lojistiğe: üretim hatlarını veriye, veriyi karara dönüştüren sistemler.",
  },
  {
    slug: "elektronik-ve-cihaz-tasarimi",
    no: "06",
    name: "Elektronik ve cihaz tasarımı",
    intro: "PCB tasarımından bitmiş ürüne: kartlar, sensörler, ölçüm ve haberleşme cihazları.",
  },
  {
    slug: "saglik-tarim-ve-cevre",
    no: "07",
    name: "Sağlık, tarım ve çevre",
    intro: "Steril ameliyat kabinlerinden süne tespitine ve karbon hesaplamaya: günlük hayata dokunan projeler.",
  },
  {
    slug: "arge",
    no: "08",
    name: "Ar-Ge portföyü",
    intro: "Ölçüm, analiz ve yapay zekâ; robotik, yazılım ve endüstriyel IoT alanlarında Ar-Ge projeleri.",
  },
];

/** Katalogdaki "nasıl çalışır" çiziminin türü (hareketli çizimler bu türlere göre) */
export type CatalogProject = {
  no: number;
  slug: string;
  sector: string;
  /** Katalogdaki sayfa üst etiketi (Su ve altyapı, Enerji, Güvenlik…) */
  label: string;
  client: string;
  title: string;
  what: string;
  does: string;
  benefit: string;
  steps: [string, string, string];
  location: string | null;
  /** Haritadaki ülkeler */
  countries: string[];
  technology: string;
  type?: string;
  sensitive?: boolean;
};

export const catalogProjects: CatalogProject[] = [
  {
    no: 1,
    slug: "libya-yapay-nehir-scada",
    sector: "su-ve-altyapi",
    label: "Su ve altyapı",
    client: "EPC yüklenicisi",
    title: "Yapay Nehir SCADA ve RTU",
    what: "Libya'nın çölü boydan boya geçen yapay nehir su iletim hattı için uzaktan izleme ve kontrol altyapısı. Hat, geniş bir coğrafyaya yayılmış istasyonlardan oluşur.",
    does: "Hat boyunca dağıtılmış RTU'lar debi, basınç ve vana durumunu toplar, SCADA merkezine gönderir ve merkezden gelen komutları sahada uygular.",
    benefit: "Uzun bir hattın tek ekrandan yönetimi, arızalara hızlı müdahale ve su kayıplarının erken tespiti.",
    steps: [
      "Sahadaki RTU'lar debi, basınç ve vana verilerini okur.",
      "Veriler telemetriyle SCADA merkezine gönderilir.",
      "Operatör hattı izler ve vanaları uzaktan kontrol eder.",
    ],
    location: "Libya",
    countries: ["Libya"],
    technology: "SCADA, RTU, Telemetri",
  },
  {
    no: 2,
    slug: "aski-kaski-su-scada",
    sector: "su-ve-altyapi",
    label: "Su ve altyapı",
    client: "ASKİ · KASKİ",
    title: "Şehir Suyu SCADA ve RTU",
    what: "Şehir su şebekesini barajdan musluğa kadar izleyen merkezi otomasyon sistemi; Ankara, Kayseri ve Atatürk Barajı'nda uygulandı.",
    does: "Depo seviyelerini, pompa istasyonlarını ve hat basınçlarını anlık izler; pompaları uzaktan kontrol eder ve olağan dışı durumlarda alarm üretir.",
    benefit: "Kesintisiz su temini, daha enerji verimli pompa işletmesi ve sahaya gitmeden yürütülen operasyon.",
    steps: [
      "Depolarda ve pompa istasyonlarında ölçüm alınır.",
      "RTU'lar verileri merkeze gönderir ve alarm üretir.",
      "Merkez pompaları ve vanaları uzaktan kontrol eder.",
    ],
    location: "Ankara, Kayseri",
    countries: ["Türkiye"],
    technology: "SCADA, RTU",
  },
  {
    no: 3,
    slug: "umman-tuzdan-arindirma-scada",
    sector: "su-ve-altyapi",
    label: "Su ve altyapı",
    client: "Kamu su idaresi",
    title: "Tuzdan Arındırma SCADA ve RTU",
    what: "Deniz suyunu içme suyuna dönüştüren bir tuzdan arındırma tesisi için kontrol ve izleme sistemi.",
    does: "Tesisin arıtma hatlarından proses verilerini toplar; pompaları ve ekipmanı tek bir merkezden izlenebilir ve yönetilebilir hale getirir.",
    benefit: "Kararlı su kalitesi, planlı bakım ve kritik ekipmanın korunması.",
    steps: ["Deniz suyu alınır ve arıtılır.", "RTU'lar proses verilerini toplar.", "SCADA hepsini tek ekranda izler."],
    location: "Umman",
    countries: ["Umman"],
    technology: "SCADA, RTU, Proses kontrol",
  },
  {
    no: 4,
    slug: "bp-acik-deniz-scada",
    sector: "enerji",
    label: "Enerji",
    client: "BP",
    title: "Açık Deniz Gaz Enjeksiyonu SCADA",
    what: "Açık deniz sahasındaki gaz enjeksiyonu prosesini izleyen SCADA altyapısı. BP ile Abu Dabi'de bir CSP açık deniz SCADA projesi de yürütüldü.",
    does: "Platform ekipmanından basınç, debi ve durum verilerini toplar; operatörlere kontrol odasından anlık görünürlük sağlar.",
    benefit: "Uzak ve zorlu bir sahada daha güvenli operasyon, daha az saha ziyareti ve daha hızlı karar.",
    steps: [
      "Platform ekipmanından basınç ve debi okunur.",
      "Veriler endüstriyel haberleşmeyle iletilir.",
      "Kontrol odası prosesi anlık izler.",
    ],
    location: "Abu Dabi",
    countries: ["BAE"],
    technology: "SCADA, Açık deniz",
  },
  {
    no: 5,
    slug: "abb-dcs-kabin-optimizasyonu",
    sector: "enerji",
    label: "Enerji",
    client: "ABB",
    title: "DCS Kabin Optimizasyonu",
    what: "Dağıtık kontrol sistemi (DCS) kabinlerinin tasarımı ve yerleşim optimizasyonu.",
    does: "Kabin içindeki modül, kablo ve G/Ç yerleşimini yeniden düzenleyerek derli toplu, bakımı kolay bir yapı oluşturur.",
    benefit: "Daha verimli kabin alanı, daha hızlı devreye alma ve daha kolay arıza bulma.",
    steps: [
      "Mevcut kabin ve G/Ç yapısı incelenir.",
      "Modül ve kablo yerleşimi yeniden tasarlanır.",
      "Derli toplu, bakımı kolay kabin devreye alınır.",
    ],
    location: "Paris, Abu Dabi",
    countries: ["Fransa", "BAE"],
    technology: "DCS, Kabin mühendisliği",
  },
  {
    no: 6,
    slug: "kalyon-kosgeb-gunes-enerjisi",
    sector: "enerji",
    label: "Enerji",
    client: "KALYON · KOSGEB",
    title: "Güneş Santrali Altyapısı ve Yoğunlaştırılmış Güneş Paneli",
    what: "KALYON için güneş enerjisi santrali altyapısı; KOSGEB desteğiyle Van'da yoğunlaştırılmış güneş paneli (CSP) geliştirme.",
    does: "Santral sahasının altyapısını kurar; CSP tarafında güneş ışığını aynalarla tek bir noktaya odaklayan bir panel geliştirir.",
    benefit: "Temiz enerji üretimi ve güneşi bol bölgelerde güneş ışığının daha verimli kullanılması.",
    steps: [
      "Güneş ışığı paneller ya da aynalarla toplanır.",
      "CSP'de ışık tek bir noktaya odaklanır.",
      "Enerji santral altyapısı üzerinden iletilir.",
    ],
    location: "Türkiye, Van",
    countries: ["Türkiye"],
    technology: "Güneş PV, CSP",
  },
  {
    no: 7,
    slug: "kocsistem-akilli-sehir",
    sector: "akilli-sehir-ve-guvenlik",
    label: "Akıllı şehir",
    client: "KoçSistem",
    title: "Akıllı Şehir Platformu, 1. ve 2. Faz",
    what: "Şehrin altyapısını sensörler ve ağlar üzerinden birbirine bağlayan akıllı şehir platformu; Irak'ın Kerkük kentinde iki fazda hayata geçirildi.",
    does: "Sahadaki IoT cihazlarından gelen verileri tek bir platformda toplar; belediyenin hizmetlerini izlemesini ve yönetmesini sağlar.",
    benefit: "Veriye dayalı şehir yönetimi, kaynakların verimli kullanımı ve vatandaşa daha hızlı hizmet.",
    steps: [
      "Şehirdeki sensörler veri üretir.",
      "Veriler ağ üzerinden platformda toplanır.",
      "Belediye hizmetleri tek bir panelden izler.",
    ],
    location: "Kerkük, Irak",
    countries: ["Irak"],
    technology: "IoT, Platform",
  },
  {
    no: 8,
    slug: "adalet-bakanligi-akilli-cit",
    sector: "akilli-sehir-ve-guvenlik",
    label: "Güvenlik",
    client: "Adalet Bakanlığı",
    title: "Akıllı Çit Sistemi",
    what: "Cezaevleri için sensör tabanlı akıllı çevre güvenlik sistemi; Samsun ve Manavgat'ta uygulandı.",
    does: "Çite tırmanma, kesme ya da kurcalama girişimlerini algılar ve yerini anında kontrol merkezine bildirir.",
    benefit: "Kesintisiz çevre güvenliği ve olayın yaşandığı bölgeye hızlı müdahale.",
    steps: ["Çit sensörleri kurcalamayı algılar.", "Sistem olayın bölgesini belirler.", "Kontrol merkezine anında alarm gider."],
    location: "Samsun, Antalya",
    countries: ["Türkiye"],
    technology: "Sensör, Alarm",
    sensitive: true,
  },
  {
    no: 9,
    slug: "iraqcell-vodafone-baz-istasyonu",
    sector: "akilli-sehir-ve-guvenlik",
    label: "Haberleşme",
    client: "IraqCell · Vodafone",
    title: "Baz İstasyonu Uzaktan İzleme ve Kilit Sistemi",
    what: "Uzak telekom sahaları için uzaktan izleme (IraqCell, Bağdat) ve elektronik erişim kontrolü (Vodafone, Yunanistan).",
    does: "Saha ve kabin durumunu uzaktan izler; kapılara ve kabinlere yalnızca yetkili personelin erişmesini sağlar.",
    benefit: "Daha az saha ziyareti, yetkisiz erişime karşı koruma ve kayıtlı erişim geçmişi.",
    steps: [
      "Sahadaki cihaz kabin ve kapı durumunu izler.",
      "Yetkili kullanıcılar doğrulanır.",
      "Bütün olaylar merkezde kaydedilir.",
    ],
    location: "Bağdat, Yunanistan",
    countries: ["Irak", "Yunanistan"],
    technology: "Uzaktan izleme, Kilitleme",
  },
  {
    no: 10,
    slug: "havelsan-terahertz",
    sector: "savunma-ve-havacilik",
    label: "Savunma",
    client: "HAVELSAN",
    title: "Terahertz Sistemleri",
    what: "Mikrodalga ile kızılötesi arasındaki terahertz bandında çalışan ileri savunma sistemleri.",
    does: "Malzemelerin içini temassız görebilmesiyle bilinen terahertz bandında sinyal üretir, algılar ve sayısal olarak işler.",
    benefit: "İyonlaştırmayan, temassız algılamayla güvenlik uygulamaları için yeni bir göz.",
    steps: [
      "Terahertz bandında bir sinyal üretilir.",
      "Geri dönen sinyal algılanır.",
      "Sinyal sayısal olarak işlenir ve yorumlanır.",
    ],
    location: "Ankara",
    countries: ["Türkiye"],
    technology: "Terahertz, Radar",
    sensitive: true,
  },
  {
    no: 11,
    slug: "eurostars-hava-tespit-radari",
    sector: "savunma-ve-havacilik",
    label: "Savunma",
    client: "AKYA · EUROSTARS",
    title: "Hava Hedefi Tespit ve Güvenlik Radarı",
    what: "AKYA'nın Avrupa'nın EUROSTARS Ar-Ge programı kapsamında geliştirdiği, hava hedeflerine yönelik bir tespit radarı.",
    does: "Gönderilen sinyalin yansımalarını işleyerek hareket eden hava hedeflerini algılar ve konumlarını belirler.",
    benefit: "Kritik tesisler için erken uyarı ve sürekli hava sahası farkındalığı.",
    steps: [
      "Radar hava sahasına sinyal gönderir.",
      "Hedeflerden gelen yansımalar algılanır.",
      "Sinyal işleme hedefin yerini bulur.",
    ],
    location: "Türkiye",
    countries: ["Türkiye"],
    technology: "Radar, Sinyal işleme",
    sensitive: true,
  },
  {
    no: 12,
    slug: "faurecia-otomotiv-uretim",
    sector: "endustri-ve-dijital-donusum",
    label: "Endüstri",
    client: "Faurecia",
    title: "Otomotiv Üretim Çözümleri, 8 Ülke",
    what: "Türkiye, ABD, Meksika, İtalya, Fransa, Polonya, Çekya ve İspanya'daki otomotiv yan sanayi üretim hatları için geliştirilen çözümler.",
    does: "Üretim hatlarındaki makineleri ve süreçleri izlenebilir, ölçülebilir ve karşılaştırılabilir hale getirir.",
    benefit: "Ülkeler arasında ortak bir üretim altyapısı ve tekrarlanabilir kalite.",
    steps: ["Hattaki makinelerden veri toplanır.", "Süreçler ölçülür.", "Performans tesisler arasında karşılaştırılır."],
    location: "8 ülke",
    countries: ["Türkiye", "ABD", "Meksika", "İtalya", "Fransa", "Polonya", "Çekya", "İspanya"],
    technology: "Endüstri 4.0, Otomasyon",
  },
  {
    no: 13,
    slug: "sumitomo-robotik-boru-muayenesi",
    sector: "endustri-ve-dijital-donusum",
    label: "Endüstri",
    client: "SUMITOMO",
    title: "Robotik Boru Hattı Muayenesi",
    what: "Boru hatlarını robotlarla inceleyen bir muayene sistemi.",
    does: "Robot hat boyunca ilerler; korozyon ve çatlak gibi kusurları kameralar ve sensörlerle tespit edip kaydeder.",
    benefit: "İnsanın ulaşamadığı yerlerde güvenli muayene ve sızıntı riskinin erken görülmesi.",
    steps: ["Robot boru hattına yerleştirilir.", "Hattı sensörlerle tarar.", "Kusurlar yerleriyle birlikte raporlanır."],
    location: "Suudi Arabistan",
    countries: ["Suudi Arabistan"],
    technology: "Robotik, Sensör",
  },
  {
    no: 14,
    slug: "aras-kargo-akilli-dolap",
    sector: "endustri-ve-dijital-donusum",
    label: "Lojistik",
    client: "Aras Kargo",
    title: "Lojistik Dolap Otomasyonu",
    what: "Gönderilerin bırakılıp teslim alınabildiği akıllı kargo dolabı.",
    does: "Her bölmeye elektronik kilit ve kontrolcü entegre eder; bölmeler kodla açılır ve dolap merkezi sistemle haberleşir.",
    benefit: "Kuryeyi beklemeden 7/24 teslimat ve daha az başarısız teslimat.",
    steps: [
      "Kurye gönderiyi dolaba bırakır.",
      "Alıcıya teslim alma kodu gönderilir.",
      "Alıcı bölmeyi kodla açar ve gönderisini alır.",
    ],
    location: "Türkiye",
    countries: ["Türkiye"],
    technology: "Otomasyon, Elektronik kilit",
  },
  {
    no: 15,
    slug: "elimko-olcum-cihazlari",
    sector: "elektronik-ve-cihaz-tasarimi",
    label: "Elektronik",
    client: "Elimko",
    title: "Endüstriyel Ölçüm Cihazı Ailesi",
    what: "16 kanallı sıcaklık analizörü, 72×72 RTC okuyucu ve 11000 PT100 analog karttan oluşan bir ölçüm ürünleri ailesi.",
    does: "PT100 sensörlerle bir prosesin farklı noktalarındaki sıcaklığı aynı anda ölçer ve panelde gösterir.",
    benefit: "Hassas proses kontrolü ve sanayiye hazır, yerli tasarım ölçüm ürünleri.",
    steps: [
      "PT100 sensörler prosese yerleştirilir.",
      "Analog kart sinyalleri sayısala çevirir.",
      "Cihaz 16 kanalın hepsini aynı anda gösterir.",
    ],
    location: "Türkiye",
    countries: ["Türkiye"],
    technology: "PCB, Ölçüm",
  },
  {
    no: 16,
    slug: "novartis-steril-ameliyat-kabini",
    sector: "saglik-tarim-ve-cevre",
    label: "Sağlık",
    client: "Novartis",
    title: "Mobil Steril Ameliyat Kabini",
    what: "Steril bir ortam sağlayan taşınabilir ameliyat kabini; Sağlık Bakanlığı ile birlikte. Göz enjeksiyonları için geliştirilen operasyon kabini de aynı ürün ailesindendir.",
    does: "Kapalı yapısı, dış ortamdan ayrılmış kontrollü ve temiz bir çalışma alanı oluşturur.",
    benefit: "Hastane ameliyathanesi dışında güvenli işlem imkânı.",
    steps: ["Kabin sahada kurulur.", "Kapalı yapı steril bir alan oluşturur.", "İşlem kontrollü bir ortamda yapılır."],
    location: "Türkiye",
    countries: ["Türkiye"],
    technology: "Tıbbi cihaz",
  },
  {
    no: 17,
    slug: "tmo-sune-tespit-sistemi",
    sector: "saglik-tarim-ve-cevre",
    label: "Tarım",
    client: "TMO",
    title: "Süne Tespit Sistemi",
    what: "Buğdayda süne zararını görüntü işlemeyle tespit eden bir sistem.",
    does: "Kamera görüntülerini yazılımla analiz eder ve süne zararını otomatik olarak işaretler.",
    benefit: "Gözle kontrole göre daha hızlı, daha tutarlı ve tamamen kayıt altında kalite değerlendirmesi.",
    steps: ["Kamera ürünü görüntüler.", "Yazılım görüntüyü analiz eder.", "Süne zararı otomatik işaretlenir."],
    location: "Türkiye",
    countries: ["Türkiye"],
    technology: "Görüntü işleme",
  },
  {
    no: 18,
    slug: "termal-goruntuleme-kalite-kontrol",
    sector: "arge",
    label: "Ar-Ge",
    client: "AKYA",
    title: "Termal Görüntülemeyle Kalite Kontrol",
    what: "Üretim hattındaki ürünleri termal kamerayla inceleyen, yapay zekâ destekli bir kalite kontrol sistemi; AKYA'nın endüstriyel Ar-Ge projesi.",
    does: "Her ürünün ısı haritasını çıkarır; yapay zekâ olağan dışı sıcaklık desenlerini kusur olarak işaretler.",
    benefit: "Gözün göremediği kusurları yakalar; hat içinde otomatik kalite kontrol.",
    steps: [
      "Termal kamera bant üzerindeki ürünü görüntüler.",
      "Yapay zekâ ısı desenini değerlendirir.",
      "Kusurlu ürün işaretlenir.",
    ],
    location: null,
    countries: ["Türkiye"],
    technology: "Termal kamera, Yapay zekâ",
    type: "Endüstriyel Ar-Ge",
  },
  {
    no: 19,
    slug: "toprak-analizorleri",
    sector: "arge",
    label: "Ar-Ge",
    client: "BOZOK · KARATAY",
    title: "Toprak Analizörleri",
    what: "Topraktaki besin değerlerini ölçen N-P-K, FTIR tabanlı ve taşınabilir analizörler ile bulut tabanlı meteorolojik toprak analizörü.",
    does: "Topraktaki azot, fosfor ve potasyum gibi değerleri ölçer; bulut tabanlı model bu verileri hava durumu bilgisiyle birleştirir.",
    benefit: "Tam gerektiği kadar gübre, daha akıllı tarım ve laboratuvar beklemeden sahada sonuç.",
    steps: [
      "Prob ya da numuneyle ölçüm alınır.",
      "Cihaz N, P ve K değerlerini hesaplar.",
      "Sonuçlar sahada ve bulutta gösterilir.",
    ],
    location: null,
    countries: ["Türkiye"],
    technology: "Spektroskopi, GSM / GPS",
    type: "Ar-Ge",
  },
  {
    no: 20,
    slug: "robot-tutucu-agirlik-sensoru",
    sector: "arge",
    label: "Ar-Ge",
    client: "AKYA · ANKASERA",
    title: "Robot Tutucu Ağırlık Sensörü",
    what: "Robot tutuculara ve kollarına entegre edilen ağırlık sensörü ve yazılımı.",
    does: "Robot parçayı kavradığı anda ağırlığını ölçer; ayrı bir tartı istasyonuna gerek bırakmaz.",
    benefit: "Hat içi tartım, hatalı parçanın anında ayrılması ve daha kısa çevrim süresi.",
    steps: ["Robot parçayı kavrar.", "Tutucu sensörü parçayı tartar.", "Yazılım parçayı kabul eder ya da ayırır."],
    location: null,
    countries: ["Türkiye"],
    technology: "Robotik, Sensör",
    type: "Endüstriyel Ar-Ge",
  },
];

/** Yayın kararına kadar hepsi görünür; gizlenecekse burada filtrelenir */
export const visibleProjects = catalogProjects;

export const catalogProjectBySlug = (slug: string) => visibleProjects.find((p) => p.slug === slug);

/** Katalogdaki rakamlar */
export const catalogStats = [
  { value: "16", label: "ülkede proje referansı" },
  { value: "4", label: "kıta: Avrupa, Asya, Afrika ve Amerika" },
  { value: "50+", label: "kurum ve iş ortağı" },
  { value: "30", label: "Ar-Ge ve ürün geliştirme projesi" },
];

/** Katalogdaki tanıtım: üç yetkinlik */
export const catalogIntro = {
  title: "Sahadaki sensörden kontrol odasındaki yazılıma: uçtan uca mühendislik.",
  pillars: [
    { name: "Sistem entegrasyonu", text: "SCADA ve RTU, DCS, veri merkezi yönetimi ve kentsel IoT altyapısı." },
    {
      name: "Ürün ve elektronik tasarım",
      text: "PCB'ler, güç yönetimi kartları, sensörler, analizörler ve haberleşme cihazları.",
    },
    { name: "Ar-Ge ve inovasyon", text: "Yapay zekâ, terahertz ve radar, robotik ölçüm ve yeni nesil enerji depolama." },
  ],
};

/**
 * Katalogdaki "Kurumlar ve projeler" listeleri (her sektörün açılış sayfası).
 * `country`: haritadaki ülke (yer belirtilmemişse yok).
 */
export type CatalogWork = { org: string; work: string; place?: string; country?: string; sensitive?: boolean };

export const catalogWorks: Record<string, CatalogWork[]> = {
  "su-ve-altyapi": [
    { org: "ASKİ", work: "Su Dağıtım SCADA ve RTU", place: "Ankara", country: "Türkiye" },
    { org: "KASKİ", work: "Su Dağıtım SCADA ve RTU", place: "Kayseri", country: "Türkiye" },
    { org: "Atatürk Barajı", work: "Su Dağıtım SCADA ve RTU", country: "Türkiye" },
    { org: "Umurbey Barajı", work: "Su Dağıtım Sistemi", place: "Çanakkale", country: "Türkiye" },
    { org: "Çanakkale Belediyesi", work: "Atık Su Arıtma Tesisi", country: "Türkiye" },
    { org: "BOTAŞ", work: "Ülke Çapında Doğal Gaz Dağıtımı", country: "Türkiye" },
    { org: "Kamu su idaresi", work: "Şehir Ölçeğinde Su SCADA ve RTU", place: "Ürdün", country: "Ürdün" },
    { org: "EPC yüklenicisi", work: "Yapay Nehir SCADA ve RTU", place: "Libya", country: "Libya" },
    { org: "Kamu su idaresi", work: "Tuzdan Arındırma SCADA ve RTU", place: "Umman", country: "Umman" },
    { org: "Infrastructure Solutions", work: "Su Arıtma Tesisi", place: "Umman", country: "Umman" },
    { org: "Power Water", work: "EC Atık Su Sistemi", place: "Birleşik Krallık", country: "Birleşik Krallık" },
  ],
  enerji: [
    { org: "BP", work: "Açık Deniz Gaz Enjeksiyonu SCADA", place: "Abu Dabi", country: "BAE" },
    { org: "BP", work: "CSP Projesi Açık Deniz SCADA", place: "Abu Dabi", country: "BAE" },
    { org: "ABB", work: "DCS Kabin Optimizasyonu", place: "Paris, Abu Dabi", country: "Fransa" },
    { org: "Baker CAC", work: "RTU ve SCADA Entegrasyonu", place: "Teksas", country: "ABD" },
    { org: "KALYON", work: "Güneş Enerjisi Santrali Altyapısı", country: "Türkiye" },
    { org: "SCANDİ Technology", work: "Biyokütle Santrali Otomasyonu" },
    { org: "KOSGEB", work: "Yoğunlaştırılmış Güneş Paneli", place: "Van", country: "Türkiye" },
    { org: "EPDK", work: "Bor Yalıtımlı Süperkapasitör" },
    { org: "EPDK", work: "Lityum Batarya Geri Dönüşümü" },
    { org: "Abu Dabi", work: "Türbin Yenileme SCADA ve RTU", place: "Abu Dabi", country: "BAE" },
  ],
  "akilli-sehir-ve-guvenlik": [
    { org: "KoçSistem", work: "Akıllı Şehir Çözümleri", place: "Türkiye", country: "Türkiye" },
    { org: "KoçSistem", work: "Akıllı Şehir 1. ve 2. Faz", place: "Kerkük", country: "Irak" },
    { org: "Adalet Bakanlığı", work: "Akıllı Çit Sistemi", place: "Samsun, Manavgat", country: "Türkiye", sensitive: true },
    { org: "BOTAŞ", work: "Personel Devam Takip Sistemi", country: "Türkiye" },
    { org: "UNDP", work: "Yeşil ve Akıllı Bina (Cezeri)" },
    { org: "IraqCell", work: "Baz İstasyonu Uzaktan İzleme", place: "Bağdat", country: "Irak" },
    { org: "Vodafone", work: "Baz İstasyonu Kilit Sistemi", place: "Yunanistan", country: "Yunanistan" },
    { org: "DHL · Vodafone", work: "Özel Tasarım Elektronik Kilit" },
  ],
  "savunma-ve-havacilik": [
    { org: "HAVELSAN", work: "Terahertz İleri Dijital Dönüşüm", place: "Ankara", country: "Türkiye", sensitive: true },
    { org: "HAVELSAN", work: "T-ray Terahertz Sistemi", place: "Ankara", country: "Türkiye", sensitive: true },
    { org: "TAI", work: "Güç Yönetim Kartları", place: "Ankara", country: "Türkiye", sensitive: true },
    { org: "AKYA · EUROSTARS", work: "Hava Hedefi Tespit ve Güvenlik Radarı", sensitive: true },
    { org: "TEKNOKALE", work: "Milimetre Dalga Aktif Dizi Görüntüleme", sensitive: true },
    { org: "Duygu Savunma", work: "Gübre Takip Sistemi", sensitive: true },
  ],
  "endustri-ve-dijital-donusum": [
    { org: "Faurecia", work: "Otomotiv Üretim Çözümleri", place: "8 ülke" },
    { org: "Ford", work: "VERİNAS Otomotiv Veri Projesi" },
    { org: "GENTAŞ", work: "Endüstri 4.0 Dijital Dönüşüm", country: "Türkiye" },
    { org: "CANOVATE", work: "Veri Merkezi Altyapısı" },
    { org: "MEPSİSTEM · Ericsson", work: "ERP, MRP ve CBS Altyapısı" },
    { org: "UNDP", work: "Model Fabrika", place: "Ankara, Mersin, Antep", country: "Türkiye" },
    { org: "Türk Telekom", work: "Veri Merkezi Yönetim Sistemi", country: "Türkiye" },
    { org: "SUMITOMO", work: "Robotik Boru Hattı Muayenesi", place: "Suudi Arabistan", country: "Suudi Arabistan" },
    { org: "Aras Kargo", work: "Lojistik Dolap Otomasyonu", country: "Türkiye" },
    { org: "Yayla Gıda", work: "Otomat Sistemleri", country: "Türkiye" },
    { org: "AKYA", work: "MES Yazılımı, KOBİ Ar-Ge", country: "Türkiye" },
  ],
  "elektronik-ve-cihaz-tasarimi": [
    { org: "Elimko", work: "PT100 kart, RTC okuyucu, 16 kanallı analizör", country: "Türkiye" },
    { org: "Koç Sistem", work: "IoT Kart Tasarımı" },
    { org: "TAI", work: "Güç Yönetim Kartları", sensitive: true },
    { org: "Ford Trucks", work: "Güç Yönetim Kartları", place: "Ankara", country: "Türkiye" },
    { org: "Kuzu Grup", work: "Akıllı Ev Dokunmatik Paneli" },
    { org: "Nurus", work: "Mobilya Dokunmatik Sensörü" },
    { org: "Nurus", work: "Bluetooth Kapı Kilidi" },
    { org: "Lojistik sektörü", work: "GSM / GPS Takip Cihazı" },
    { org: "Genel ürün", work: "Çok Protokollü Haberleşme Cihazı" },
  ],
  "saglik-tarim-ve-cevre": [
    { org: "Novartis", work: "Mobil Steril Ameliyat Kabini", country: "Türkiye" },
    { org: "Novartis", work: "Göz Enjeksiyonu Operasyon Kabini" },
    { org: "Sağlık Bakanlığı", work: "Mobil Steril Ameliyat Kabini", country: "Türkiye" },
    { org: "TMO", work: "Süne Tespit Sistemi", country: "Türkiye" },
    { org: "Ziraat Bankası", work: "Çevrimiçi Karbon Hesaplama", country: "Türkiye" },
  ],
};

/** Ar-Ge portföyü (katalog 32–33. sayfalar): grup → başlık → kurum ve proje */
export const rndPortfolio: { title: string; groups: { name: string; items: { org: string; name: string }[] }[] }[] = [
  {
    title: "Ölçüm, analiz ve yapay zekâ",
    groups: [
      {
        name: "Yapay zekâ ve görüntüleme",
        items: [
          { org: "AKYA", name: "Termal görüntü işlemeyle kalite kontrol" },
          { org: "ANKASERA", name: "Yapay zekâ destekli hasat robotu" },
          { org: "ARGEME", name: "Yapay zekâyla süperkapasitör modelleme" },
        ],
      },
      {
        name: "Analiz cihazları",
        items: [
          { org: "BOZOK", name: "Optik atık su TSS ve KOİ analizörü" },
          { org: "BOZOK", name: "N-P-K, FTIR ve taşınabilir toprak analizörü" },
          { org: "HEKİMHAN", name: "Pestisit kalıntısı analiz cihazı" },
          { org: "TEKNOKALE", name: "Baca gazı analiz cihazı" },
        ],
      },
      {
        name: "Gıda ve tarım",
        items: [
          { org: "A-TEK · ANKASERA", name: "Fındık randıman analiz cihazları" },
          { org: "BOZOK", name: "Yerli tohum protein analiz cihazı" },
          { org: "KARATAY", name: "Bulut tabanlı meteorolojik toprak analizörü" },
          { org: "ANKASERA", name: "Su verimliliği için plazma arıtma" },
        ],
      },
    ],
  },
  {
    title: "Robotik, yazılım ve endüstriyel IoT",
    groups: [
      {
        name: "Robotik ve sensörler",
        items: [
          { org: "AKYA", name: "Robot tutucu ağırlık sensörü" },
          { org: "ANKASERA", name: "Robot kolları için ağırlık ölçüm cihazı" },
          { org: "AKYA", name: "Akıllı sensör ve kontrol ünitesi" },
          { org: "BOZOK", name: "Biyokömür piroliz fırını" },
        ],
      },
      {
        name: "Endüstriyel IoT ve SCADA",
        items: [
          { org: "GAZİ DİJİTAL", name: "Bulut tabanlı makine takip SCADA'sı" },
          { org: "MEYDAN DİJİTAL", name: "Makine takibi için akıllı sensör" },
          { org: "TEKNOKALE", name: "Fabrika makineleri için IoT kartı" },
          { org: "ARGEME", name: "SCADA yazılımı geliştirme" },
        ],
      },
      {
        name: "Yazılım, AR/VR ve güç",
        items: [
          { org: "HEKİMHAN", name: "Artırılmış gerçeklik tabanlı depo yönetim sistemi" },
          { org: "KARATAY", name: "ERP entegre sanal gerçeklik eğitimi" },
          { org: "AKYA", name: "Veri merkezi izleme yazılımı" },
          { org: "ARGEME", name: "1–60 W SMPS AC/DC modül seti" },
        ],
      },
    ],
  },
];

/** Ar-Ge grubunun sayfadaki çapası: "Yapay zekâ ve görüntüleme" → "yapay-zeka-ve-goruntuleme" */
export const rndGroupId = (name: string) =>
  name
    .toLocaleLowerCase("tr")
    .replace(/[çğıöşüâ]/g, (c) => ({ ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", â: "a" })[c]!)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Ar-Ge'deki kurum adı → sitedeki marka sayfası (grup markaları) */
export const rndBrandLink: Record<string, string> = {
  ANKASERA: "/markalar/ankasera",
  BOZOK: "/markalar/bozok-dijital",
  HEKİMHAN: "/markalar/hekimhan-dijital",
};

/** Yetkinlik haritası (katalog 6. sayfa): 7 teknoloji × 7 sektör, dolu = o sektörde kullanılıyor */
export const capabilitySectors = [
  "Su ve altyapı",
  "Enerji",
  "Şehir ve güvenlik",
  "Savunma",
  "Endüstri",
  "Elektronik",
  "Sağlık, tarım, çevre",
];
export const capabilityMap: { tech: string; on: boolean[]; projects: string[] }[] = [
  {
    tech: "SCADA ve RTU",
    on: [true, true, false, false, true, false, false],
    projects: ["libya-yapay-nehir-scada", "aski-kaski-su-scada", "umman-tuzdan-arindirma-scada", "bp-acik-deniz-scada"],
  },
  {
    tech: "IoT ve uzaktan izleme",
    on: [true, false, true, false, true, true, true],
    projects: ["kocsistem-akilli-sehir", "iraqcell-vodafone-baz-istasyonu", "faurecia-otomotiv-uretim", "toprak-analizorleri"],
  },
  {
    tech: "Gömülü elektronik ve PCB",
    on: [false, false, true, true, true, true, false],
    projects: ["elimko-olcum-cihazlari", "aras-kargo-akilli-dolap", "adalet-bakanligi-akilli-cit"],
  },
  {
    tech: "Görüntü işleme ve yapay zekâ",
    on: [false, false, false, false, true, false, true],
    projects: ["tmo-sune-tespit-sistemi", "termal-goruntuleme-kalite-kontrol"],
  },
  {
    tech: "Radar ve terahertz",
    on: [false, false, false, true, false, false, true],
    projects: ["havelsan-terahertz", "eurostars-hava-tespit-radari"],
  },
  {
    tech: "Robotik",
    on: [false, false, false, false, true, false, true],
    projects: ["sumitomo-robotik-boru-muayenesi", "robot-tutucu-agirlik-sensoru"],
  },
  {
    tech: "Enerji depolama ve güç",
    on: [false, true, false, true, false, true, false],
    projects: ["kalyon-kosgeb-gunes-enerjisi"],
  },
];

/** Referanslar (katalog 37–38. sayfalar) */
export const catalogReferences = {
  international: [
    "Faurecia",
    "Ford",
    "BP",
    "ABB",
    "SUMITOMO",
    "Ericsson",
    "Vodafone",
    "DHL",
    "Novartis",
    "HAVELSAN",
    "TAI",
    "KoçSistem",
    "Türk Telekom",
    "BOTAŞ",
    "KALYON",
    "Baker CAC",
    "UNDP",
    "IraqCell",
  ],
  domestic: [
    "Adalet Bakanlığı",
    "Sağlık Bakanlığı",
    "Ziraat Bankası",
    "EPDK",
    "KOSGEB",
    "TMO",
    "ASKİ",
    "KASKİ",
    "Aras Kargo",
    "Yayla Gıda",
    "Nurus",
    "Elimko",
    "GENTAŞ",
    "CANOVATE",
    "Duygu Savunma",
    "Kuzu Grup",
    "Power Water",
    "MEPSİSTEM",
  ],
};

/** Küresel ayak izi (katalog 5. sayfa): bölgeler ve ülkeler; `iso`: harita kodu */
export const footprint: { region: string; countries: { name: string; iso: string; cities?: string[] }[] }[] = [
  {
    region: "Türkiye",
    countries: [
      {
        name: "Türkiye",
        iso: "TUR",
        cities: ["Ankara", "Kayseri", "Çanakkale", "Samsun", "Antalya", "Van", "Mersin", "Gaziantep"],
      },
    ],
  },
  {
    region: "Avrupa",
    countries: [
      { name: "İtalya", iso: "ITA" },
      { name: "Fransa", iso: "FRA" },
      { name: "İspanya", iso: "ESP" },
      { name: "Polonya", iso: "POL" },
      { name: "Çekya", iso: "CZE" },
      { name: "Yunanistan", iso: "GRC" },
      { name: "Birleşik Krallık", iso: "GBR" },
    ],
  },
  {
    region: "Orta Doğu ve Afrika",
    countries: [
      { name: "BAE", iso: "ARE" },
      { name: "Umman", iso: "OMN" },
      { name: "Ürdün", iso: "JOR" },
      { name: "Irak", iso: "IRQ" },
      { name: "Suudi Arabistan", iso: "SAU" },
      { name: "Libya", iso: "LBY" },
    ],
  },
  {
    region: "Amerika",
    countries: [
      { name: "ABD", iso: "USA" },
      { name: "Meksika", iso: "MEX" },
    ],
  },
];
