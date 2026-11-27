/**
 * Marka sayfalarının içeriği. akya.net'te markalar için sayfa yok; metinler
 * markaların kendi sitelerinden birebir alındı (2026-11-25). `quote`, markanın
 * kendi ağzından cümlesi (sitesinden alıntı olarak gösterilir). `gallery`,
 * public/ altındaki marka görselleri.
 *
 * Noa Teknoloji: sitesi (noateknoloji.com.tr) kendini yazılım şirketi olarak
 * anlatıyor (web, mobil, yapay zekâ, bulut); bu sitedeki alan ("Çevre
 * teknolojileri") ve görseller (güneş, rüzgâr) farklı. Hangisinin doğru olduğu
 * netleşene kadar faaliyet alanı eklenmedi.
 */

export type BrandDetail = {
  quote?: { title: string; text: string };
  activities: { title: string; text?: string }[];
  activitiesTitle: string;
  gallery: { src: string; alt: string }[];
};

export const brandDetails: Record<string, BrandDetail> = {
  "hekimhan-dijital": {
    quote: {
      title: "Sahadan veriye, verime.",
      text: "Tarım teknolojileriyle üreticinin işini kolaylaştırmak için yola çıktık. Sahadan gelen veriyi sade, uygulanabilir kararlara dönüştürüyoruz.",
    },
    activitiesTitle: "Çözümleri",
    activities: [
      {
        title: "Modern örtü altı sera sistemleri",
        text: "Tarımsal iklimlendirme, ısıtma, perdeleme, havalandırma ve sulama sistemleriyle donatılmış anahtar teslim modern seralar.",
      },
      {
        title: "Meyve ve ürün kurutucu makineleri",
        text: "Malatya kayısısı ve tarımsal mahsuller için enerji verimli, hijyenik ve yüksek kapasiteli endüstriyel kurutma fırın ve makineleri imalatı.",
      },
      {
        title: "Akıllı damla sulama ve gübreleme",
        text: "Toprak nemine ve bitki ihtiyacına göre otomatik devreye giren vana otomasyonu ile su ve gübre tüketiminde %40'a varan tasarruf.",
      },
      {
        title: "TKDK ve IPARD hibe danışmanlığı",
        text: "Devlet destekli tarım ve sera yatırımlarında proje hazırlama, teknik şartname oluşturma ve hibe onay süreçlerinin takibi.",
      },
      {
        title: "Ar-Ge ve endüstriyel otomasyon",
        text: "Malatya Teknokent bünyesinde geliştirilen tarımsal telemetri, sensör istasyonları ve mikrodenetleyici tabanlı kontrol panoları.",
      },
      {
        title: "Güneş enerjisi ve bağımsız güç",
        text: "Elektrik şebekesi bulunmayan tarla ve arazilerde güneş paneli (solar) destekli kesintisiz çalışan tarımsal sistemler.",
      },
    ],
    gallery: [
      { src: "/markalar/hekimhan-tarla.webp", alt: "Tarlada çalışan tarım makineleri" },
      { src: "/markalar/hekimhan-sera.webp", alt: "Domates serası" },
      { src: "/markalar/hekimhan-meyve.webp", alt: "Dalında şeftaliler" },
      { src: "/markalar/hekimhan-bugday.webp", alt: "Dağ eteğinde buğday tarlası" },
    ],
  },
  ankasera: {
    quote: { title: "Tarım ve sanayide Ar-Ge geleceği.", text: "Akıllı tarım, yüksek verimlilik, sıfır israf." },
    activitiesTitle: "Ar-Ge projeleri",
    activities: [
      {
        title: "Görüntü işlemeli yapay zekâ destekli hasat robotu",
        text: "Akıllı ve ekonomik tarım için yapay zekâ tabanlı görüntü işleme ve otonom hasat kolu ile meyve ve sebze toplamada yeni dönem.",
      },
      {
        title: "Plazma tekniği ile su verimini artırıcı arıtma cihazı",
        text: "Topraksız tarım uygulamalarında plazma teknolojisi kullanarak su verimini artıran ve hijyenik arıtma sağlayan ekolojik çözüm.",
      },
      {
        title: "Milimetre dalga ile fındık randıman analiz cihazı",
        text: "Milimetre dalga teknolojisi ile tarımsal ürünlerde ürüne zarar vermeden (tahribatsız) hızlı kalite ve randıman tespiti.",
      },
      {
        title: "Hareketli robot kollarında ağırlık ölçüm cihazı ve yazılımı",
        text: "Robotik kollara entegre edilen hassas ağırlık sensörü ve akıllı yazılım entegrasyonu ile anlık proses kontrolü.",
      },
      {
        title: "Kendinden enerjili motorlu güneş bacası",
        text: "Güneş enerjisini kullanan kendinden motorlu otonom aydınlatma ve havalandırma baca sistemi ile maksimum enerji verimliliği.",
      },
    ],
    gallery: [
      { src: "/markalar/ankasera-sulama.png", alt: "Sulanan tarlada iki uzman" },
      { src: "/markalar/ankasera-tarla.png", alt: "Havadan dairesel sulama alanı" },
      { src: "/markalar/ankasera-hasat.png", alt: "Domates hasat eden robot kol" },
    ],
  },
  "noa-teknoloji": {
    activitiesTitle: "Faaliyet alanları",
    activities: [],
    gallery: [
      { src: "/markalar/noa-enerji-depolama.jpg", alt: "Güneş enerjisi depolama sahası" },
      { src: "/markalar/noa-ruzgar.jpg", alt: "Rüzgâr türbini" },
      { src: "/markalar/noa-turbin.jpg", alt: "Rüzgâr türbininde bakım yapan teknisyen" },
      { src: "/markalar/noa-gunes-paneli.jpg", alt: "Çatıya güneş paneli kuran ekip" },
    ],
  },
  "mdb-medikal": {
    quote: {
      title: "Sağlık sektörünün dijital gücü.",
      text: "MDB Medikal, klinik süreçlerinizi hızlandıran yenilikçi yazılım çözümleri sunar. Güvenilir ve profesyonel altyapımızla iş akışınızı geleceğe taşıyın.",
    },
    activitiesTitle: "Ürün ve çözümleri",
    activities: [
      {
        title: "Akıllı kamera sistemleri",
        text: "Mevcut kameralara bağlanan yapay zekâ ile insan, araç ve riskli durumları anlık tanıyan, saniyeler içinde uyarı veren sistem.",
      },
      {
        title: "Hastane kamera optimizasyonu",
        text: "Kör noktaları kapatan, hasta düşmesini ve yetkisiz girişi anında fark eden, HBYS ile çalışan hastane kamera altyapısı.",
      },
      {
        title: "Portatif mini operasyon kabini",
        text: "Afet ve acil durumlarda hızlı kurulabilir, modüler steril operasyon kabini. HEPA filtrasyon ve otonom HVAC sistemi ile donatılmıştır.",
      },
      {
        title: "Kablosuz EKG cihazı",
        text: "Kablosuz bağlantı altyapısına sahip, mobil uyumlu ve anlık veri aktarabilen yeni nesil EKG takip sistemi.",
      },
      {
        title: "Biyokimya test kiti",
        text: "Hızlı ve hassas ölçüm sağlayan, düşük maliyetle yerli imkânlarla üretilecek kimya test kiti projesi.",
      },
    ],
    gallery: [{ src: "/markalar/mdb-yazilim.jpg", alt: "Tıbbi görüntüleme yazılımıyla çalışan uzman" }],
  },
  "bozok-dijital": {
    quote: {
      title: "Veri merkezi yatırımlarında işverenin teknik karar ortağı.",
      text: "Veri merkezlerinde güç, soğutma, mimari, güvenlik, ICT ve operasyon kararları birbirini doğrudan etkiler. Bozok Dijital, bu kararları tek bir işveren gereksinimleri çerçevesinde ele alır; teknik seçenekleri kapasite, süreklilik, işletilebilirlik, maliyet ve büyüme hedefleriyle birlikte değerlendirir.",
    },
    activitiesTitle: "Hizmetleri",
    activities: [
      { title: "Strateji, fizibilite ve yatırım planlama" },
      { title: "Veri merkezi tasarım müşavirliği" },
      { title: "İhale ve teknik satın alma danışmanlığı" },
      { title: "İşveren mühendisliği ve uygulama kontrollüğü" },
      { title: "Kabul ve performans doğrulama müşavirliği" },
      { title: "Operasyonel hazırlık ve dokümantasyon danışmanlığı" },
      { title: "Mevcut tesis, modernizasyon ve verimlilik danışmanlığı" },
      { title: "DCIM stratejisi ve teknik şartname danışmanlığı" },
    ],
    gallery: [
      { src: "/projeler/rtuk-genel.jpeg", alt: "RTÜK veri merkezi" },
      { src: "/projeler/rtuk-koridor.jpeg", alt: "RTÜK veri merkezi koridoru" },
      { src: "/projeler/turk-telekom-umitkoy-veri-merkezi.jpg", alt: "Türk Telekom Ümitköy veri merkezi" },
      { src: "/projeler/cevre-sehircilik-veri-merkezi.jpg", alt: "Çevre ve Şehircilik Bakanlığı veri merkezi" },
    ],
  },
};
