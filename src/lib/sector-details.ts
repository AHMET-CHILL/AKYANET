/**
 * Sektör sayfalarının içeriği: www.akya.net/sektorler/[slug] sayfalarından
 * birebir (2026-11-25 taraması). solutions: sayfadaki "Bu sektörde sunduğumuz
 * çözümler" sırasıyla çözüm aileleri.
 */

export type SectorDetail = {
  lead: string;
  approach: { title: string; text: string };
  solutions: string[];
  process: { title: string; steps: { title: string; text: string }[] };
  insights: { tag: string; title: string; text: string }[];
  cta: string;
};

export const sectorDetails: Record<string, SectorDetail> = {
  "akilli-binalar-kurumsal-kampusler": {
    "lead": "Dağıtık bina sistemlerinde güvenlik, ağ, merkezi izleme ve kaynak verimliliğini birlikte yöneten dijital altyapılar.",
    "approach": {
      "title": "Operasyon koşullarına uygun mühendislik",
      "text": "Kampüs ve çoklu bina yapılarında cihaz, sensör, güvenlik ve tüketim verilerini izlenebilir hale getirerek merkezi operasyon kabiliyeti oluştururuz."
    },
    "solutions": [
      "zayif-akim-sistemleri",
      "dcim-yazilimlari",
      "poe-analizleri",
      "karbon-analizi",
      "su-analizi"
    ],
    "process": {
      "title": "Analizden optimizasyona kontrollü süreç",
      "steps": [
        {
          "title": "Analiz",
          "text": "Mevcut altyapı, operasyon koşulları, ihtiyaçlar ve teknik riskler değerlendirilir."
        },
        {
          "title": "Tasarım",
          "text": "Sektörün süreklilik, güvenlik ve kapasite gereksinimlerine uygun çözüm mimarisi hazırlanır."
        },
        {
          "title": "Test",
          "text": "Saha ölçümleri ve doğrulama çalışmalarıyla performans ve riskler görünür hale getirilir."
        },
        {
          "title": "Entegrasyon",
          "text": "İzleme, alarm, raporlama ve yönetim sistemleri operasyon süreçlerine bağlanır."
        },
        {
          "title": "Optimizasyon",
          "text": "Toplanan verilerle performans, kaynak kullanımı ve operasyonel süreklilik geliştirilir."
        }
      ]
    },
    "insights": [
      {
        "tag": "Veri Merkezi",
        "title": "Veri Merkezlerinde Termal Performans Neden Kritik?",
        "text": "Veri salonlarında sıcak nokta oluşumu, hava akışı dengesizlikleri ve soğutma kapasitesi kullanımının operasyonel sürekliliğe etkileri."
      },
      {
        "tag": "DCIM",
        "title": "DCIM ile Enerji ve Kapasite Yönetimi Nasıl Güçlenir?",
        "text": "Enerji tüketimi, kapasite kullanımı, alarm yönetimi ve varlık takibinin tek bir yönetim katmanında izlenmesi."
      },
      {
        "tag": "Zayıf Akım",
        "title": "Kritik Tesislerde Zayıf Akım Altyapısının Rolü",
        "text": "Güvenlik, haberleşme, izleme, erişim kontrol ve network altyapılarının kesintisiz operasyon için önemi."
      }
    ],
    "cta": "Sektörünüz için doğru altyapıyı birlikte planlayalım"
  },
  "endustriyel-tesisler": {
    "lead": "Üretim sürekliliği, güvenlik, enerji verimliliği ve saha izlenebilirliği için teknik analiz, test ve altyapı çözümleri.",
    "approach": {
      "title": "Operasyon koşullarına uygun mühendislik",
      "text": "Üretim alanlarında altyapı güvenilirliğini, ekipman koşullarını ve kaynak kullanımını ölçerek operasyonel riskleri azaltan mühendislik çalışmaları yürütürüz."
    },
    "solutions": [
      "zayif-akim-sistemleri",
      "termal-testler",
      "basinc-testleri",
      "poe-analizleri",
      "karbon-analizi",
      "su-analizi"
    ],
    "process": {
      "title": "Analizden optimizasyona kontrollü süreç",
      "steps": [
        {
          "title": "Analiz",
          "text": "Mevcut altyapı, operasyon koşulları, ihtiyaçlar ve teknik riskler değerlendirilir."
        },
        {
          "title": "Tasarım",
          "text": "Sektörün süreklilik, güvenlik ve kapasite gereksinimlerine uygun çözüm mimarisi hazırlanır."
        },
        {
          "title": "Test",
          "text": "Saha ölçümleri ve doğrulama çalışmalarıyla performans ve riskler görünür hale getirilir."
        },
        {
          "title": "Entegrasyon",
          "text": "İzleme, alarm, raporlama ve yönetim sistemleri operasyon süreçlerine bağlanır."
        },
        {
          "title": "Optimizasyon",
          "text": "Toplanan verilerle performans, kaynak kullanımı ve operasyonel süreklilik geliştirilir."
        }
      ]
    },
    "insights": [
      {
        "tag": "Veri Merkezi",
        "title": "Veri Merkezlerinde Termal Performans Neden Kritik?",
        "text": "Veri salonlarında sıcak nokta oluşumu, hava akışı dengesizlikleri ve soğutma kapasitesi kullanımının operasyonel sürekliliğe etkileri."
      },
      {
        "tag": "DCIM",
        "title": "DCIM ile Enerji ve Kapasite Yönetimi Nasıl Güçlenir?",
        "text": "Enerji tüketimi, kapasite kullanımı, alarm yönetimi ve varlık takibinin tek bir yönetim katmanında izlenmesi."
      },
      {
        "tag": "Zayıf Akım",
        "title": "Kritik Tesislerde Zayıf Akım Altyapısının Rolü",
        "text": "Güvenlik, haberleşme, izleme, erişim kontrol ve network altyapılarının kesintisiz operasyon için önemi."
      }
    ],
    "cta": "Sektörünüz için doğru altyapıyı birlikte planlayalım"
  },
  "enerji-ve-surdurulebilirlik": {
    "lead": "Karbon, su, enerji tüketimi ve çevresel performans göstergelerini ölçülebilir hale getiren analiz çözümleri.",
    "approach": {
      "title": "Operasyon koşullarına uygun mühendislik",
      "text": "Enerji ve kaynak tüketimini tesis performansıyla ilişkilendirerek ölçülebilir azaltım hedefleri ve uygulanabilir optimizasyon yol haritaları hazırlarız."
    },
    "solutions": [
      "karbon-analizi",
      "su-analizi",
      "dcim-yazilimlari",
      "termal-testler"
    ],
    "process": {
      "title": "Analizden optimizasyona kontrollü süreç",
      "steps": [
        {
          "title": "Analiz",
          "text": "Mevcut altyapı, operasyon koşulları, ihtiyaçlar ve teknik riskler değerlendirilir."
        },
        {
          "title": "Tasarım",
          "text": "Sektörün süreklilik, güvenlik ve kapasite gereksinimlerine uygun çözüm mimarisi hazırlanır."
        },
        {
          "title": "Test",
          "text": "Saha ölçümleri ve doğrulama çalışmalarıyla performans ve riskler görünür hale getirilir."
        },
        {
          "title": "Entegrasyon",
          "text": "İzleme, alarm, raporlama ve yönetim sistemleri operasyon süreçlerine bağlanır."
        },
        {
          "title": "Optimizasyon",
          "text": "Toplanan verilerle performans, kaynak kullanımı ve operasyonel süreklilik geliştirilir."
        }
      ]
    },
    "insights": [
      {
        "tag": "Veri Merkezi",
        "title": "Veri Merkezlerinde Termal Performans Neden Kritik?",
        "text": "Veri salonlarında sıcak nokta oluşumu, hava akışı dengesizlikleri ve soğutma kapasitesi kullanımının operasyonel sürekliliğe etkileri."
      },
      {
        "tag": "DCIM",
        "title": "DCIM ile Enerji ve Kapasite Yönetimi Nasıl Güçlenir?",
        "text": "Enerji tüketimi, kapasite kullanımı, alarm yönetimi ve varlık takibinin tek bir yönetim katmanında izlenmesi."
      },
      {
        "tag": "Zayıf Akım",
        "title": "Kritik Tesislerde Zayıf Akım Altyapısının Rolü",
        "text": "Güvenlik, haberleşme, izleme, erişim kontrol ve network altyapılarının kesintisiz operasyon için önemi."
      }
    ],
    "cta": "Sektörünüz için doğru altyapıyı birlikte planlayalım"
  },
  "kamu-ve-kritik-altyapilar": {
    "lead": "Yüksek güvenilirlik ve süreklilik gerektiren kamu, savunma, iletişim ve kritik operasyon alanları için mühendislik hizmetleri.",
    "approach": {
      "title": "Operasyon koşullarına uygun mühendislik",
      "text": "Kritik hizmetlerin kesintisiz sürdürülebilmesi için güvenlik, haberleşme, çevresel koşullar ve operasyonel görünürlüğü bütünleşik biçimde ele alırız."
    },
    "solutions": [
      "veri-merkezi",
      "zayif-akim-sistemleri",
      "dcim-yazilimlari",
      "termal-testler",
      "basinc-testleri"
    ],
    "process": {
      "title": "Analizden optimizasyona kontrollü süreç",
      "steps": [
        {
          "title": "Analiz",
          "text": "Mevcut altyapı, operasyon koşulları, ihtiyaçlar ve teknik riskler değerlendirilir."
        },
        {
          "title": "Tasarım",
          "text": "Sektörün süreklilik, güvenlik ve kapasite gereksinimlerine uygun çözüm mimarisi hazırlanır."
        },
        {
          "title": "Test",
          "text": "Saha ölçümleri ve doğrulama çalışmalarıyla performans ve riskler görünür hale getirilir."
        },
        {
          "title": "Entegrasyon",
          "text": "İzleme, alarm, raporlama ve yönetim sistemleri operasyon süreçlerine bağlanır."
        },
        {
          "title": "Optimizasyon",
          "text": "Toplanan verilerle performans, kaynak kullanımı ve operasyonel süreklilik geliştirilir."
        }
      ]
    },
    "insights": [
      {
        "tag": "Veri Merkezi",
        "title": "Veri Merkezlerinde Termal Performans Neden Kritik?",
        "text": "Veri salonlarında sıcak nokta oluşumu, hava akışı dengesizlikleri ve soğutma kapasitesi kullanımının operasyonel sürekliliğe etkileri."
      },
      {
        "tag": "DCIM",
        "title": "DCIM ile Enerji ve Kapasite Yönetimi Nasıl Güçlenir?",
        "text": "Enerji tüketimi, kapasite kullanımı, alarm yönetimi ve varlık takibinin tek bir yönetim katmanında izlenmesi."
      },
      {
        "tag": "Zayıf Akım",
        "title": "Kritik Tesislerde Zayıf Akım Altyapısının Rolü",
        "text": "Güvenlik, haberleşme, izleme, erişim kontrol ve network altyapılarının kesintisiz operasyon için önemi."
      }
    ],
    "cta": "Sektörünüz için doğru altyapıyı birlikte planlayalım"
  },
  "karbon-ve-su-yonetimi": {
    "lead": "Emisyon ve su tüketim verilerini tesis operasyonlarıyla ilişkilendirerek azaltım, tasarruf ve geri kazanım fırsatlarını belirleyen yaklaşım.",
    "approach": {
      "title": "Operasyon koşullarına uygun mühendislik",
      "text": "Karbon ve su verilerini raporlama sınırlarının ötesine taşıyarak ekipman, proses ve işletme davranışları üzerinden somut iyileştirme kararları üretiriz."
    },
    "solutions": [
      "karbon-analizi",
      "su-analizi",
      "dcim-yazilimlari"
    ],
    "process": {
      "title": "Analizden optimizasyona kontrollü süreç",
      "steps": [
        {
          "title": "Analiz",
          "text": "Mevcut altyapı, operasyon koşulları, ihtiyaçlar ve teknik riskler değerlendirilir."
        },
        {
          "title": "Tasarım",
          "text": "Sektörün süreklilik, güvenlik ve kapasite gereksinimlerine uygun çözüm mimarisi hazırlanır."
        },
        {
          "title": "Test",
          "text": "Saha ölçümleri ve doğrulama çalışmalarıyla performans ve riskler görünür hale getirilir."
        },
        {
          "title": "Entegrasyon",
          "text": "İzleme, alarm, raporlama ve yönetim sistemleri operasyon süreçlerine bağlanır."
        },
        {
          "title": "Optimizasyon",
          "text": "Toplanan verilerle performans, kaynak kullanımı ve operasyonel süreklilik geliştirilir."
        }
      ]
    },
    "insights": [
      {
        "tag": "Veri Merkezi",
        "title": "Veri Merkezlerinde Termal Performans Neden Kritik?",
        "text": "Veri salonlarında sıcak nokta oluşumu, hava akışı dengesizlikleri ve soğutma kapasitesi kullanımının operasyonel sürekliliğe etkileri."
      },
      {
        "tag": "DCIM",
        "title": "DCIM ile Enerji ve Kapasite Yönetimi Nasıl Güçlenir?",
        "text": "Enerji tüketimi, kapasite kullanımı, alarm yönetimi ve varlık takibinin tek bir yönetim katmanında izlenmesi."
      },
      {
        "tag": "Zayıf Akım",
        "title": "Kritik Tesislerde Zayıf Akım Altyapısının Rolü",
        "text": "Güvenlik, haberleşme, izleme, erişim kontrol ve network altyapılarının kesintisiz operasyon için önemi."
      }
    ],
    "cta": "Sektörünüz için doğru altyapıyı birlikte planlayalım"
  },
  "teknoloji-operasyonlari": {
    "lead": "BT, ağ, izleme, DCIM ve operasyonel veri yönetimi süreçleri için dijital altyapı ve görünürlük çözümleri.",
    "approach": {
      "title": "Operasyon koşullarına uygun mühendislik",
      "text": "Teknoloji ekiplerinin varlık, kapasite, alarm ve performans verilerini ortak bir yönetim katmanında izlemesini sağlayan ölçeklenebilir altyapılar tasarlarız."
    },
    "solutions": [
      "dcim-yazilimlari",
      "poe-analizleri",
      "zayif-akim-sistemleri",
      "veri-merkezi"
    ],
    "process": {
      "title": "Analizden optimizasyona kontrollü süreç",
      "steps": [
        {
          "title": "Analiz",
          "text": "Mevcut altyapı, operasyon koşulları, ihtiyaçlar ve teknik riskler değerlendirilir."
        },
        {
          "title": "Tasarım",
          "text": "Sektörün süreklilik, güvenlik ve kapasite gereksinimlerine uygun çözüm mimarisi hazırlanır."
        },
        {
          "title": "Test",
          "text": "Saha ölçümleri ve doğrulama çalışmalarıyla performans ve riskler görünür hale getirilir."
        },
        {
          "title": "Entegrasyon",
          "text": "İzleme, alarm, raporlama ve yönetim sistemleri operasyon süreçlerine bağlanır."
        },
        {
          "title": "Optimizasyon",
          "text": "Toplanan verilerle performans, kaynak kullanımı ve operasyonel süreklilik geliştirilir."
        }
      ]
    },
    "insights": [
      {
        "tag": "Veri Merkezi",
        "title": "Veri Merkezlerinde Termal Performans Neden Kritik?",
        "text": "Veri salonlarında sıcak nokta oluşumu, hava akışı dengesizlikleri ve soğutma kapasitesi kullanımının operasyonel sürekliliğe etkileri."
      },
      {
        "tag": "DCIM",
        "title": "DCIM ile Enerji ve Kapasite Yönetimi Nasıl Güçlenir?",
        "text": "Enerji tüketimi, kapasite kullanımı, alarm yönetimi ve varlık takibinin tek bir yönetim katmanında izlenmesi."
      },
      {
        "tag": "Zayıf Akım",
        "title": "Kritik Tesislerde Zayıf Akım Altyapısının Rolü",
        "text": "Güvenlik, haberleşme, izleme, erişim kontrol ve network altyapılarının kesintisiz operasyon için önemi."
      }
    ],
    "cta": "Sektörünüz için doğru altyapıyı birlikte planlayalım"
  },
  "ticari-yapilar": {
    "lead": "Ofis, kampüs ve ticari yapılarda güvenlik, otomasyon, zayıf akım ve sürdürülebilirlik performansını artıran çözümler.",
    "approach": {
      "title": "Operasyon koşullarına uygun mühendislik",
      "text": "Kullanıcı yoğunluğu yüksek yapılarda güvenlik, haberleşme, erişim ve kaynak yönetimini işletme kolaylığı sağlayacak ortak bir altyapıda planlarız."
    },
    "solutions": [
      "zayif-akim-sistemleri",
      "dcim-yazilimlari",
      "karbon-analizi",
      "su-analizi"
    ],
    "process": {
      "title": "Analizden optimizasyona kontrollü süreç",
      "steps": [
        {
          "title": "Analiz",
          "text": "Mevcut altyapı, operasyon koşulları, ihtiyaçlar ve teknik riskler değerlendirilir."
        },
        {
          "title": "Tasarım",
          "text": "Sektörün süreklilik, güvenlik ve kapasite gereksinimlerine uygun çözüm mimarisi hazırlanır."
        },
        {
          "title": "Test",
          "text": "Saha ölçümleri ve doğrulama çalışmalarıyla performans ve riskler görünür hale getirilir."
        },
        {
          "title": "Entegrasyon",
          "text": "İzleme, alarm, raporlama ve yönetim sistemleri operasyon süreçlerine bağlanır."
        },
        {
          "title": "Optimizasyon",
          "text": "Toplanan verilerle performans, kaynak kullanımı ve operasyonel süreklilik geliştirilir."
        }
      ]
    },
    "insights": [
      {
        "tag": "Veri Merkezi",
        "title": "Veri Merkezlerinde Termal Performans Neden Kritik?",
        "text": "Veri salonlarında sıcak nokta oluşumu, hava akışı dengesizlikleri ve soğutma kapasitesi kullanımının operasyonel sürekliliğe etkileri."
      },
      {
        "tag": "DCIM",
        "title": "DCIM ile Enerji ve Kapasite Yönetimi Nasıl Güçlenir?",
        "text": "Enerji tüketimi, kapasite kullanımı, alarm yönetimi ve varlık takibinin tek bir yönetim katmanında izlenmesi."
      },
      {
        "tag": "Zayıf Akım",
        "title": "Kritik Tesislerde Zayıf Akım Altyapısının Rolü",
        "text": "Güvenlik, haberleşme, izleme, erişim kontrol ve network altyapılarının kesintisiz operasyon için önemi."
      }
    ],
    "cta": "Sektörünüz için doğru altyapıyı birlikte planlayalım"
  },
  "veri-merkezleri": {
    "lead": "Kesintisiz operasyon gerektiren veri merkezleri için güç, soğutma, izleme, zayıf akım ve sürdürülebilirlik odaklı mühendislik yaklaşımı.",
    "approach": {
      "title": "Operasyon koşullarına uygun mühendislik",
      "text": "Veri merkezi operasyonlarında kapasite, enerji, soğutma ve fiziksel altyapı kararlarını aynı mühendislik çerçevesinde değerlendirerek güvenilir ve izlenebilir sistemler kurarız."
    },
    "solutions": [
      "veri-merkezi",
      "dcim-yazilimlari",
      "zayif-akim-sistemleri",
      "termal-testler",
      "basinc-testleri",
      "poe-analizleri",
      "karbon-analizi"
    ],
    "process": {
      "title": "Analizden optimizasyona kontrollü süreç",
      "steps": [
        {
          "title": "Analiz",
          "text": "Mevcut altyapı, operasyon koşulları, ihtiyaçlar ve teknik riskler değerlendirilir."
        },
        {
          "title": "Tasarım",
          "text": "Sektörün süreklilik, güvenlik ve kapasite gereksinimlerine uygun çözüm mimarisi hazırlanır."
        },
        {
          "title": "Test",
          "text": "Saha ölçümleri ve doğrulama çalışmalarıyla performans ve riskler görünür hale getirilir."
        },
        {
          "title": "Entegrasyon",
          "text": "İzleme, alarm, raporlama ve yönetim sistemleri operasyon süreçlerine bağlanır."
        },
        {
          "title": "Optimizasyon",
          "text": "Toplanan verilerle performans, kaynak kullanımı ve operasyonel süreklilik geliştirilir."
        }
      ]
    },
    "insights": [
      {
        "tag": "Veri Merkezi",
        "title": "Veri Merkezlerinde Termal Performans Neden Kritik?",
        "text": "Veri salonlarında sıcak nokta oluşumu, hava akışı dengesizlikleri ve soğutma kapasitesi kullanımının operasyonel sürekliliğe etkileri."
      },
      {
        "tag": "DCIM",
        "title": "DCIM ile Enerji ve Kapasite Yönetimi Nasıl Güçlenir?",
        "text": "Enerji tüketimi, kapasite kullanımı, alarm yönetimi ve varlık takibinin tek bir yönetim katmanında izlenmesi."
      },
      {
        "tag": "Zayıf Akım",
        "title": "Kritik Tesislerde Zayıf Akım Altyapısının Rolü",
        "text": "Güvenlik, haberleşme, izleme, erişim kontrol ve network altyapılarının kesintisiz operasyon için önemi."
      }
    ],
    "cta": "Sektörünüz için doğru altyapıyı birlikte planlayalım"
  }
};
