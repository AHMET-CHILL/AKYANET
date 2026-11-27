/**
 * Teknik içgörüler: www.akya.net/teknik-icgoruler ve 8 yazı sayfası birebir
 * (2026-11-26). Sıra canlıdaki liste sırası. Kapak görselleri canlıdakiyle aynı
 * dosyalar (çoğu çözüm alanlarının görselleriyle aynı). `family`: etiketin
 * karşılık geldiği çözüm alanı (bağlantı için).
 */

export type Insight = {
  slug: string;
  title: string;
  lead: string;
  tag: string;
  date: string;
  family: string | null;
  cover: string;
  coverAlt: string;
  sections: { title: string; paragraphs: string[]; items: string[] }[];
  note: string | null;
  related: string[];
};

export const insightsPage = {
  title: "Teknik İçgörüler",
  lead: "Veri merkezi, dijital altyapı, test, analiz ve sürdürülebilirlik alanlarında teknik değerlendirmeler, uygulama notları ve mühendislik içerikleri.",
  closingTitle: "Tesisinizin ihtiyaçlarını birlikte değerlendirelim",
  closingText: "Kritik altyapınız için ölçülebilir, uygulanabilir ve sürdürülebilir bir mühendislik yaklaşımı oluşturalım.",
};

export const insights: Insight[] = [
  {
    "slug": "veri-merkezlerinde-termal-performans",
    "title": "Veri Merkezlerinde Termal Performans Neden Kritik?",
    "lead": "Veri merkezlerinde termal performans; ekipman güvenilirliğini, enerji tüketimini ve kullanılabilir kapasiteyi doğrudan etkileyen temel işletme göstergelerinden biridir.",
    "tag": "Veri Merkezi",
    "date": "05 Haziran 2026",
    "family": "veri-merkezi",
    "cover": "/brand/akya-veri-merkezi.jpg",
    "coverAlt": "Mavi ışıklı veri merkezi sunucu koridoru",
    "sections": [
      {
        "title": "Termal dengenin operasyonel etkisi",
        "paragraphs": [
          "Rack yoğunluğu arttıkça soğuk havanın doğru noktaya ulaştırılması ve sıcak havanın kontrollü biçimde uzaklaştırılması zorlaşır. Dengesiz dağılım, bazı alanlarda gereksiz soğutma yapılırken kritik kabinetlerde sıcak nokta oluşmasına neden olabilir.",
          "Bu durum yalnızca cihaz sıcaklıklarını değil; fan yüklerini, klima çalışma sürelerini ve büyüme için kullanılabilir kapasiteyi de etkiler."
        ],
        "items": []
      },
      {
        "title": "Ölçülmesi gereken göstergeler",
        "paragraphs": [
          "Sağlıklı bir değerlendirme, farklı yük koşullarında toplanan saha verilerinin birlikte yorumlanmasını gerektirir."
        ],
        "items": [
          "Rack giriş ve çıkış sıcaklıkları",
          "Soğuk ve sıcak koridor hava davranışı",
          "Klima dönüş sıcaklığı",
          "Containment kaçakları",
          "Zamana bağlı yük ve sıcaklık değişimleri"
        ]
      },
      {
        "title": "Optimizasyon yaklaşımı",
        "paragraphs": [
          "Saha ölçümleri sonucunda menfez yerleşimi, boş panel kullanımı, containment iyileştirmeleri ve klima set değerleri gibi uygulanabilir aksiyonlar önceliklendirilir."
        ],
        "items": []
      }
    ],
    "note": "Sıcaklık değeri tek başına yeterli değildir. Ölçüm noktası, hava akışı yönü, ekipman yükü ve zamana bağlı değişim birlikte değerlendirilmelidir.",
    "related": [
      "dcim-enerji-kapasite-yonetimi",
      "kritik-tesislerde-zayif-akim",
      "karbon-su-analizleri"
    ]
  },
  {
    "slug": "dcim-enerji-kapasite-yonetimi",
    "title": "DCIM ile Enerji ve Kapasite Yönetimi Nasıl Güçlenir?",
    "lead": "DCIM platformları, fiziksel altyapı verisini operasyon ekiplerinin karar verebileceği ortak bir görünümde birleştirir.",
    "tag": "DCIM",
    "date": "29 Mayıs 2026",
    "family": "dcim-yazilimlari",
    "cover": "/cozumler/karbon-analizi.png",
    "coverAlt": "Enerji ve kapasite verilerini izleyen teknik operasyon uzmanı",
    "sections": [
      {
        "title": "Dağınık veriden ortak görünürlüğe",
        "paragraphs": [
          "Rack, PDU, UPS, çevresel sensör ve alarm verileri farklı sistemlerde tutulduğunda kapasite kararları gecikir. DCIM, bu verileri lokasyon ve varlık ilişkileriyle birlikte görünür hale getirir."
        ],
        "items": []
      },
      {
        "title": "Enerji ve kapasite kararları",
        "paragraphs": [
          "Anlık ölçüm ile planlama verisinin birlikte ele alınması, yeni cihaz yerleşimi ve büyüme kararlarını daha güvenilir hale getirir."
        ],
        "items": [
          "Rack doluluk oranları",
          "PDU ve devre yükleri",
          "Soğutma kapasitesi",
          "Alarm geçmişi",
          "Planlanan büyüme senaryoları"
        ]
      },
      {
        "title": "Operasyonel değer",
        "paragraphs": [
          "Rol bazlı paneller, eşik yönetimi ve düzenli raporlama sayesinde teknik ekipler riskleri daha erken görür ve kaynaklarını öncelikli alanlara yönlendirir."
        ],
        "items": []
      }
    ],
    "note": "Başarılı bir DCIM kurulumu yalnızca yazılım kurulumu değildir; güvenilir veri modeli, doğru entegrasyon ve işletme süreçleri gerektirir.",
    "related": [
      "veri-merkezlerinde-termal-performans",
      "kritik-tesislerde-zayif-akim",
      "karbon-su-analizleri"
    ]
  },
  {
    "slug": "kritik-tesislerde-zayif-akim",
    "title": "Kritik Tesislerde Zayıf Akım Altyapısının Rolü",
    "lead": "Zayıf akım sistemleri, kritik tesislerin güvenlik ve iletişim omurgasını oluşturur; sistemlerin ayrı değil, bütünleşik tasarlanması gerekir.",
    "tag": "Zayıf Akım",
    "date": "21 Mayıs 2026",
    "family": "zayif-akim-sistemleri",
    "cover": "/cozumler/zayif-akim-sistemleri.jpg",
    "coverAlt": "Network kabinetleri ve zayıf akım altyapısı",
    "sections": [
      {
        "title": "Bütünleşik altyapı gereksinimi",
        "paragraphs": [
          "CCTV, erişim kontrol, yangın algılama, anons ve network sistemleri ortak fiziksel alanları ve haberleşme altyapısını kullanır. Disiplinler arası koordinasyon, kapasite ve güvenilirlik açısından belirleyicidir."
        ],
        "items": []
      },
      {
        "title": "İşletilebilirlik kriterleri",
        "paragraphs": [
          "Teknik tasarımın saha uygulaması ve bakım erişimiyle uyumlu olması uzun vadeli işletme kalitesini artırır."
        ],
        "items": [
          "Etiketleme standardı",
          "Rack ve patch panel düzeni",
          "Yedek port ve kapasite",
          "Güç ve network ayrımı",
          "As-built dokümantasyon"
        ]
      },
      {
        "title": "Merkezi izleme",
        "paragraphs": [
          "Alarm ve durum verilerinin ortak izleme yapısında toplanması, olayların daha hızlı değerlendirilmesini ve ekipler arası koordinasyonu destekler."
        ],
        "items": []
      }
    ],
    "note": "Kablo güzergahı, port planı ve cihaz yerleşimi işletme ve bakım süreçleri düşünülmeden tasarlandığında küçük değişiklikler dahi önemli kesinti riskleri yaratabilir.",
    "related": [
      "veri-merkezlerinde-termal-performans",
      "dcim-enerji-kapasite-yonetimi",
      "karbon-su-analizleri"
    ]
  },
  {
    "slug": "karbon-su-analizleri",
    "title": "Karbon ve Su Analizleri ile Altyapı Performansını Ölçmek",
    "lead": "Karbon ve su analizi, sürdürülebilirlik hedeflerini tesisin gerçek tüketim davranışı ve operasyonel koşullarıyla ilişkilendirir.",
    "tag": "Sürdürülebilirlik",
    "date": "14 Mayıs 2026",
    "family": "karbon-analizi",
    "cover": "/cozumler/su-analizi.png",
    "coverAlt": "Tesis kaynak tüketimini dijital verilerle analiz eden mühendis",
    "sections": [
      {
        "title": "Ortak veri zemini",
        "paragraphs": [
          "Enerji, su, çalışma saati ve üretim verileri ortak dönem ve sınırlar içinde sınıflandırıldığında kaynak yoğunluğu karşılaştırılabilir hale gelir."
        ],
        "items": []
      },
      {
        "title": "Yüksek etki alanlarının belirlenmesi",
        "paragraphs": [
          "Analiz, toplam tüketimin ötesine geçerek iyileştirme potansiyelinin hangi sistemlerde yoğunlaştığını gösterir."
        ],
        "items": [
          "Soğutma sistemleri",
          "Proses ekipmanları",
          "Yardımcı tesisler",
          "Kayıp ve kaçaklar",
          "Geri kazanım fırsatları"
        ]
      },
      {
        "title": "Aksiyon planı",
        "paragraphs": [
          "Teknik bulgular; yatırım ihtiyacı, beklenen etki ve uygulama kolaylığına göre sıralanarak ölçülebilir bir yol haritasına dönüştürülür."
        ],
        "items": []
      }
    ],
    "note": "Ölçülemeyen tüketim güvenilir biçimde yönetilemez. Fatura verisi başlangıç sağlar; iyileştirme için sistem ve kullanım noktası bazında görünürlük gerekir.",
    "related": [
      "veri-merkezlerinde-termal-performans",
      "dcim-enerji-kapasite-yonetimi",
      "kritik-tesislerde-zayif-akim"
    ]
  },
  {
    "slug": "sicak-nokta-tespiti-sogutma-optimizasyonu",
    "title": "Sıcak Nokta Tespiti ve Soğutma Optimizasyonu",
    "lead": "Sıcak noktaların erken tespiti, ekipman risklerini azaltırken soğutma altyapısının gereksiz kapasite kullanımını da önlemeye yardımcı olur.",
    "tag": "Termal Testler",
    "date": "02 Mayıs 2026",
    "family": "termal-testler",
    "cover": "/icgoruler/termal-olcum.jpg",
    "coverAlt": "Kritik tesiste termal ölçüm yapan mühendis",
    "sections": [
      {
        "title": "Sıcak nokta neden oluşur?",
        "paragraphs": [
          "Dengesiz ekipman yerleşimi, eksik kör panel, hava kaçağı ve yetersiz debi sıcak hava geri dönüşlerine yol açabilir."
        ],
        "items": []
      },
      {
        "title": "Saha doğrulaması",
        "paragraphs": [
          "Farklı yük koşullarında yapılan ölçümler, problemin kalıcı mı yoksa operasyon anına özgü mü olduğunu gösterir."
        ],
        "items": [
          "Rack önü ve arkası ölçümleri",
          "Koridor sıcaklık haritası",
          "Menfez debisi",
          "Klima dönüş koşulları"
        ]
      }
    ],
    "note": "Termal görüntü tek başına sonuç değildir; yük, ortam koşulları ve referans ölçümlerle birlikte yorumlanmalıdır.",
    "related": [
      "veri-merkezlerinde-termal-performans",
      "dcim-enerji-kapasite-yonetimi",
      "kritik-tesislerde-zayif-akim"
    ]
  },
  {
    "slug": "kritik-alanlarda-basinc-farki",
    "title": "Kritik Alanlarda Basınç Farkı ve Sızdırmazlık Kontrolü",
    "lead": "Kontrollü teknik hacimlerde basınç dengesi, hava yönetimi ve yangın söndürme performansı açısından ölçülmesi gereken bir kriterdir.",
    "tag": "Basınç Testleri",
    "date": "24 Nisan 2026",
    "family": "basinc-testleri",
    "cover": "/cozumler/basinc-testleri.png",
    "coverAlt": "Containment alanında basınç farkı ölçen mühendis",
    "sections": [
      {
        "title": "Basınç dengesinin önemi",
        "paragraphs": [
          "Pozitif veya negatif basınç hedefi, alanın kullanım amacı ve komşu hacimlerle ilişkisine göre belirlenir."
        ],
        "items": []
      },
      {
        "title": "Test yaklaşımı",
        "paragraphs": [
          "Ölçüm senaryosu, HVAC çalışma durumu ve fiziksel sınırlar kayıt altına alınarak tekrarlanabilir hale getirilir."
        ],
        "items": [
          "Diferansiyel basınç ölçümü",
          "Kaçak noktası kontrolü",
          "Kapı ve panel performansı",
          "Containment değerlendirmesi"
        ]
      }
    ],
    "note": "Kapı, kablo geçişi ve panel birleşimleri küçük görünse de toplam kaçak alanı üzerinde belirleyici olabilir.",
    "related": [
      "veri-merkezlerinde-termal-performans",
      "dcim-enerji-kapasite-yonetimi",
      "kritik-tesislerde-zayif-akim"
    ]
  },
  {
    "slug": "poe-guc-butcesi-ve-kapasite",
    "title": "PoE Güç Bütçesi ve Switch Kapasitesi Nasıl Planlanır?",
    "lead": "PoE altyapısı, veri ve gücü aynı kablo üzerinden taşıdığı için cihaz yükü ile network kapasitesinin birlikte planlanmasını gerektirir.",
    "tag": "POE Analizleri",
    "date": "11 Nisan 2026",
    "family": "poe-analizleri",
    "cover": "/cozumler/poe-analizleri.png",
    "coverAlt": "PoE switch ve Ethernet bağlantılarını test eden mühendis",
    "sections": [
      {
        "title": "Güç bütçesi hesabı",
        "paragraphs": [
          "Her cihazın PoE sınıfı, nominal tüketimi ve olası tepe yükü toplam switch bütçesiyle karşılaştırılır."
        ],
        "items": []
      },
      {
        "title": "Altyapı kontrolleri",
        "paragraphs": [
          "Kapasite planı yalnızca switch ile sınırlı değildir; kablo mesafesi ve demet yoğunluğu da performansı etkiler."
        ],
        "items": [
          "Port doluluğu",
          "Uplink kapasitesi",
          "Kablo kategorisi",
          "Demet ısınması",
          "Yedek kapasite"
        ]
      }
    ],
    "note": "Switch üzerindeki port sayısı yeterli olsa bile toplam PoE güç bütçesi bağlı cihazların eş zamanlı ihtiyacını karşılamayabilir.",
    "related": [
      "veri-merkezlerinde-termal-performans",
      "dcim-enerji-kapasite-yonetimi",
      "kritik-tesislerde-zayif-akim"
    ]
  },
  {
    "slug": "su-tuketimi-geri-kazanim-firsatlari",
    "title": "Su Tüketimi ve Geri Kazanım Fırsatlarının Belirlenmesi",
    "lead": "Toplam fatura verisi tüketim eğilimini gösterir; verimlilik fırsatlarının belirlenmesi için kullanım noktalarının ayrıştırılması gerekir.",
    "tag": "Su Analizi",
    "date": "28 Mart 2026",
    "family": "su-analizi",
    "cover": "/cozumler/su-analizi.png",
    "coverAlt": "Tesis debimetresi üzerinden su tüketimini inceleyen mühendis",
    "sections": [
      {
        "title": "Tüketim profilinin çıkarılması",
        "paragraphs": [
          "Sayaç verileri, çalışma saatleri ve proses bilgileri aynı zaman ekseninde karşılaştırılarak su kullanım davranışı belirlenir."
        ],
        "items": []
      },
      {
        "title": "Geri kazanım potansiyeli",
        "paragraphs": [
          "Suyun kalite gereksinimi ve kullanım amacı incelenerek yeniden kullanım senaryoları teknik açıdan değerlendirilir."
        ],
        "items": [
          "Soğutma suyu",
          "Proses durulama suyu",
          "Yağmur suyu",
          "Gri su",
          "Kondens suyu"
        ]
      }
    ],
    "note": "Gece taban tüketimi ve üretim dışı saatlerdeki debi, kaçak veya kontrolsüz kullanım için önemli bir erken uyarı göstergesidir.",
    "related": [
      "veri-merkezlerinde-termal-performans",
      "dcim-enerji-kapasite-yonetimi",
      "kritik-tesislerde-zayif-akim"
    ]
  }
];

export const insightBySlug = (slug: string) => insights.find((i) => i.slug === slug);
