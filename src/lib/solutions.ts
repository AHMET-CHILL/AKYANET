/**
 * Çözüm aileleri ve alt çözümleri. Adlar, gruplar, tanımlar ve alt başlıklar
 * yayındaki www.akya.net/cozumler ile birebir aynıdır (2026-11-24 taraması;
 * alt başlıkların yazımı eski akyanet/lib/sub-solutions.ts'ten). URL'ler de aynı.
 * heroTitle/heroLead/intro/scope/process/closing ve alt çözüm açıklamaları: aile sayfalarından (2026-11-23, canlı site;
 * başlıklar canlıda büyük harfle, burada cümle düzeninde).
 */

export type SolutionGroup = "Dijital altyapılar" | "Kritik tesis mühendisliği" | "Sürdürülebilirlik ve analiz";

export type SolutionFamily = {
  slug: string;
  name: string;
  group: SolutionGroup;
  summary: string;
  /** Aile sayfasının başlığı ve giriş cümlesi (canlı sitedeki sayfa üstü) */
  heroTitle: string;
  heroLead: string;
  /** Aile sayfasının giriş bölümü (canlı sitedeki ilk bölüm) */
  intro: { label: string; title: string; paragraphs: string[] };
  /** Hizmet kapsamı (DCIM'de "Temel yetenekler"; maddesiz) */
  scope: { label: string; title: string; items: { title: string; text: string; points: string[] }[] };
  image: string;
  subs: { slug: string; title: string; text?: string }[];
  /** Ailenin kendi 5 adımlı süreci */
  process: { title: string; steps: { name: string; text: string }[] };
  /** Sayfanın kapanış çağrısı */
  closing: { title: string; text: string };
};

export const solutionGroups: SolutionGroup[] = ["Dijital altyapılar", "Kritik tesis mühendisliği", "Sürdürülebilirlik ve analiz"];

export const solutionFamilies: SolutionFamily[] = [
  {
    slug: "veri-merkezi",
    name: "Veri Merkezi",
    group: "Dijital altyapılar",
    summary: "Kritik iş yükleri için ölçeklenebilir, güvenli ve izlenebilir veri merkezi altyapıları tasarlarız.",
    heroTitle: "Veri Merkezi Çözümleri",
    heroLead: "Kritik dijital altyapılar için tasarım, analiz, test ve yönetim hizmetleri.",
    intro: {
      label: "Veri merkezi mühendisliği",
      title: "Kesintisiz çalışan veri merkezleri tasarlıyoruz",
      paragraphs: [
        "Veri merkezleri yalnızca sunucuların bulunduğu alanlar değil; enerji, soğutma, haberleşme, güvenlik ve operasyon süreçlerinin bir bütün olarak yönetildiği kritik tesislerdir.",
        "AKYA Group, veri merkezi yaşam döngüsünün her aşamasında mühendislik, analiz, test ve dijital yönetim çözümleri sunar. Amacımız güvenilir, ölçeklenebilir, izlenebilir ve sürdürülebilir dijital altyapılar oluşturmaktır.",
      ],
    },
    scope: {
      label: "Hizmet kapsamı",
      title: "Yaşam döngüsünün her aşamasında teknik destek",
      items: [
        {
          title: "Tasarım",
          text: "İşletme ihtiyaçlarına uygun veri merkezi mimarisini ve teknik altyapı kararlarını bütüncül biçimde oluştururuz.",
          points: [
            "Veri salonu ve rack yerleşimleri",
            "Güç dağıtım mimarisi",
            "Soğutma altyapısı",
            "Fiber ve bakır altyapı",
            "Yedeklilik senaryoları",
          ],
        },
        {
          title: "Test ve doğrulama",
          text: "Veri merkezi performansını ölçüm, test ve saha analizleriyle doğrular; riskleri operasyonu etkilemeden görünür kılarız.",
          points: [
            "Termal ve basınç testleri",
            "Hava akışı analizleri",
            "Sıcak nokta tespiti",
            "Containment performansı",
            "Operasyonel ölçümler",
          ],
        },
        {
          title: "İzleme ve yönetim",
          text: "DCIM ve izleme sistemleriyle enerji, çevresel koşullar, kapasite ve alarm süreçlerini tek yönetim katmanında toplarız.",
          points: ["DCIM sistemleri", "Enerji ve çevresel izleme", "Alarm yönetimi", "Varlık yönetimi", "Kapasite raporlaması"],
        },
        {
          title: "Optimizasyon",
          text: "Enerji verimliliğini, soğutma performansını ve kapasite kullanımını ölçülebilir iyileştirme planlarına dönüştürürüz.",
          points: ["Enerji verimliliği", "Soğutma optimizasyonu", "Kapasite planlama", "Risk azaltımı", "Süreklilik analizi"],
        },
      ],
    },
    process: {
      title: "Analizden sürekli optimizasyona kontrollü ilerleme",
      steps: [
        { name: "Analiz", text: "Mevcut altyapı, kapasite, riskler ve gelecek ihtiyaçları değerlendirilir." },
        { name: "Tasarım", text: "Enerji, soğutma, network, zayıf akım ve yönetim sistemleri birlikte kurgulanır." },
        { name: "Test", text: "Termal, basınç, çevresel ve operasyonel testlerle sistem performansı doğrulanır." },
        { name: "Devreye alma", text: "Sistemler kontrollü biçimde devreye alınır ve işletmeye geçiş desteklenir." },
        { name: "İzleme ve optimizasyon", text: "DCIM, raporlama ve analizlerle sürekli performans takibi sağlanır." },
      ],
    },
    closing: {
      title: "Veri merkezinizin performansını bir üst seviyeye taşıyın",
      text: "Kritik dijital altyapılarınız için tasarım, test, analiz ve yönetim süreçlerinde AKYA Group ile çalışın.",
    },
    image: "/cozumler/veri-merkezi-3b.jpg",
    subs: [
      {
        slug: "veri-merkezi-insaasi",
        title: "Veri Merkezi İnşası",
        text: "Veri salonu, teknik hacimler, enerji odaları, rack alanları ve büyüme hedeflerine uygun uçtan uca veri merkezi kurulum süreci.",
      },
      {
        slug: "veri-merkezi-kapasite-artirimi-modernizasyon",
        title: "Veri Merkezi Kapasite Artırımı ve Modernizasyon",
        text: "Mevcut veri merkezlerinde yeni rack, sunucu, enerji, soğutma ve kablolama ihtiyaçlarının mevcut yapıya entegre edilmesi.",
      },
      {
        slug: "enerji-altyapisi",
        title: "Enerji Altyapısı",
        text: "Trafo, ana dağıtım, tali panolar, UPS beslemeleri, PDU hatları ve kritik yükler için enerji dağıtım mimarisi.",
      },
      {
        slug: "ups-ve-kesintisiz-guc-sistemleri",
        title: "UPS ve Kesintisiz Güç Sistemleri",
        text: "Kritik yüklerin sürekliliği için UPS mimarisi, bypass senaryoları, yedeklilik ve enerji sürekliliği yaklaşımı.",
      },
      {
        slug: "jenerator-yedek-guc-altyapisi",
        title: "Jeneratör ve Yedek Güç Altyapısı",
        text: "Şebeke kesintilerine karşı jeneratör, transfer panosu, yakıt sistemi ve yedek güç senaryolarının planlanması.",
      },
      {
        slug: "rack-kabinet-pdu-altyapisi",
        title: "Rack, Kabinet ve PDU Altyapısı",
        text: "Rack yerleşimi, kabinet güç dağıtımı, A/B besleme mimarisi, akıllı PDU ve yük dengeleme çözümleri.",
      },
      {
        slug: "veri-merkezi-sogutma-sistemleri",
        title: "Veri Merkezi Soğutma Sistemleri",
        text: "Chiller, CRAC/CRAH, in-row cooling, fan-coil, hassas klima ve soğutma kapasitesi planlaması.",
      },
      {
        slug: "hava-akisi-containment-cozumleri",
        title: "Hava Akışı ve Containment Çözümleri",
        text: "Sıcak/soğuk koridor, containment, hava kaçakları, basınç farkları ve sıcak nokta risklerinin yönetimi.",
      },
      {
        slug: "fiber-cat6-kablolama-altyapisi",
        title: "Fiber ve Cat6 Kablolama Altyapısı",
        text: "Server, switch, patch panel, core switch, network omurgası, fiber optik ve bakır kablolama topolojisi.",
      },
      {
        slug: "network-sistem-odasi-altyapisi",
        title: "Network ve Sistem Odası Altyapısı",
        text: "Switch, router, firewall, kabin içi bağlantılar, ağ omurgası ve sistem odası düzeninin planlanması.",
      },
      {
        slug: "veri-merkezi-izleme-alarm-yonetimi",
        title: "Veri Merkezi İzleme ve Alarm Yönetimi",
        text: "Sıcaklık, nem, kaçak, kapı, enerji, UPS, PDU ve klima verilerinin merkezi olarak izlenmesi.",
      },
      {
        slug: "veri-merkezi-otomasyon-cozumleri",
        title: "Veri Merkezi Otomasyon Çözümleri",
        text: "BMS, SCADA, sensör verileri, alarm senaryoları ve teknik sistemlerin merkezi kontrol altyapısı.",
      },
      {
        slug: "fiziksel-guvenlik-erisim-kontrolu",
        title: "Fiziksel Güvenlik ve Erişim Kontrolü",
        text: "Kartlı geçiş, biyometrik erişim, CCTV, kapı sensörleri, yetkilendirme ve kayıt altına alma sistemleri.",
      },
      {
        slug: "yangin-algilama-sondurme-sistemleri",
        title: "Yangın Algılama ve Söndürme Sistemleri",
        text: "Yangın algılama, gazlı söndürme, erken duman algılama, alarm entegrasyonu ve acil durum senaryoları.",
      },
      {
        slug: "topraklama-parafudr-sistemleri",
        title: "Topraklama ve Parafudr Sistemleri",
        text: "Ekipman güvenliği için topraklama, eşpotansiyel bağlantı, SPD/parafudr ve kaçak akım koruma altyapısı.",
      },
      {
        slug: "test-devreye-alma-commissioning",
        title: "Test, Devreye Alma ve Commissioning",
        text: "Enerji, soğutma, kablolama, izleme, alarm ve operasyon senaryolarının sahada test edilmesi.",
      },
      {
        slug: "enerji-verimliligi-pue-optimizasyonu",
        title: "Enerji Verimliliği ve PUE Optimizasyonu",
        text: "Enerji tüketimi, soğutma verimliliği, kapasite kullanımı ve operasyonel maliyetlerin optimize edilmesi.",
      },
      {
        slug: "bakim-operasyon-periyodik-kontrol",
        title: "Bakım, Operasyon ve Periyodik Kontrol",
        text: "Veri merkezi altyapısının düzenli kontrolü, arıza müdahalesi, bakım planları ve operasyon sürekliliği.",
      },
      {
        slug: "verimet",
        title: "Verimet Akıllı PDU Çözümleri",
        text: "Verimet markalı PDU çözümlerimiz; veri merkezlerinde kabinet bazlı enerji dağıtımı, yük takibi, izleme ve operasyonel güvenilirlik ihtiyaçları için geliştirilen ürün ailesidir.",
      },
    ],
  },
  {
    slug: "dcim-yazilimlari",
    name: "DCIM Yazılımları",
    group: "Dijital altyapılar",
    summary: "Veri merkezi varlıklarını, enerji tüketimini ve kapasite kullanımını tek ekrandan yönetilebilir hale getiririz.",
    heroTitle: "DCIM Yazılımı",
    heroLead: "Veri merkezlerinizi, teknik odalarınızı ve kritik altyapılarınızı tek merkezden izleyin, yönetin ve optimize edin.",
    intro: {
      label: "Dijital yönetim",
      title: "Kritik altyapılar için dijital görünürlük ve kontrol",
      paragraphs: [
        "Veri merkezlerinde operasyonel süreklilik yalnızca güçlü enerji ve soğutma altyapısı ile sağlanmaz. Bu altyapıların anlık olarak izlenmesi, ölçülmesi, raporlanması ve yönetilmesi gerekir.",
        "DCIM yazılımları; enerji, çevresel koşullar, varlıklar, alarmlar ve kapasite bilgilerini tek dijital platformda bir araya getirir. AKYA Group, sahadaki verinin daha hızlı anlaşılması, risklerin erken fark edilmesi ve tesis performansının sürdürülebilir biçimde iyileştirilmesi için DCIM, entegrasyon ve raporlama çözümleri sunar.",
      ],
    },
    scope: {
      label: "Temel yetenekler",
      title: "Tesis verisini yönetilebilir bilgiye dönüştürün",
      items: [
        {
          title: "Varlık yönetimi",
          text: "Rack, cihaz, PDU, UPS, klima, sensör ve network ekipmanlarını merkezi bir dijital envanter üzerinden takip edin.",
          points: [],
        },
        {
          title: "Enerji izleme",
          text: "PDU, enerji analizörü, UPS ve pano verilerini izleyerek tüketim, yüklenme ve kullanılabilir kapasiteyi raporlayın.",
          points: [],
        },
        {
          title: "Çevresel izleme",
          text: "Sıcaklık, nem, basınç farkı, su kaçağı, kapı durumu ve ortam sensörlerini tek ekranda izleyin.",
          points: [],
        },
        {
          title: "Alarm yönetimi",
          text: "Kritik eşikleri tanımlayın, olayları seviyelerine göre sınıflandırın ve teknik ekiplere hızlı bildirim sağlayın.",
          points: [],
        },
        {
          title: "Kapasite planlama",
          text: "Rack doluluğu, enerji ve soğutma kapasitesi ile gelecek büyüme senaryolarını veriye dayalı olarak yönetin.",
          points: [],
        },
        {
          title: "Raporlama ve analitik",
          text: "Enerji tüketimi, alarm geçmişi, çevresel performans ve kapasite kullanımına ilişkin yönetilebilir raporlar oluşturun.",
          points: [],
        },
      ],
    },
    process: {
      title: "Keşiften optimizasyona kontrollü entegrasyon",
      steps: [
        { name: "Keşif", text: "Mevcut altyapı, cihazlar, haberleşme protokolleri ve izleme ihtiyaçları belirlenir." },
        { name: "Veri toplama", text: "PDU, UPS, enerji analizörü, klima, sensör ve diğer sistemlerden alınacak veriler tanımlanır." },
        { name: "Entegrasyon", text: "Modbus TCP/IP, SNMP, BACnet, API veya uygun protokollerle sistemler platforma bağlanır." },
        {
          name: "Dashboard tasarımı",
          text: "Operasyon ekipleri için anlaşılır ekranlar, özet paneller ve izleme görünümleri oluşturulur.",
        },
        { name: "Alarm ve raporlama", text: "Kritik eşikler, olay seviyeleri, bildirim akışları ve periyodik raporlar yapılandırılır." },
      ],
    },
    closing: {
      title: "Kritik altyapınızı tek merkezden yönetin",
      text: "Veri merkeziniz, teknik odanız veya kritik tesisiniz için DCIM yazılımı ve izleme altyapısı kurgulamak üzere AKYA Group ile iletişime geçin.",
    },
    image: "/cozumler/dcim-yazilimlari-3b.jpg",
    subs: [
      {
        slug: "scada-entegrasyonu",
        title: "SCADA Entegrasyonu",
        text: "Enerji, sıcaklık, nem, basınç ve ekipman durum verilerinin merkezi izlenmesi. Modbus TCP/IP, Modbus RTU, MQTT ve SNMP haberleşme kurgularının desteklenmesi.",
      },
      {
        slug: "hmi-arayuzleri",
        title: "HMI Arayüzleri",
        text: "Makine, pano, veri merkezi ve tesis sistemleri için sade kontrol ekranlarının tasarlanması. Yetkili kullanıcı girişi, RFID, kartlı erişim ve şifreli kullanım senaryoları.",
      },
      {
        slug: "raporlama-yazilimi",
        title: "Raporlama Yazılımı",
        text: "Enerji tüketimi, alarm geçmişi, çevresel koşullar ve ekipman performansı raporları. Günlük, haftalık, aylık ve proje bazlı çıktı üretimi.",
      },
      {
        slug: "bulut-tabanli-izleme",
        title: "Bulut Tabanlı İzleme",
        text: "Farklı tesislerden gelen operasyon verilerinin tek merkezde toplanması. Yetkili kullanıcılar için güvenli web tabanlı izleme ekranları.",
      },
      {
        slug: "buyuk-veri-analizi",
        title: "Büyük Veri Analizi",
        text: "Enerji, çevre, erişim, üretim ve operasyon verilerinin ortak modelde birleştirilmesi. Kapasite, verimlilik ve sürdürülebilirlik trendlerinin izlenmesi.",
      },
      {
        slug: "sap-erp-entegrasyonu",
        title: "SAP / ERP Entegrasyonu",
        text: "DCIM, stok, bakım ve üretim verilerinin ERP sistemleriyle ilişkilendirilmesi. Malzeme, ekipman, varlık ve iş emri verilerinin eşleştirilmesi.",
      },
      {
        slug: "mrp-malzeme-ihtiyac-planlama",
        title: "MRP - Malzeme İhtiyaç Planlama",
        text: "Bakım ve işletme süreçleri için kritik malzemelerin ihtiyaca göre planlanması. Minimum stok, kritik stok, talep ve sipariş akışlarının izlenmesi.",
      },
      {
        slug: "mom-uretim-operasyon-yonetimi",
        title: "MOM - Üretim Operasyon Yönetimi",
        text: "Endüstriyel tesis operasyonlarının merkezi ve gerçek zamanlı izlenmesi. Makine, personel, üretim ve kalite verilerinin ilişkilendirilmesi.",
      },
      {
        slug: "stok-takip-yazilimi",
        title: "Stok Takip Yazılımı",
        text: "Veri merkezi, zayıf akım ve saha ekipmanlarının dijital envanterle izlenmesi. Barkod ve RFID teknolojileriyle hızlı kayıt ve doğrulama.",
      },
      {
        slug: "andon-ekran-yonetim-sistemi",
        title: "Andon Ekran Yönetim Sistemi",
        text: "Üretim, tesis ve teknik operasyon alanlarında anlık durum ekranları. Alarm, uyarı, arıza ve performans bilgilerinin merkezi yayınlanması.",
      },
    ],
  },
  {
    slug: "zayif-akim-sistemleri",
    name: "Zayıf Akım Sistemleri",
    group: "Dijital altyapılar",
    summary: "Güvenlik, haberleşme ve izleme sistemlerini yapı operasyonlarıyla uyumlu şekilde projelendiririz.",
    heroTitle: "Zayıf Akım Sistemleri",
    heroLead: "Veri, güvenlik, haberleşme ve bina teknolojileri için bütünleşik dijital altyapı çözümleri.",
    intro: {
      label: "Zayıf akım mühendisliği",
      title: "Binaların ve kritik tesislerin dijital omurgasını tasarlıyoruz",
      paragraphs: [
        "Zayıf akım sistemleri; veri iletişimi, güvenlik, izleme, erişim kontrolü ve bina teknolojilerinin kesintisiz çalışmasını sağlayan temel altyapıdır. Doğru tasarlanmayan altyapılar işletme sürecinde kapasite, güvenlik, izlenebilirlik ve bakım problemlerine yol açabilir.",
        "AKYA Group, zayıf akım sistemlerini yalnızca ekipman kurulumu olarak değil; mimari, elektrik, mekanik, güvenlik ve dijital yönetim süreçleriyle birlikte ele alınması gereken bütünleşik bir mühendislik disiplini olarak değerlendirir.",
      ],
    },
    scope: {
      label: "Hizmet kapsamı",
      title: "Teknik altyapıyı bütünleşik olarak ele alıyoruz",
      items: [
        {
          title: "Yapısal kablolama",
          text: "Veri, ses, kamera, erişim kontrol ve otomasyon sistemleri için ölçeklenebilir bakır ve fiber altyapılar tasarlarız.",
          points: [
            "Cat6 / Cat6A altyapı planlaması",
            "Fiber optik omurga tasarımı",
            "Patch panel ve kabinet yerleşimi",
            "Etiketleme ve kablo güzergahı",
            "Rack içi kablo yönetimi",
            "Test ve sonlandırma dokümantasyonu",
          ],
        },
        {
          title: "Güvenlik sistemleri",
          text: "Tesis güvenliği, izlenebilirlik ve kontrollü erişim için entegre güvenlik sistemlerini planlarız.",
          points: [
            "CCTV kamera sistemleri",
            "Erişim kontrol sistemleri",
            "Turnike ve kapı geçiş altyapısı",
            "Yangın algılama entegrasyonu",
            "Alarm ve olay yönetimi",
            "Güvenlik odası altyapısı",
          ],
        },
        {
          title: "Haberleşme ve network",
          text: "Kurumsal ağ, saha cihazları ve bina teknolojileri için güvenilir haberleşme altyapıları oluştururuz.",
          points: [
            "LAN / WAN altyapısı",
            "Switch ve kabinet planlaması",
            "IP tabanlı cihaz entegrasyonu",
            "Wi-Fi altyapı planlaması",
            "VLAN ve ağ segmentasyonu",
            "Teknik oda altyapısı",
          ],
        },
        {
          title: "Entegrasyon ve izleme",
          text: "Zayıf akım sistemlerini BMS, DCIM, SCADA ve merkezi izleme yapılarıyla birlikte çalışacak şekilde kurgularız.",
          points: [
            "BMS entegrasyon altyapısı",
            "Modbus / BACnet / IP koordinasyonu",
            "Merkezi izleme noktaları",
            "Alarm ve durum sinyalleri",
            "Varlık ve port yönetimi",
            "As-built dokümantasyon",
          ],
        },
      ],
    },
    process: {
      title: "Keşiften devreye almaya kontrollü ilerleme",
      steps: [
        { name: "Keşif", text: "Mevcut altyapı, kullanıcı ihtiyaçları, cihaz noktaları, güzergahlar ve teknik hacimler değerlendirilir." },
        {
          name: "Tasarım",
          text: "Sistem mimarisi, kablo güzergahları, kabinet yerleşimleri, cihaz noktaları ve entegrasyon senaryoları hazırlanır.",
        },
        {
          name: "Uygulama koordinasyonu",
          text: "Elektrik, mekanik, mimari ve IT ekipleriyle uyumlu şekilde saha uygulama süreci yönetilir.",
        },
        { name: "Test", text: "Kablolama, bağlantı, cihaz erişimi, alarm ve haberleşme fonksiyonları kontrollü olarak test edilir." },
        { name: "Devreye alma", text: "Sistemler işletmeye alınır; etiketleme, test raporları ve as-built dokümanları teslim edilir." },
      ],
    },
    closing: {
      title: "Zayıf akım altyapınızı geleceğe hazırlayın",
      text: "Veri, güvenlik, haberleşme ve izleme sistemleriniz için ölçeklenebilir ve yönetilebilir dijital altyapılar tasarlayalım.",
    },
    image: "/cozumler/zayif-akim-sistemleri-3b.jpg",
    subs: [
      {
        slug: "pdks-personel-devam-kontrol-sistemi",
        title: "PDKS - Personel Devam Kontrol Sistemi",
        text: "Kartlı, biyometrik veya karma erişim senaryolarıyla personel hareketlerinin izlenmesi. Vardiya, zaman ve alan bazlı yetkilendirme kurallarının yönetilmesi.",
      },
      {
        slug: "kartli-gecis-sistemleri",
        title: "Kartlı Geçiş Sistemleri",
        text: "Ofis, veri merkezi, teknik oda ve kritik alanlarda yetkilendirilmiş erişim. Mifare kart, okuyucu, kontrol paneli, turnike ve kilit entegrasyonu.",
      },
      {
        slug: "biyometrik-yuz-tanima-sistemi",
        title: "Biyometrik Yüz Tanıma Sistemi",
        text: "Temassız personel doğrulama ve kritik alan erişiminin yönetilmesi. Turnike, kapı ve güvenlik yazılımı altyapılarıyla entegrasyon.",
      },
      {
        slug: "biyometrik-avuc-ici-damar-okuma",
        title: "Biyometrik Avuç İçi Damar Okuma",
        text: "Kritik oda, laboratuvar ve veri merkezi girişlerinde biyometrik doğrulama. Kart veya şifreye ek olarak çok faktörlü güvenlik kurgusu.",
      },
      {
        slug: "parmak-izi-okuma-sistemi",
        title: "Parmak İzi Okuma Sistemi",
        text: "Personel devam kontrolü ve kritik alan girişlerinde kimlik doğrulama. Kartlı sistemlere ek güvenlik katmanı oluşturulması.",
      },
      {
        slug: "personel-konum-takip-sistemi",
        title: "Personel Konum Takip Sistemi",
        text: "Kritik tesislerde personel varlığı ve konum bilgisinin izlenmesi. Acil durum, güvenli alan ve operasyonel verimlilik senaryoları.",
      },
      {
        slug: "personel-giris-takip-sistemi",
        title: "Personel Giriş Takip Sistemi",
        text: "Personel giriş çıkış logları ve alan bazlı yetkilendirme. Ziyaretçi ve taşeron süreçlerinin kayıt altına alınması.",
      },
      {
        slug: "x-ray-cihazlari",
        title: "X-Ray Cihazları",
        text: "Kamu, kritik tesis ve kurumsal girişlerde güvenlik tarama altyapısı. Giriş güvenliği ve ziyaretçi kontrol süreçleriyle bütünleşik tasarım.",
      },
      {
        slug: "elektromekanik-kilit-sistemleri",
        title: "Elektromekanik Kilit Sistemleri",
        text: "Teknik oda, veri merkezi, ofis ve kritik alan kapıları için kilit altyapısı. Kartlı geçiş, biyometrik okuyucu ve kontrol paneli entegrasyonu.",
      },
      {
        slug: "ogs-otomatik-arac-gecis-sistemleri",
        title: "OGS Otomatik Araç Geçiş Sistemleri",
        text: "Otopark, kampüs, tesis ve lojistik girişlerinde araç geçiş yönetimi. RFID, plaka tanıma veya kartlı araç geçiş senaryoları.",
      },
      {
        slug: "terahertz-sistemleri",
        title: "Terahertz Sistemleri",
        text: "Kritik tesis, özel güvenlik ve Ar-Ge senaryoları için çözüm analizi. Teknik detayların saha, risk ve proje kapsamına göre belirlenmesi.",
      },
      {
        slug: "rfid-etiket-takip-cozumleri",
        title: "RFID Etiket Takip Çözümleri",
        text: "Depo, saha, teknik oda ve üretim alanlarında varlıkların izlenmesi. Kullanım senaryosuna uygun RFID okuyucu, anten ve etiket seçimi.",
      },
    ],
  },
  {
    slug: "termal-testler",
    name: "Termal Testler",
    group: "Kritik tesis mühendisliği",
    summary: "Kritik tesislerde ısı dağılımını ölçerek riskli noktaları ve iyileştirme alanlarını görünür kılarız.",
    heroTitle: "Termal Testler",
    heroLead:
      "Veri merkezleri ve kritik tesislerde sıcaklık dağılımını, hava akışını ve soğutma performansını ölçüm odaklı mühendislik yaklaşımıyla değerlendiriyoruz.",
    intro: {
      label: "Termal performans",
      title: "Kritik tesislerin termal davranışını görünür hale getiriyoruz",
      paragraphs: [
        "Kritik tesislerde termal performans yalnızca konfor veya ekipman sıcaklığı konusu değildir; süreklilik, enerji verimliliği ve operasyonel güvenilirlik doğrudan termal davranışa bağlıdır.",
        "AKYA Group; veri merkezi, teknik oda, kontrol odası ve yüksek yoğunluklu ekipman alanlarında termal test, sıcaklık haritalama, hava akışı değerlendirmesi ve soğutma optimizasyonu hizmetleri sunar.",
      ],
    },
    scope: {
      label: "Hizmet kapsamı",
      title: "Ölçümden optimizasyona bütünleşik değerlendirme",
      items: [
        {
          title: "Sıcaklık haritalama",
          text: "Kritik alanlardaki sıcaklık dağılımını ölçerek sıcak noktaları ve zamana bağlı değişimleri görünür hale getiririz.",
          points: [
            "Rack önü ve arkası sıcaklık ölçümleri",
            "Oda içi sıcaklık dağılımı analizi",
            "Sıcak nokta tespiti",
            "Zaman bazlı sıcaklık değişimi değerlendirmesi",
          ],
        },
        {
          title: "Hava akışı değerlendirmesi",
          text: "Soğuk ve sıcak hava yollarını inceleyerek kayıpları, geri dönüşleri ve kısa devre hava akışlarını belirleriz.",
          points: [
            "Soğuk hava dağılımı kontrolü",
            "Sıcak hava geri dönüşü analizi",
            "Kısa devre hava akışı tespiti",
            "Containment verimliliği değerlendirmesi",
          ],
        },
        {
          title: "Soğutma performansı analizi",
          text: "Soğutma altyapısının mevcut yükü karşılama kabiliyetini ve enerji verimliliğini teknik verilerle değerlendiririz.",
          points: [
            "Klima kapasite yeterliliği kontrolü",
            "Rack yoğunluğuna göre değerlendirme",
            "Döşeme, kanal ve menfez etkisi analizi",
            "Enerji verimliliği iyileştirme önerileri",
          ],
        },
        {
          title: "Teknik raporlama",
          text: "Ölçüm sonuçlarını risk seviyeleri ve uygulanabilir iyileştirme adımlarıyla birlikte karar destek raporuna dönüştürürüz.",
          points: [
            "Ölçüm noktaları ve sonuç tabloları",
            "Termal risklerin sınıflandırılması",
            "İyileştirme önerileri",
            "Yönetici özeti ve teknik ekler",
          ],
        },
      ],
    },
    process: {
      title: "Sahadan toplanan veriyi uygulanabilir aksiyona dönüştürüyoruz",
      steps: [
        { name: "Saha incelemesi", text: "Mevcut alan, ekipman yerleşimi, yük yoğunluğu ve soğutma altyapısı birlikte incelenir." },
        { name: "Test planı", text: "Kritik bölgeler, ölçüm noktaları, çalışma koşulları ve uygulanacak test senaryosu belirlenir." },
        { name: "Ölçüm", text: "Sıcaklık dağılımı ve hava akışı verileri operasyon koşulları altında kontrollü şekilde toplanır." },
        {
          name: "Değerlendirme",
          text: "Bulgular analiz edilir; sıcak noktalar, hava akışı problemleri ve termal riskler sınıflandırılır.",
        },
        { name: "Aksiyon planı", text: "Optimizasyon önerileri, uygulama öncelikleri ve izlenebilir teknik sonuçlar raporlanır." },
      ],
    },
    closing: {
      title: "Kritik tesisinizin termal performansını birlikte değerlendirelim",
      text: "Sıcaklık dağılımını, hava akışını ve soğutma altyapısını ölçerek riskleri görünür, iyileştirme adımlarını uygulanabilir hale getirelim.",
    },
    image: "/cozumler/termal-testler-3b.jpg",
    subs: [
      {
        slug: "goruntu-isleme",
        title: "Görüntü İşleme",
        text: "Termal veya endüstriyel kamera görüntülerinin teknik olarak analiz edilmesi. Sıcak nokta, yüzey farkı, renk, doku ve alan değişimlerinin incelenmesi.",
      },
      {
        slug: "goruntu-kalite-kontrol",
        title: "Görüntü Kalite Kontrol",
        text: "Ürün, ekipman veya yüzeylerde görsel kalite değerlendirmesi. Termal ve optik görüntüleme senaryolarının birlikte kurgulanması.",
      },
      {
        slug: "2d-goruntu-isleme",
        title: "2D Görüntü İşleme",
        text: "Kamera görüntülerinden boyut, konum, renk ve yüzey bilgisi çıkarılması. Kalite kontrol, saha gözlemi ve teknik analiz senaryoları.",
      },
      {
        slug: "3d-goruntu-isleme",
        title: "3D Görüntü İşleme",
        text: "3D kamera veya sensör verileriyle nesne ve yüzey analizi. Boyutsal kontrol, hacim ölçümü ve konum doğrulama.",
      },
      {
        slug: "boyut-renk-ve-doku-analizi",
        title: "Boyut, Renk ve Doku Analizi",
        text: "Ürün veya ekipman yüzeyinde renk ve doku değişimlerinin tespiti. Boyut ve geometri kontrol süreçlerinin kamera verisiyle desteklenmesi.",
      },
      {
        slug: "endustriyel-goruntu-isleme-cozumleri",
        title: "Endüstriyel Görüntü İşleme Çözümleri",
        text: "Makine, üretim hattı ve tesis ekipmanlarının görsel analizi. Kalite, güvenlik ve bakım süreçleri için kamera verisinin kullanılması.",
      },
      {
        slug: "goruntu-isleme-kameralari",
        title: "Görüntü İşleme Kameraları",
        text: "Termal, optik veya endüstriyel kameraların kullanım amacına göre seçilmesi. Aydınlatma, açı, mesafe ve çözünürlük parametrelerinin değerlendirilmesi.",
      },
      {
        slug: "uyarlanabilir-goruntu-isleme-cozumleri",
        title: "Uyarlanabilir Görüntü İşleme Çözümleri",
        text: "Farklı üretim, tesis ve analiz ihtiyaçlarına göre özel çözüm geliştirme. Kamera, sensör, yazılım ve raporlama bileşenlerinin birlikte tasarlanması.",
      },
    ],
  },
  {
    slug: "basinc-testleri",
    name: "Basınç Testleri",
    group: "Kritik tesis mühendisliği",
    summary: "Tesis ve oda basınç koşullarını test ederek hava akışı, sızdırmazlık ve operasyon güvenliğini değerlendiririz.",
    heroTitle: "Basınç Testleri",
    heroLead:
      "Kritik tesislerde hava sızdırmazlığı, basınç dengesi ve containment performansını ölçerek operasyonel güvenilirliği artırıyoruz.",
    intro: {
      label: "Basınç performansı",
      title: "Kritik hacimlerin hava dengesini ölçüyoruz",
      paragraphs: [
        "Veri merkezleri, teknik odalar, temiz alanlar ve kritik operasyon hacimlerinde basınç dengesi; yangın söndürme performansı, hava kalitesi, soğutma verimliliği ve sistem sürekliliği açısından önemlidir.",
        "AKYA Group, tesislerin fiziksel performansını ölçmek ve iyileştirme alanlarını belirlemek amacıyla basınç testi, sızdırmazlık kontrolü, basınç farkı analizi ve containment performans değerlendirmesi hizmetleri sunar.",
      ],
    },
    scope: {
      label: "Hizmet kapsamı",
      title: "Sızdırmazlıktan containment performansına kapsamlı analiz",
      items: [
        {
          title: "Oda sızdırmazlığı",
          text: "Kritik hacimlerdeki hava kaçaklarını ve fiziksel sızdırmazlık zayıflıklarını ölçüm odaklı olarak değerlendiririz.",
          points: [
            "Kritik hacimlerde hava kaçağı kontrolü",
            "Kapı ve geçiş noktalarının incelenmesi",
            "Kablo tavası ve penetrasyon kontrolü",
            "Sızdırmazlık iyileştirme önerileri",
          ],
        },
        {
          title: "Basınç farkı analizi",
          text: "Alanlar arasındaki basınç ilişkisini ve havalandırma sistemlerinin işletme koşullarına etkisini ölçeriz.",
          points: [
            "Alanlar arası basınç farkı ölçümü",
            "Pozitif ve negatif basınç senaryoları",
            "HVAC ve havalandırma etkileri",
            "İşletme koşullarına göre risk analizi",
          ],
        },
        {
          title: "Containment performansı",
          text: "Soğuk ve sıcak koridor kapama sistemlerinin hava yönetimi ve soğutma verimliliği üzerindeki etkisini inceleriz.",
          points: ["Koridor basınç davranışı", "Hava kaçaklarının tespiti", "Panel ve kapı performansı", "Soğutma verimliliği etkisi"],
        },
        {
          title: "Teknik raporlama",
          text: "Ölçüm bulgularını risk öncelikleri ve sahada uygulanabilir iyileştirme adımlarıyla birlikte raporlarız.",
          points: ["Ölçüm metodolojisi", "Test sonuçları ve bulgular", "Risk önceliklendirmesi", "Uygulanabilir aksiyon listesi"],
        },
      ],
    },
    process: {
      title: "Ölçüm sonuçlarını uygulanabilir iyileştirmelere dönüştürüyoruz",
      steps: [
        {
          name: "Saha incelemesi",
          text: "Test edilecek hacim, fiziksel sınırlar, geçiş noktaları ve mevcut hava yönetimi altyapısı incelenir.",
        },
        {
          name: "Test senaryosu",
          text: "Basınç ölçüm noktaları, işletme koşulları ve uygulanacak pozitif veya negatif basınç senaryoları hazırlanır.",
        },
        { name: "Ölçüm", text: "Sızdırmazlık ve basınç farkı ölçümleri kontrollü koşullarda gerçekleştirilerek saha verileri kaydedilir." },
        {
          name: "Analiz",
          text: "Kaçak noktaları, basınç dengesizlikleri ve containment performans kayıpları mühendislik bakışıyla değerlendirilir.",
        },
        {
          name: "Raporlama",
          text: "Teknik bulgular, risk öncelikleri ve uygulanabilir iyileştirme önerileri anlaşılır bir aksiyon planına dönüştürülür.",
        },
      ],
    },
    closing: {
      title: "Kritik tesisinizin basınç performansını birlikte değerlendirelim",
      text: "Hava sızdırmazlığını, basınç dengesini ve containment performansını ölçerek kayıpları görünür, iyileştirme adımlarını uygulanabilir hale getirelim.",
    },
    image: "/cozumler/basinc-testleri-3b.jpg",
    subs: [
      {
        slug: "basinc-ve-hava-akisi-izleme",
        title: "Basınç ve Hava Akışı İzleme",
        text: "Soğuk ve sıcak koridorlar ile kontrollü hacimlerde basınç farkının izlenmesi. Sensör verilerinin SCADA, DCIM ve raporlama sistemlerine aktarılması.",
      },
      {
        slug: "containment-performans-raporlama",
        title: "Containment Performans Raporlama",
        text: "Containment yapısının hava yönetimi açısından değerlendirilmesi. Basınç, sıcaklık ve hava akışı ölçümlerinin birlikte yorumlanması.",
      },
    ],
  },
  {
    slug: "poe-analizleri",
    name: "POE Analizleri",
    group: "Kritik tesis mühendisliği",
    summary: "Kullanım sonrası performans analizleriyle tesislerin gerçek operasyon verimini ve kullanıcı deneyimini ölçeriz.",
    heroTitle: "POE Analizleri",
    heroLead:
      "IP kamera, erişim kontrol, kablosuz ağ ve IoT cihazları için PoE altyapılarında güç bütçesi, kapasite ve performans analizleri gerçekleştiriyoruz.",
    intro: {
      label: "Power over Ethernet",
      title: "Veri ve gücü aynı altyapıda güvenle planlıyoruz",
      paragraphs: [
        "Power over Ethernet altyapıları, modern binalarda güvenlik, haberleşme, otomasyon ve IoT sistemlerinin temel bileşenlerinden biridir. Yanlış planlanan altyapılar güç yetersizliği, port kapasite problemi, ısınma, ağ kararsızlığı ve işletme kesintilerine neden olabilir.",
        "AKYA Group, zayıf akım ve dijital altyapı projelerinde PoE güç bütçesi, switch kapasitesi, kablolama uygunluğu ve cihaz yükleri üzerinden bütünleşik mühendislik değerlendirmesi yapar.",
      ],
    },
    scope: {
      label: "Hizmet kapsamı",
      title: "Güç bütçesinden cihaz noktasına uçtan uca analiz",
      items: [
        {
          title: "PoE güç bütçesi",
          text: "Bağlı cihazların güç ihtiyacını switch kapasitesiyle karşılaştırarak güvenli çalışma ve büyüme payını belirleriz.",
          points: [
            "Cihaz bazlı güç tüketimi analizi",
            "Switch PoE bütçesi kontrolü",
            "Port başına güç sınıfı değerlendirmesi",
            "Yedeklilik ve büyüme payı analizi",
          ],
        },
        {
          title: "Ağ ve switch kapasitesi",
          text: "Port kullanımı, uplink trafiği ve ağ segmentasyonunu cihaz yoğunluğu ve kritik sistem ihtiyaçlarıyla birlikte inceleriz.",
          points: [
            "Switch port doluluk analizi",
            "Uplink kapasite değerlendirmesi",
            "VLAN ve ağ segmentasyonu ihtiyaçları",
            "Kritik cihazlar için kapasite planlama",
          ],
        },
        {
          title: "Kablolama uygunluğu",
          text: "Bakır altyapının mesafe, kategori, iletim kapasitesi ve yoğun güç aktarımındaki ısınma risklerini değerlendiririz.",
          points: [
            "Bakır kablo mesafe kontrolü",
            "Kablo kategorisi değerlendirmesi",
            "Kablo demeti ısınma riski",
            "Rack ve patch panel düzeni kontrolü",
          ],
        },
        {
          title: "Cihaz ve sistem analizi",
          text: "PoE ile beslenen güvenlik, kablosuz ağ, erişim kontrol ve IoT cihazlarını kullanım senaryolarına göre sınıflandırırız.",
          points: [
            "IP kamera sistemleri",
            "Access point ve kablosuz ağ cihazları",
            "Erişim kontrol ve kart okuyucular",
            "IoT sensörleri ve saha cihazları",
          ],
        },
      ],
    },
    process: {
      title: "Cihaz listesinden kapasite planına kontrollü ilerleme",
      steps: [
        {
          name: "Cihaz envanteri",
          text: "Mevcut veya planlanan PoE cihazları, kullanım noktaları ve port ihtiyaçları kayıt altına alınır.",
        },
        {
          name: "Yük sınıflandırması",
          text: "Cihaz güç tüketimleri, PoE sınıfları, kritik çalışma koşulları ve büyüme senaryoları belirlenir.",
        },
        { name: "Altyapı kontrolü", text: "Switch, uplink, rack, patch panel ve bakır kablolama altyapısının uygunluğu değerlendirilir." },
        { name: "Kapasite analizi", text: "Güç bütçesi, port doluluğu, uplink kapasitesi, ısınma ve süreklilik riskleri analiz edilir." },
        { name: "Raporlama", text: "Sonuçlar kapasite tabloları, risk öncelikleri ve uygulanabilir iyileştirme önerileriyle sunulur." },
      ],
    },
    closing: {
      title: "PoE kapasitenizi birlikte değerlendirelim",
      text: "Güç bütçesini, switch kapasitesini, kablolama uygunluğunu ve cihaz yüklerini analiz ederek güvenilir ve büyümeye hazır bir altyapı oluşturalım.",
    },
    image: "/cozumler/poe-analizleri-3b.jpg",
    subs: [
      {
        slug: "personel-isyeri-verimliligi-cozumleri",
        title: "Personel İşyeri Verimliliği Çözümleri",
        text: "İşyeri verimliliğinin ölçüm ve raporlama ile değerlendirilmesi. Personel, süreç, alan ve ekipman kullanım verilerinin ilişkilendirilmesi.",
      },
      {
        slug: "barkod-ve-stok-takip-cozumleri",
        title: "Barkod ve Stok Takip Çözümleri",
        text: "Malzeme, ekipman ve demirbaş hareketlerinin kayıt altına alınması. Stok takip yazılımı ve ERP sistemleriyle entegrasyon.",
      },
      {
        slug: "model-fabrika",
        title: "Model Fabrika",
        text: "Yeni teknolojilerin gerçekçi bir operasyon ortamında denenmesi. Personel eğitimi ve süreç doğrulama amaçlı pilot uygulamalar.",
      },
      {
        slug: "egitim-kitleri-cozumleri",
        title: "Eğitim Kitleri Çözümleri",
        text: "Otomasyon, sensör, yazılım ve izleme sistemleri için eğitim altyapıları. Personel yetkinliğini artırmaya yönelik uygulamalı senaryolar.",
      },
      {
        slug: "robotik-montaj-sistemleri",
        title: "Robotik Montaj Sistemleri",
        text: "Endüstriyel tesislerde robotik montaj ve otomasyon senaryoları. Üretim performansı, süre, kalite ve kapasite verilerinin değerlendirilmesi.",
      },
      {
        slug: "auto-scale",
        title: "Auto Scale",
        text: "Operasyonel ölçüm verilerinin otomatik ve dijital olarak kaydedilmesi. Stok, üretim, sevkiyat veya kalite süreçlerinde kullanım.",
      },
    ],
  },
  {
    slug: "karbon-analizi",
    name: "Karbon Analizi",
    group: "Sürdürülebilirlik ve analiz",
    summary: "Operasyonların karbon etkisini ölçerek azaltım fırsatlarını ve raporlanabilir sürdürülebilirlik adımlarını çıkarırız.",
    heroTitle: "Karbon Analizi ve Emisyon Yönetimi",
    heroLead:
      "Enerji tüketimi, tesis operasyonları ve dijital altyapı süreçlerinden kaynaklanan emisyonları ölçüyor, analiz ediyor ve azaltım stratejileri geliştiriyoruz.",
    intro: {
      label: "Ölçülebilir karbon yönetimi",
      title: "Sürdürülebilir operasyonlar için veriye dayalı kararlar",
      paragraphs: [
        "Karbon emisyonlarının yönetilebilmesi için önce doğru şekilde ölçülmesi gerekir. AKYA Group, tesislerin enerji tüketimi, operasyonel süreçleri, ekipman kullanımı ve altyapı bileşenleri üzerinden karbon etkisini analiz eder.",
        "Hizmetimiz; veri merkezleri, endüstriyel tesisler, kurumsal binalar ve kritik altyapılar için emisyon kaynaklarının belirlenmesini, tüketim verilerinin yorumlanmasını ve azaltım fırsatlarının ortaya çıkarılmasını sağlar.",
      ],
    },
    scope: {
      label: "Hizmet kapsamı",
      title: "Emisyon kaynağından azaltım stratejisine bütünleşik analiz",
      items: [
        {
          title: "Emisyon kaynakları",
          text: "Tesis operasyonlarında karbon etkisi oluşturan enerji ve tüketim kaynaklarını sistem bazında belirleriz.",
          points: [
            "Elektrik tüketimi kaynaklı emisyonlar",
            "Isıtma, soğutma ve yardımcı sistemler",
            "Operasyonel tüketim kalemleri",
            "Kaynak ve veri sınıflandırması",
          ],
        },
        {
          title: "Enerji tüketim analizi",
          text: "Enerji verilerini tüketim davranışı, yük profili ve yoğun kullanım noktaları açısından yorumlarız.",
          points: [
            "Sayaç, fatura ve izleme verileri",
            "Yük profili değerlendirmesi",
            "Tüketim davranışı analizi",
            "Yoğun enerji kullanan sistemler",
          ],
        },
        {
          title: "Karbon ayak izi",
          text: "Uygun emisyon faktörleriyle tesis bazlı karbon etkisini hesaplar ve raporlanabilir göstergelere dönüştürürüz.",
          points: [
            "Kapsam 1 ve Kapsam 2 yaklaşımı",
            "Uygun durumlarda Kapsam 3",
            "Tesis bazlı emisyon yoğunluğu",
            "Raporlanabilir karbon göstergeleri",
          ],
        },
        {
          title: "Azaltım fırsatları",
          text: "Karbon etkisini ve işletme maliyetini birlikte azaltabilecek uygulanabilir mühendislik adımlarını belirleriz.",
          points: [
            "Enerji verimliliği önlemleri",
            "Yenilenebilir enerji potansiyeli",
            "Soğutma optimizasyonu",
            "İşletme iyileştirme önerileri",
          ],
        },
      ],
    },
    process: {
      title: "Veriyi ölçülebilir bir azaltım yol haritasına dönüştürüyoruz",
      steps: [
        {
          name: "Veri toplama",
          text: "Elektrik tüketimi, faturalar, cihaz kapasiteleri, işletme saatleri ve tesis operasyon verileri toplanır.",
        },
        {
          name: "Sınıflandırma",
          text: "Tüketim kalemleri ve emisyon kaynakları sistem bazında ayrıştırılarak kritik tüketim noktaları belirlenir.",
        },
        { name: "Hesaplama", text: "Uygun emisyon faktörleri, ölçüm verileri ve mühendislik kabulleriyle karbon karşılığı hesaplanır." },
        {
          name: "Yorumlama",
          text: "Sonuçlar tesis performansı, enerji yoğunluğu, maliyetler ve sürdürülebilirlik hedefleri açısından değerlendirilir.",
        },
        {
          name: "Aksiyon planı",
          text: "Azaltım potansiyeli yüksek alanlar için etkisi ve uygulanabilirliği değerlendirilmiş iyileştirme önerileri hazırlanır.",
        },
      ],
    },
    closing: {
      title: "Karbon etkinizi ölçün, operasyonlarınızı optimize edin",
      text: "Tesisinizin karbon etkisini görünür hale getirin ve sürdürülebilirlik hedeflerinize mühendislik temelli bir yol haritasıyla ilerleyin.",
    },
    image: "/cozumler/karbon-analizi-3b.jpg",
    subs: [
      {
        slug: "karbon-raporlama-ve-veri-analitigi",
        title: "Karbon Raporlama ve Veri Analitiği",
        text: "Tesis tüketim verilerinden izlenebilir karbon performans veri seti oluşturulması. Raporlama yazılımı ve dashboardlar üzerinden periyodik takip.",
      },
      {
        slug: "enerji-ve-tuketim-izleme",
        title: "Enerji ve Tüketim İzleme",
        text: "Enerji ve kaynak tüketimlerinin merkezi olarak izlenmesi. Aşırı tüketim, sapma ve verimsizlik noktalarının belirlenmesi.",
      },
    ],
  },
  {
    slug: "su-analizi",
    name: "Su Analizi",
    group: "Sürdürülebilirlik ve analiz",
    summary: "Su tüketim verilerini analiz ederek verimlilik, geri kazanım ve sürdürülebilir kullanım fırsatlarını belirleriz.",
    heroTitle: "Su Analizi ve Kaynak Verimliliği",
    heroLead:
      "Tesislerinizde su tüketimini, kullanım alışkanlıklarını ve verimlilik fırsatlarını analiz ederek sürdürülebilir ve ölçülebilir su yönetimi çözümleri geliştiriyoruz.",
    intro: {
      label: "Ölçülebilir su yönetimi",
      title: "Su tüketimini görünür hale getiren mühendislik yaklaşımı",
      paragraphs: [
        "Su yönetimi yalnızca toplam tüketim miktarını takip etmekten ibaret değildir. Kullanım noktaları, proses ihtiyaçları, soğutma sistemleri, geri kazanım potansiyeli ve işletme alışkanlıkları birlikte değerlendirilmelidir.",
        "AKYA Group, ölçülebilir verileri mühendislik yorumuyla birleştirerek tesislerin su tüketim profilini çıkarır, kritik kullanım alanlarını belirler ve kaynak verimliliğini artıracak aksiyonları ortaya koyar.",
      ],
    },
    scope: {
      label: "Hizmet kapsamı",
      title: "Tüketim profilinden geri kazanım fırsatlarına bütünleşik analiz",
      items: [
        {
          title: "Tüketim profili",
          text: "Tesisin su kullanım davranışını dönem, alan, birim ve proses bazında ölçülebilir hale getiririz.",
          points: [
            "Sayaç, fatura ve izleme verileri",
            "Birim ve proses bazlı su yoğunluğu",
            "Dönemsel tüketim değişimleri",
            "Tüketim eğilimi ve karşılaştırmalar",
          ],
        },
        {
          title: "Kullanım noktaları",
          text: "Suyun hangi sistemlerde, hangi amaçlarla ve hangi yoğunlukta kullanıldığını ayrıştırarak kritik noktaları belirleriz.",
          points: [
            "Soğutma ve proses kullanımı",
            "Temizlik ve kullanım suyu ayrımı",
            "Kritik tüketim noktaları",
            "Yüksek tüketimli ekipman ve alanlar",
          ],
        },
        {
          title: "Kayıp ve verimsizlik",
          text: "Anormal tüketim davranışlarını inceleyerek olası kaçakları ve gereksiz kaynak kullanımını görünür hale getiririz.",
          points: [
            "Anormal tüketim analizi",
            "Olası kaçak noktaları",
            "Gereksiz tüketim kaynakları",
            "İşletme alışkanlığı kaynaklı kayıplar",
          ],
        },
        {
          title: "İyileştirme fırsatları",
          text: "Tasarruf, geri kazanım ve yeniden kullanım potansiyelini operasyonel gereksinimlerle birlikte değerlendiririz.",
          points: [
            "Su tasarrufu potansiyeli",
            "Geri kazanım senaryoları",
            "Yeniden kullanım fırsatları",
            "Operasyonel iyileştirme önerileri",
          ],
        },
      ],
    },
    process: {
      title: "Tüketim verisini uygulanabilir kaynak verimliliğine dönüştürüyoruz",
      steps: [
        {
          name: "Veri toplama",
          text: "Su faturaları, sayaç verileri, tesis planları, proses bilgileri ve ekipman kullanım verileri toplanır.",
        },
        {
          name: "Kullanım haritası",
          text: "Su tüketiminin hangi alanlarda, sistemlerde ve amaçlarla gerçekleştiği ölçülebilir bir yapıda haritalanır.",
        },
        {
          name: "Performans analizi",
          text: "Tüketim yoğunluğu, dönemsel değişimler, anormal davranışlar ve olası verimsizlik göstergeleri değerlendirilir.",
        },
        {
          name: "Fırsat analizi",
          text: "Tasarruf, geri kazanım, işletme optimizasyonu ve ilave izleme ihtiyaçları etkilerine göre önceliklendirilir.",
        },
        {
          name: "Raporlama",
          text: "Yönetici özeti, teknik bulgular ve uygulanabilir aksiyon önerileri içeren karar destek raporu hazırlanır.",
        },
      ],
    },
    closing: {
      title: "Su tüketiminizi ölçün, kaynak verimliliğinizi artırın",
      text: "Tesisinizin su kullanım profilini analiz edin, verimlilik fırsatlarını belirleyin ve sürdürülebilir operasyon hedeflerinize ölçülebilir adımlarla ilerleyin.",
    },
    image: "/cozumler/su-analizi-3b.jpg",
    subs: [
      {
        slug: "atik-su-aritma-simulasyon-yazilimi",
        title: "Atık Su Arıtma Simülasyon Yazılımı",
        text: "Arıtma proseslerinin fiziksel ve kimyasal davranışlarının dijital modellenmesi. Farklı işletme senaryolarının gerçek tesis riski olmadan test edilmesi.",
      },
      {
        slug: "su-tuketimi-ve-performans-raporlama",
        title: "Su Tüketimi ve Performans Raporlama",
        text: "Sayaç, proses ve saha verilerinin raporlanabilir hale getirilmesi. Tüketim, kayıp, verimlilik ve çevresel performans değerlendirmesi.",
      },
    ],
  },
];

export const familyBySlug = (slug: string) => solutionFamilies.find((f) => f.slug === slug);
