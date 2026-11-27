/**
 * Alt çözüm sayfalarının içeriği: www.akya.net/cozumler/[aile]/[alt] sayfalarından
 * birebir (2026-11-25 taraması). Anahtar "aile/alt". Verimet canlıda farklı
 * şablonda; aynı yapıya eşlendi (labels ile bölüm adları korunur).
 */

export type SolutionDetail = {
  lead: string;
  def: { title: string | null; paragraphs: string[] };
  scope: { title: string | null; items: { title: string; text: string }[] };
  deliverables: { title: string | null; items: string[] };
  uses: { title: string | null; items: string[] };
  integrations: { title: string | null; items: string[] };
  /** Bölüm etiketleri canlıdakinden farklıysa */
  labels?: { deliverables?: string; scope?: string };
};

export const solutionDetails: Record<string, SolutionDetail> = {
  "basinc-testleri/basinc-ve-hava-akisi-izleme": {
    "lead": "Soğuk ve sıcak koridorlar ile kontrollü hacimlerde basınç farkının izlenmesi. Sensör verilerinin SCADA, DCIM ve raporlama sistemlerine aktarılması.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Soğuk ve sıcak koridorlar ile kontrollü hacimlerde basınç farkının izlenmesi. Sensör verilerinin SCADA, DCIM ve raporlama sistemlerine aktarılması.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Basınç Sensörleri",
          "text": "Soğuk ve sıcak koridorlar ile kontrollü hacimlerde basınç farkının izlenmesi"
        },
        {
          "title": "Hava Akışı",
          "text": "Sensör verilerinin SCADA, DCIM ve raporlama sistemlerine aktarılması"
        },
        {
          "title": "Trend Takibi",
          "text": "Alarm eşikleri, sapmalar ve uzun dönem trendlerinin analiz edilmesi"
        },
        {
          "title": "Raporlama",
          "text": "Ölçüm sonuçlarının operasyonel iyileştirme önerilerine dönüştürülmesi"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "Basınç sensörleri",
        "Hava akış sensörleri",
        "DCIM",
        "SCADA",
        "BMS",
        "Raporlama"
      ]
    }
  },
  "basinc-testleri/containment-performans-raporlama": {
    "lead": "Containment yapısının hava yönetimi açısından değerlendirilmesi. Basınç, sıcaklık ve hava akışı ölçümlerinin birlikte yorumlanması.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Containment yapısının hava yönetimi açısından değerlendirilmesi. Basınç, sıcaklık ve hava akışı ölçümlerinin birlikte yorumlanması.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Ölçüm Planı",
          "text": "Containment yapısının hava yönetimi açısından değerlendirilmesi"
        },
        {
          "title": "Saha Testi",
          "text": "Basınç, sıcaklık ve hava akışı ölçümlerinin birlikte yorumlanması"
        },
        {
          "title": "Veri Analizi",
          "text": "Yönetim ve teknik ekipler için raporlama çıktılarının hazırlanması"
        },
        {
          "title": "İyileştirme",
          "text": "Enerji verimliliği ve soğutma performansı için iyileştirme önerileri"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "Basınç sensörleri",
        "Hava akış sensörleri",
        "DCIM",
        "SCADA",
        "BMS",
        "Raporlama"
      ]
    }
  },
  "dcim-yazilimlari/andon-ekran-yonetim-sistemi": {
    "lead": "Üretim, tesis ve teknik operasyon alanlarında anlık durum ekranları. Alarm, uyarı, arıza ve performans bilgilerinin merkezi yayınlanması.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Üretim, tesis ve teknik operasyon alanlarında anlık durum ekranları. Alarm, uyarı, arıza ve performans bilgilerinin merkezi yayınlanması.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Saha Ekranları",
          "text": "Üretim, tesis ve teknik operasyon alanlarında anlık durum ekranları"
        },
        {
          "title": "Alarm Panelleri",
          "text": "Alarm, uyarı, arıza ve performans bilgilerinin merkezi yayınlanması"
        },
        {
          "title": "Performans Verisi",
          "text": "DCIM, SCADA ve raporlama yazılımlarıyla entegre kullanım"
        },
        {
          "title": "Operasyonel İletişim",
          "text": "Operasyon ekipleri için görünürlük ve hızlı aksiyon desteği"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "DCIM",
        "SCADA",
        "BMS",
        "Modbus",
        "MQTT",
        "SNMP",
        "ERP"
      ]
    }
  },
  "dcim-yazilimlari/bulut-tabanli-izleme": {
    "lead": "Farklı tesislerden gelen operasyon verilerinin tek merkezde toplanması. Yetkili kullanıcılar için güvenli web tabanlı izleme ekranları.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Farklı tesislerden gelen operasyon verilerinin tek merkezde toplanması. Yetkili kullanıcılar için güvenli web tabanlı izleme ekranları.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Bulut Mimarisi",
          "text": "Farklı tesislerden gelen operasyon verilerinin tek merkezde toplanması"
        },
        {
          "title": "Uzaktan Erişim",
          "text": "Yetkili kullanıcılar için güvenli web tabanlı izleme ekranları"
        },
        {
          "title": "Veri Güvenliği",
          "text": "Veri saklama, yedekleme ve raporlama kurgularının oluşturulması"
        },
        {
          "title": "Çoklu Lokasyon",
          "text": "Saha, merkez ve yönetim ekiplerinin ortak ve güncel veriye erişmesi"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "DCIM",
        "SCADA",
        "BMS",
        "Modbus",
        "MQTT",
        "SNMP",
        "ERP"
      ]
    }
  },
  "dcim-yazilimlari/buyuk-veri-analizi": {
    "lead": "Enerji, çevre, erişim, üretim ve operasyon verilerinin ortak modelde birleştirilmesi. Kapasite, verimlilik ve sürdürülebilirlik trendlerinin izlenmesi.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Enerji, çevre, erişim, üretim ve operasyon verilerinin ortak modelde birleştirilmesi. Kapasite, verimlilik ve sürdürülebilirlik trendlerinin izlenmesi.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Veri Toplama",
          "text": "Enerji, çevre, erişim, üretim ve operasyon verilerinin ortak modelde birleştirilmesi"
        },
        {
          "title": "Veri Modelleme",
          "text": "Kapasite, verimlilik ve sürdürülebilirlik trendlerinin izlenmesi"
        },
        {
          "title": "Anomali Analizi",
          "text": "Anomali, sapma ve risk göstergelerinin erken aşamada belirlenmesi"
        },
        {
          "title": "Karar Desteği",
          "text": "Yönetim kararları için sade, anlaşılır ve karşılaştırılabilir raporlar"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "DCIM",
        "SCADA",
        "BMS",
        "Modbus",
        "MQTT",
        "SNMP",
        "ERP"
      ]
    }
  },
  "dcim-yazilimlari/hmi-arayuzleri": {
    "lead": "Makine, pano, veri merkezi ve tesis sistemleri için sade kontrol ekranlarının tasarlanması. Yetkili kullanıcı girişi, RFID, kartlı erişim ve şifreli kullanım senaryoları.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Makine, pano, veri merkezi ve tesis sistemleri için sade kontrol ekranlarının tasarlanması. Yetkili kullanıcı girişi, RFID, kartlı erişim ve şifreli kullanım senaryoları.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Arayüz Tasarımı",
          "text": "Makine, pano, veri merkezi ve tesis sistemleri için sade kontrol ekranlarının tasarlanması"
        },
        {
          "title": "Kullanıcı Rolleri",
          "text": "Yetkili kullanıcı girişi, RFID, kartlı erişim ve şifreli kullanım senaryoları"
        },
        {
          "title": "Gerçek Zamanlı Veri",
          "text": "Gerçek zamanlı uyarılar, durum panelleri ve animasyonlu proses izleme"
        },
        {
          "title": "Mobil Kullanım",
          "text": "Mevcut SCADA, DCIM ve otomasyon altyapısına uyarlanabilir arayüz yapısı"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "DCIM",
        "SCADA",
        "BMS",
        "Modbus",
        "MQTT",
        "SNMP",
        "ERP"
      ]
    }
  },
  "dcim-yazilimlari/mom-uretim-operasyon-yonetimi": {
    "lead": "Endüstriyel tesis operasyonlarının merkezi ve gerçek zamanlı izlenmesi. Makine, personel, üretim ve kalite verilerinin ilişkilendirilmesi.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Endüstriyel tesis operasyonlarının merkezi ve gerçek zamanlı izlenmesi. Makine, personel, üretim ve kalite verilerinin ilişkilendirilmesi.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Operasyon İzleme",
          "text": "Endüstriyel tesis operasyonlarının merkezi ve gerçek zamanlı izlenmesi"
        },
        {
          "title": "Üretim Performansı",
          "text": "Makine, personel, üretim ve kalite verilerinin ilişkilendirilmesi"
        },
        {
          "title": "İş Emri Takibi",
          "text": "İş emirleri ve üretim süreçlerinin ölçülebilir hale getirilmesi"
        },
        {
          "title": "Verimlilik Raporları",
          "text": "POE ve sürdürülebilirlik analizleriyle birlikte kullanılabilir altyapı"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "DCIM",
        "SCADA",
        "BMS",
        "Modbus",
        "MQTT",
        "SNMP",
        "ERP"
      ]
    }
  },
  "dcim-yazilimlari/mrp-malzeme-ihtiyac-planlama": {
    "lead": "Bakım ve işletme süreçleri için kritik malzemelerin ihtiyaca göre planlanması. Minimum stok, kritik stok, talep ve sipariş akışlarının izlenmesi.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Bakım ve işletme süreçleri için kritik malzemelerin ihtiyaca göre planlanması. Minimum stok, kritik stok, talep ve sipariş akışlarının izlenmesi.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Malzeme Planlama",
          "text": "Bakım ve işletme süreçleri için kritik malzemelerin ihtiyaca göre planlanması"
        },
        {
          "title": "Stok Dengesi",
          "text": "Minimum stok, kritik stok, talep ve sipariş akışlarının izlenmesi"
        },
        {
          "title": "Yedek Parça",
          "text": "Veri merkezi, zayıf akım ve endüstriyel tesis malzeme yönetimi"
        },
        {
          "title": "Operasyon Sürekliliği",
          "text": "ERP ve stok takip yazılımlarıyla birlikte çalışabilen veri yapısı"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "DCIM",
        "SCADA",
        "BMS",
        "Modbus",
        "MQTT",
        "SNMP",
        "ERP"
      ]
    }
  },
  "dcim-yazilimlari/raporlama-yazilimi": {
    "lead": "Enerji tüketimi, alarm geçmişi, çevresel koşullar ve ekipman performansı raporları. Günlük, haftalık, aylık ve proje bazlı çıktı üretimi.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Enerji tüketimi, alarm geçmişi, çevresel koşullar ve ekipman performansı raporları. Günlük, haftalık, aylık ve proje bazlı çıktı üretimi.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Rapor Şablonları",
          "text": "Enerji tüketimi, alarm geçmişi, çevresel koşullar ve ekipman performansı raporları"
        },
        {
          "title": "Periyodik Raporlama",
          "text": "Günlük, haftalık, aylık ve proje bazlı çıktı üretimi"
        },
        {
          "title": "Performans Göstergeleri",
          "text": "PDF ve Excel çıktıları ile yönetim dashboardlarının hazırlanması"
        },
        {
          "title": "Dashboard",
          "text": "Karar destek süreçleri için ölçülebilir ve izlenebilir veri akışı"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "DCIM",
        "SCADA",
        "BMS",
        "Modbus",
        "MQTT",
        "SNMP",
        "ERP"
      ]
    }
  },
  "dcim-yazilimlari/sap-erp-entegrasyonu": {
    "lead": "DCIM, stok, bakım ve üretim verilerinin ERP sistemleriyle ilişkilendirilmesi. Malzeme, ekipman, varlık ve iş emri verilerinin eşleştirilmesi.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "DCIM, stok, bakım ve üretim verilerinin ERP sistemleriyle ilişkilendirilmesi. Malzeme, ekipman, varlık ve iş emri verilerinin eşleştirilmesi.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "ERP Bağlantıları",
          "text": "DCIM, stok, bakım ve üretim verilerinin ERP sistemleriyle ilişkilendirilmesi"
        },
        {
          "title": "Veri Senkronizasyonu",
          "text": "Malzeme, ekipman, varlık ve iş emri verilerinin eşleştirilmesi"
        },
        {
          "title": "Varlık ve Stok",
          "text": "Manuel veri girişini ve tekrar eden operasyonları azaltan entegrasyon yapısı"
        },
        {
          "title": "Kurumsal Raporlama",
          "text": "Kurumsal raporlama, bütçe ve maliyet takibine veri desteği"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "DCIM",
        "SCADA",
        "BMS",
        "Modbus",
        "MQTT",
        "SNMP",
        "ERP"
      ]
    }
  },
  "dcim-yazilimlari/scada-entegrasyonu": {
    "lead": "Enerji, sıcaklık, nem, basınç ve ekipman durum verilerinin merkezi izlenmesi. Modbus TCP/IP, Modbus RTU, MQTT ve SNMP haberleşme kurgularının desteklenmesi.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Enerji, sıcaklık, nem, basınç ve ekipman durum verilerinin merkezi izlenmesi. Modbus TCP/IP, Modbus RTU, MQTT ve SNMP haberleşme kurgularının desteklenmesi.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Merkezi İzleme",
          "text": "Enerji, sıcaklık, nem, basınç ve ekipman durum verilerinin merkezi izlenmesi"
        },
        {
          "title": "Alarm Yönetimi",
          "text": "Modbus TCP/IP, Modbus RTU, MQTT ve SNMP haberleşme kurgularının desteklenmesi"
        },
        {
          "title": "Cihaz Entegrasyonu",
          "text": "Operatör ekranları, alarm akışları, raporlar ve geçmiş veri analizlerinin oluşturulması"
        },
        {
          "title": "Trend Analizi",
          "text": "Veri merkezi ve kritik altyapı senaryolarına uygun ölçeklenebilir mimari"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "DCIM",
        "SCADA",
        "BMS",
        "Modbus",
        "MQTT",
        "SNMP",
        "ERP"
      ]
    }
  },
  "dcim-yazilimlari/stok-takip-yazilimi": {
    "lead": "Veri merkezi, zayıf akım ve saha ekipmanlarının dijital envanterle izlenmesi. Barkod ve RFID teknolojileriyle hızlı kayıt ve doğrulama.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Veri merkezi, zayıf akım ve saha ekipmanlarının dijital envanterle izlenmesi. Barkod ve RFID teknolojileriyle hızlı kayıt ve doğrulama.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Stok Kartları",
          "text": "Veri merkezi, zayıf akım ve saha ekipmanlarının dijital envanterle izlenmesi"
        },
        {
          "title": "Barkod ve RFID",
          "text": "Barkod ve RFID teknolojileriyle hızlı kayıt ve doğrulama"
        },
        {
          "title": "Lokasyon Yönetimi",
          "text": "Depo, saha, proje ve sorumlu bazlı stok ayrımı"
        },
        {
          "title": "Raporlama",
          "text": "MRP ve ERP entegrasyonuna hazır izlenebilir altyapı"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "DCIM",
        "SCADA",
        "BMS",
        "Modbus",
        "MQTT",
        "SNMP",
        "ERP"
      ]
    }
  },
  "karbon-analizi/enerji-ve-tuketim-izleme": {
    "lead": "Enerji ve kaynak tüketimlerinin merkezi olarak izlenmesi. Aşırı tüketim, sapma ve verimsizlik noktalarının belirlenmesi.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Enerji ve kaynak tüketimlerinin merkezi olarak izlenmesi. Aşırı tüketim, sapma ve verimsizlik noktalarının belirlenmesi.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Sayaç Verileri",
          "text": "Enerji ve kaynak tüketimlerinin merkezi olarak izlenmesi"
        },
        {
          "title": "Tüketim Trendleri",
          "text": "Aşırı tüketim, sapma ve verimsizlik noktalarının belirlenmesi"
        },
        {
          "title": "Anomali Tespiti",
          "text": "Karbon analizi ve işletme maliyeti raporlarına veri oluşturulması"
        },
        {
          "title": "Raporlama",
          "text": "SCADA, DCIM ve raporlama yazılımlarıyla bütünleşik çalışma"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Endüstriyel tesisler",
        "Kritik altyapılar",
        "Kampüsler ve ticari yapılar",
        "Sürdürülebilirlik raporlama süreçleri"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "Enerji sayaçları",
        "DCIM",
        "SCADA",
        "BMS",
        "ERP",
        "Dashboard",
        "Raporlama"
      ]
    }
  },
  "karbon-analizi/karbon-raporlama-ve-veri-analitigi": {
    "lead": "Tesis tüketim verilerinden izlenebilir karbon performans veri seti oluşturulması. Raporlama yazılımı ve dashboardlar üzerinden periyodik takip.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Tesis tüketim verilerinden izlenebilir karbon performans veri seti oluşturulması. Raporlama yazılımı ve dashboardlar üzerinden periyodik takip.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Veri Toplama",
          "text": "Tesis tüketim verilerinden izlenebilir karbon performans veri seti oluşturulması"
        },
        {
          "title": "Emisyon Göstergeleri",
          "text": "Raporlama yazılımı ve dashboardlar üzerinden periyodik takip"
        },
        {
          "title": "Dashboard",
          "text": "Enerji verimliliği ve sürdürülebilirlik hedefleri için ölçülebilir çıktı"
        },
        {
          "title": "İyileştirme Takibi",
          "text": "Proje kapsamına uygun danışmanlık ve standart uyum değerlendirmesi"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Endüstriyel tesisler",
        "Kritik altyapılar",
        "Kampüsler ve ticari yapılar",
        "Sürdürülebilirlik raporlama süreçleri"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "Enerji sayaçları",
        "DCIM",
        "SCADA",
        "BMS",
        "ERP",
        "Dashboard",
        "Raporlama"
      ]
    }
  },
  "poe-analizleri/auto-scale": {
    "lead": "Operasyonel ölçüm verilerinin otomatik ve dijital olarak kaydedilmesi. Stok, üretim, sevkiyat veya kalite süreçlerinde kullanım.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Operasyonel ölçüm verilerinin otomatik ve dijital olarak kaydedilmesi. Stok, üretim, sevkiyat veya kalite süreçlerinde kullanım.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Otomatik Ölçüm",
          "text": "Operasyonel ölçüm verilerinin otomatik ve dijital olarak kaydedilmesi"
        },
        {
          "title": "Veri Toplama",
          "text": "Stok, üretim, sevkiyat veya kalite süreçlerinde kullanım"
        },
        {
          "title": "Raporlama",
          "text": "ERP, stok takip ve raporlama sistemleriyle entegrasyon"
        },
        {
          "title": "Süreç Entegrasyonu",
          "text": "Süreç doğruluğu ve verimlilik analizleri için güvenilir veri üretimi"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Ofisler ve kampüsler",
        "Endüstriyel tesisler",
        "Teknoloji operasyon alanları",
        "Kullanım sonrası performans değerlendirmeleri"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "PoE",
        "RFID",
        "Barkod",
        "ERP",
        "MOM",
        "SCADA",
        "Raporlama"
      ]
    }
  },
  "poe-analizleri/barkod-ve-stok-takip-cozumleri": {
    "lead": "Malzeme, ekipman ve demirbaş hareketlerinin kayıt altına alınması. Stok takip yazılımı ve ERP sistemleriyle entegrasyon.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Malzeme, ekipman ve demirbaş hareketlerinin kayıt altına alınması. Stok takip yazılımı ve ERP sistemleriyle entegrasyon.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Barkod Altyapısı",
          "text": "Malzeme, ekipman ve demirbaş hareketlerinin kayıt altına alınması"
        },
        {
          "title": "Varlık Takibi",
          "text": "Stok takip yazılımı ve ERP sistemleriyle entegrasyon"
        },
        {
          "title": "Depo ve Saha",
          "text": "Alan ve kaynak kullanım analizlerine güvenilir veri oluşturulması"
        },
        {
          "title": "Raporlama",
          "text": "Operasyonel izlenebilirlik ve kayıt doğruluğunun artırılması"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Ofisler ve kampüsler",
        "Endüstriyel tesisler",
        "Teknoloji operasyon alanları",
        "Kullanım sonrası performans değerlendirmeleri"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "PoE",
        "RFID",
        "Barkod",
        "ERP",
        "MOM",
        "SCADA",
        "Raporlama"
      ]
    }
  },
  "poe-analizleri/egitim-kitleri-cozumleri": {
    "lead": "Otomasyon, sensör, yazılım ve izleme sistemleri için eğitim altyapıları. Personel yetkinliğini artırmaya yönelik uygulamalı senaryolar.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Otomasyon, sensör, yazılım ve izleme sistemleri için eğitim altyapıları. Personel yetkinliğini artırmaya yönelik uygulamalı senaryolar.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Uygulamalı Eğitim",
          "text": "Otomasyon, sensör, yazılım ve izleme sistemleri için eğitim altyapıları"
        },
        {
          "title": "Teknik Senaryolar",
          "text": "Personel yetkinliğini artırmaya yönelik uygulamalı senaryolar"
        },
        {
          "title": "Prototip ve Demo",
          "text": "Yeni sistemlerin devreye alınması öncesinde test ortamı"
        },
        {
          "title": "Kullanıcı Yetkinliği",
          "text": "POE sonuçlarına göre kullanıcı eğitim ihtiyacının desteklenmesi"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Ofisler ve kampüsler",
        "Endüstriyel tesisler",
        "Teknoloji operasyon alanları",
        "Kullanım sonrası performans değerlendirmeleri"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "PoE",
        "RFID",
        "Barkod",
        "ERP",
        "MOM",
        "SCADA",
        "Raporlama"
      ]
    }
  },
  "poe-analizleri/model-fabrika": {
    "lead": "Yeni teknolojilerin gerçekçi bir operasyon ortamında denenmesi. Personel eğitimi ve süreç doğrulama amaçlı pilot uygulamalar.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Yeni teknolojilerin gerçekçi bir operasyon ortamında denenmesi. Personel eğitimi ve süreç doğrulama amaçlı pilot uygulamalar.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Eğitim Alanı",
          "text": "Yeni teknolojilerin gerçekçi bir operasyon ortamında denenmesi"
        },
        {
          "title": "Pilot Süreç",
          "text": "Personel eğitimi ve süreç doğrulama amaçlı pilot uygulamalar"
        },
        {
          "title": "Dijital Dönüşüm",
          "text": "Verimlilik, kalite ve dijitalleşme kazanımlarının ölçülmesi"
        },
        {
          "title": "Performans Ölçümü",
          "text": "POE ve operasyonel iyileştirme çalışmalarına veri desteği"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Ofisler ve kampüsler",
        "Endüstriyel tesisler",
        "Teknoloji operasyon alanları",
        "Kullanım sonrası performans değerlendirmeleri"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "PoE",
        "RFID",
        "Barkod",
        "ERP",
        "MOM",
        "SCADA",
        "Raporlama"
      ]
    }
  },
  "poe-analizleri/personel-isyeri-verimliligi-cozumleri": {
    "lead": "İşyeri verimliliğinin ölçüm ve raporlama ile değerlendirilmesi. Personel, süreç, alan ve ekipman kullanım verilerinin ilişkilendirilmesi.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "İşyeri verimliliğinin ölçüm ve raporlama ile değerlendirilmesi. Personel, süreç, alan ve ekipman kullanım verilerinin ilişkilendirilmesi.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Mevcut Durum",
          "text": "İşyeri verimliliğinin ölçüm ve raporlama ile değerlendirilmesi"
        },
        {
          "title": "Süreç Verileri",
          "text": "Personel, süreç, alan ve ekipman kullanım verilerinin ilişkilendirilmesi"
        },
        {
          "title": "Alan Kullanımı",
          "text": "Kullanıcı deneyimi ve operasyon verimliliği çıktılarının oluşturulması"
        },
        {
          "title": "İyileştirme",
          "text": "Sürdürülebilir iyileştirme için periyodik takip yaklaşımı"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Ofisler ve kampüsler",
        "Endüstriyel tesisler",
        "Teknoloji operasyon alanları",
        "Kullanım sonrası performans değerlendirmeleri"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "PoE",
        "RFID",
        "Barkod",
        "ERP",
        "MOM",
        "SCADA",
        "Raporlama"
      ]
    }
  },
  "poe-analizleri/robotik-montaj-sistemleri": {
    "lead": "Endüstriyel tesislerde robotik montaj ve otomasyon senaryoları. Üretim performansı, süre, kalite ve kapasite verilerinin değerlendirilmesi.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Endüstriyel tesislerde robotik montaj ve otomasyon senaryoları. Üretim performansı, süre, kalite ve kapasite verilerinin değerlendirilmesi.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Robotik Süreç",
          "text": "Endüstriyel tesislerde robotik montaj ve otomasyon senaryoları"
        },
        {
          "title": "Otomasyon",
          "text": "Üretim performansı, süre, kalite ve kapasite verilerinin değerlendirilmesi"
        },
        {
          "title": "Verimlilik Ölçümü",
          "text": "MOM, SCADA ve raporlama sistemleriyle entegrasyon yaklaşımı"
        },
        {
          "title": "Güvenlik",
          "text": "Kullanıcı, proses ve alan etkisinin birlikte analiz edilmesi"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Ofisler ve kampüsler",
        "Endüstriyel tesisler",
        "Teknoloji operasyon alanları",
        "Kullanım sonrası performans değerlendirmeleri"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "PoE",
        "RFID",
        "Barkod",
        "ERP",
        "MOM",
        "SCADA",
        "Raporlama"
      ]
    }
  },
  "su-analizi/atik-su-aritma-simulasyon-yazilimi": {
    "lead": "Arıtma proseslerinin fiziksel ve kimyasal davranışlarının dijital modellenmesi. Farklı işletme senaryolarının gerçek tesis riski olmadan test edilmesi.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Arıtma proseslerinin fiziksel ve kimyasal davranışlarının dijital modellenmesi. Farklı işletme senaryolarının gerçek tesis riski olmadan test edilmesi.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Süreç Simülasyonu",
          "text": "Arıtma proseslerinin fiziksel ve kimyasal davranışlarının dijital modellenmesi"
        },
        {
          "title": "Senaryo Testleri",
          "text": "Farklı işletme senaryolarının gerçek tesis riski olmadan test edilmesi"
        },
        {
          "title": "Kaynak Optimizasyonu",
          "text": "Enerji ve kimyasal tüketiminin ölçülebilir biçimde optimize edilmesi"
        },
        {
          "title": "Operatör Eğitimi",
          "text": "Grafik arayüzler ve detaylı raporlarla kontrol ve eğitim desteği"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Endüstriyel tesisler",
        "Kritik altyapılar",
        "Kampüsler ve ticari yapılar",
        "Sürdürülebilirlik raporlama süreçleri"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "Su sayaçları",
        "SCADA",
        "BMS",
        "Sensörler",
        "Simülasyon",
        "Dashboard",
        "Raporlama"
      ]
    }
  },
  "su-analizi/su-tuketimi-ve-performans-raporlama": {
    "lead": "Sayaç, proses ve saha verilerinin raporlanabilir hale getirilmesi. Tüketim, kayıp, verimlilik ve çevresel performans değerlendirmesi.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Sayaç, proses ve saha verilerinin raporlanabilir hale getirilmesi. Tüketim, kayıp, verimlilik ve çevresel performans değerlendirmesi.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Su Verisi",
          "text": "Sayaç, proses ve saha verilerinin raporlanabilir hale getirilmesi"
        },
        {
          "title": "Tüketim Trendleri",
          "text": "Tüketim, kayıp, verimlilik ve çevresel performans değerlendirmesi"
        },
        {
          "title": "Performans Göstergeleri",
          "text": "Karbon ve sürdürülebilirlik raporlarıyla birlikte kullanılabilir çıktı"
        },
        {
          "title": "İyileştirme Raporu",
          "text": "Tesis, kampüs ve kritik altyapılar için iyileştirme yol haritası"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Endüstriyel tesisler",
        "Kritik altyapılar",
        "Kampüsler ve ticari yapılar",
        "Sürdürülebilirlik raporlama süreçleri"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "Su sayaçları",
        "SCADA",
        "BMS",
        "Sensörler",
        "Simülasyon",
        "Dashboard",
        "Raporlama"
      ]
    }
  },
  "termal-testler/2d-goruntu-isleme": {
    "lead": "Kamera görüntülerinden boyut, konum, renk ve yüzey bilgisi çıkarılması. Kalite kontrol, saha gözlemi ve teknik analiz senaryoları.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Kamera görüntülerinden boyut, konum, renk ve yüzey bilgisi çıkarılması. Kalite kontrol, saha gözlemi ve teknik analiz senaryoları.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "2D Analiz",
          "text": "Kamera görüntülerinden boyut, konum, renk ve yüzey bilgisi çıkarılması"
        },
        {
          "title": "Ölçüm",
          "text": "Kalite kontrol, saha gözlemi ve teknik analiz senaryoları"
        },
        {
          "title": "Yüzey Kontrolü",
          "text": "Hata, eksik parça veya değişimlerin otomatik tespiti"
        },
        {
          "title": "Veri Çıktıları",
          "text": "Karşılaştırılabilir ve raporlanabilir görsel analiz çıktıları"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "Termal kamera",
        "Endüstriyel kamera",
        "SCADA",
        "MOM",
        "Sensörler",
        "Raporlama"
      ]
    }
  },
  "termal-testler/3d-goruntu-isleme": {
    "lead": "3D kamera veya sensör verileriyle nesne ve yüzey analizi. Boyutsal kontrol, hacim ölçümü ve konum doğrulama.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "3D kamera veya sensör verileriyle nesne ve yüzey analizi. Boyutsal kontrol, hacim ölçümü ve konum doğrulama.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "3D Veri Toplama",
          "text": "3D kamera veya sensör verileriyle nesne ve yüzey analizi"
        },
        {
          "title": "Derinlik Analizi",
          "text": "Boyutsal kontrol, hacim ölçümü ve konum doğrulama"
        },
        {
          "title": "Form ve Hacim",
          "text": "Robotik, kalite kontrol ve endüstriyel izleme senaryoları"
        },
        {
          "title": "Endüstriyel Kullanım",
          "text": "Görsel raporlama ve teknik veri kaydı"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "Termal kamera",
        "Endüstriyel kamera",
        "SCADA",
        "MOM",
        "Sensörler",
        "Raporlama"
      ]
    }
  },
  "termal-testler/boyut-renk-ve-doku-analizi": {
    "lead": "Ürün veya ekipman yüzeyinde renk ve doku değişimlerinin tespiti. Boyut ve geometri kontrol süreçlerinin kamera verisiyle desteklenmesi.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Ürün veya ekipman yüzeyinde renk ve doku değişimlerinin tespiti. Boyut ve geometri kontrol süreçlerinin kamera verisiyle desteklenmesi.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Boyutsal Kontrol",
          "text": "Ürün veya ekipman yüzeyinde renk ve doku değişimlerinin tespiti"
        },
        {
          "title": "Renk Analizi",
          "text": "Boyut ve geometri kontrol süreçlerinin kamera verisiyle desteklenmesi"
        },
        {
          "title": "Doku Analizi",
          "text": "Termal analizlerde yüzey özellikleriyle korelasyon kurulması"
        },
        {
          "title": "Kalite Raporu",
          "text": "Endüstriyel kalite kontrol için ölçülebilir çıktı oluşturulması"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "Termal kamera",
        "Endüstriyel kamera",
        "SCADA",
        "MOM",
        "Sensörler",
        "Raporlama"
      ]
    }
  },
  "termal-testler/endustriyel-goruntu-isleme-cozumleri": {
    "lead": "Makine, üretim hattı ve tesis ekipmanlarının görsel analizi. Kalite, güvenlik ve bakım süreçleri için kamera verisinin kullanılması.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Makine, üretim hattı ve tesis ekipmanlarının görsel analizi. Kalite, güvenlik ve bakım süreçleri için kamera verisinin kullanılması.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Kamera Altyapısı",
          "text": "Makine, üretim hattı ve tesis ekipmanlarının görsel analizi"
        },
        {
          "title": "Analiz Algoritmaları",
          "text": "Kalite, güvenlik ve bakım süreçleri için kamera verisinin kullanılması"
        },
        {
          "title": "Süreç Entegrasyonu",
          "text": "SCADA, MOM ve raporlama yazılımlarıyla entegre edilebilir yapı"
        },
        {
          "title": "Raporlama",
          "text": "Saha ihtiyacına göre proje bazlı özel çözüm geliştirme"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "Termal kamera",
        "Endüstriyel kamera",
        "SCADA",
        "MOM",
        "Sensörler",
        "Raporlama"
      ]
    }
  },
  "termal-testler/goruntu-isleme-kameralari": {
    "lead": "Termal, optik veya endüstriyel kameraların kullanım amacına göre seçilmesi. Aydınlatma, açı, mesafe ve çözünürlük parametrelerinin değerlendirilmesi.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Termal, optik veya endüstriyel kameraların kullanım amacına göre seçilmesi. Aydınlatma, açı, mesafe ve çözünürlük parametrelerinin değerlendirilmesi.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Kamera Seçimi",
          "text": "Termal, optik veya endüstriyel kameraların kullanım amacına göre seçilmesi"
        },
        {
          "title": "Lens ve Aydınlatma",
          "text": "Aydınlatma, açı, mesafe ve çözünürlük parametrelerinin değerlendirilmesi"
        },
        {
          "title": "Veri Aktarımı",
          "text": "Analiz yazılımları ve raporlama sistemleriyle veri akışı"
        },
        {
          "title": "Saha Yerleşimi",
          "text": "Test ve kalite kontrol senaryoları için doğru kamera yerleşimi"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "Termal kamera",
        "Endüstriyel kamera",
        "SCADA",
        "MOM",
        "Sensörler",
        "Raporlama"
      ]
    }
  },
  "termal-testler/goruntu-isleme": {
    "lead": "Termal veya endüstriyel kamera görüntülerinin teknik olarak analiz edilmesi. Sıcak nokta, yüzey farkı, renk, doku ve alan değişimlerinin incelenmesi.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Termal veya endüstriyel kamera görüntülerinin teknik olarak analiz edilmesi. Sıcak nokta, yüzey farkı, renk, doku ve alan değişimlerinin incelenmesi.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Görüntü Toplama",
          "text": "Termal veya endüstriyel kamera görüntülerinin teknik olarak analiz edilmesi"
        },
        {
          "title": "Veri İşleme",
          "text": "Sıcak nokta, yüzey farkı, renk, doku ve alan değişimlerinin incelenmesi"
        },
        {
          "title": "Anomali Tespiti",
          "text": "Test sonuçlarının anlaşılır görsel raporlarla sunulması"
        },
        {
          "title": "Raporlama",
          "text": "Endüstriyel kalite ve tesis performans analizlerine veri desteği"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "Termal kamera",
        "Endüstriyel kamera",
        "SCADA",
        "MOM",
        "Sensörler",
        "Raporlama"
      ]
    }
  },
  "termal-testler/goruntu-kalite-kontrol": {
    "lead": "Ürün, ekipman veya yüzeylerde görsel kalite değerlendirmesi. Termal ve optik görüntüleme senaryolarının birlikte kurgulanması.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Ürün, ekipman veya yüzeylerde görsel kalite değerlendirmesi. Termal ve optik görüntüleme senaryolarının birlikte kurgulanması.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Kamera Yerleşimi",
          "text": "Ürün, ekipman veya yüzeylerde görsel kalite değerlendirmesi"
        },
        {
          "title": "Kalite Parametreleri",
          "text": "Termal ve optik görüntüleme senaryolarının birlikte kurgulanması"
        },
        {
          "title": "Hata Tespiti",
          "text": "Endüstriyel tesislerde kalite ve bakım süreçlerinin desteklenmesi"
        },
        {
          "title": "Raporlama",
          "text": "Veriye dayalı hata sınıflandırma ve karşılaştırmalı raporlama"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "Termal kamera",
        "Endüstriyel kamera",
        "SCADA",
        "MOM",
        "Sensörler",
        "Raporlama"
      ]
    }
  },
  "termal-testler/uyarlanabilir-goruntu-isleme-cozumleri": {
    "lead": "Farklı üretim, tesis ve analiz ihtiyaçlarına göre özel çözüm geliştirme. Kamera, sensör, yazılım ve raporlama bileşenlerinin birlikte tasarlanması.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Farklı üretim, tesis ve analiz ihtiyaçlarına göre özel çözüm geliştirme. Kamera, sensör, yazılım ve raporlama bileşenlerinin birlikte tasarlanması.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "İhtiyaç Analizi",
          "text": "Farklı üretim, tesis ve analiz ihtiyaçlarına göre özel çözüm geliştirme"
        },
        {
          "title": "Özel Algoritma",
          "text": "Kamera, sensör, yazılım ve raporlama bileşenlerinin birlikte tasarlanması"
        },
        {
          "title": "Saha Adaptasyonu",
          "text": "Mevcut tesis altyapısına adapte edilebilir uygulama yaklaşımı"
        },
        {
          "title": "Sistem Entegrasyonu",
          "text": "Pilot uygulama, saha doğrulama ve performans iyileştirme"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "Termal kamera",
        "Endüstriyel kamera",
        "SCADA",
        "MOM",
        "Sensörler",
        "Raporlama"
      ]
    }
  },
  "veri-merkezi/bakim-operasyon-periyodik-kontrol": {
    "lead": "Veri merkezi altyapılarının güvenilir çalışması için bakım, kontrol ve operasyon süreçlerini planlıyoruz.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Veri merkezi altyapısının düzenli kontrolü, arıza müdahalesi, bakım planları ve operasyon sürekliliği.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Bakım Planı",
          "text": "Periyodik bakım ve kontrol planlamasının yapılması"
        },
        {
          "title": "Arıza Müdahale",
          "text": "Arıza müdahale ve servis süreçlerinin oluşturulması"
        },
        {
          "title": "Ekipman Kontrolü",
          "text": "UPS, PDU, klima, sensör ve kablolamanın kontrol edilmesi"
        },
        {
          "title": "Operasyon Kayıtları",
          "text": "Operasyon kayıtları ve raporlama sisteminin kurulması"
        },
        {
          "title": "Sürekli İyileştirme",
          "text": "Sürekli iyileştirme önerilerinin hazırlanması"
        }
      ]
    },
    "deliverables": {
      "title": "Projeyi izlenebilir ve uygulanabilir hale getiren dokümanlar",
      "items": [
        "Bakım planı ve kontrol listeleri",
        "Servis ve arıza kayıt formatı",
        "Periyodik kontrol raporu",
        "İyileştirme ve risk aksiyon listesi"
      ]
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "DCIM",
        "SCADA",
        "BMS",
        "Modbus",
        "BACnet",
        "MQTT",
        "SNMP"
      ]
    }
  },
  "veri-merkezi/enerji-altyapisi": {
    "lead": "Veri merkezlerinde güvenilir enerji dağıtımı için ölçeklenebilir ve izlenebilir güç altyapısı tasarımı.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Trafo, ana dağıtım, tali panolar, UPS beslemeleri, PDU hatları ve kritik yükler için enerji dağıtım mimarisi.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Ana Dağıtım",
          "text": "Ana enerji dağıtım mimarisinin oluşturulması"
        },
        {
          "title": "Besleme Senaryoları",
          "text": "Pano, kablo güzergahı ve besleme senaryolarının planlanması"
        },
        {
          "title": "A/B Besleme",
          "text": "Kritik yükler için A/B besleme yaklaşımının kurulması"
        },
        {
          "title": "Enerji İzleme",
          "text": "Enerji ölçüm, izleme ve raporlama altyapısının tasarlanması"
        },
        {
          "title": "Erişilebilir Tasarım",
          "text": "Bakım ve genişleme için erişilebilir tasarım geliştirilmesi"
        }
      ]
    },
    "deliverables": {
      "title": "Projeyi izlenebilir ve uygulanabilir hale getiren dokümanlar",
      "items": [
        "Tek hat ve dağıtım prensipleri",
        "Pano ve besleme kapsam dokümanı",
        "Kritik yük sınıflandırması",
        "Enerji izleme entegrasyon notları"
      ]
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "DCIM",
        "SCADA",
        "BMS",
        "Modbus",
        "BACnet",
        "MQTT",
        "SNMP"
      ]
    }
  },
  "veri-merkezi/enerji-verimliligi-pue-optimizasyonu": {
    "lead": "Veri merkezlerinde enerji tüketimini görünür hale getiriyor, verimlilik ve kapasite kullanımını iyileştiriyoruz.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Enerji tüketimi, soğutma verimliliği, kapasite kullanımı ve operasyonel maliyetlerin optimize edilmesi.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Tüketim Analizi",
          "text": "Enerji tüketim ve yük dağılım analizinin yapılması"
        },
        {
          "title": "Soğutma Verimi",
          "text": "Soğutma verimliliğinin değerlendirilmesi"
        },
        {
          "title": "PUE Yaklaşımı",
          "text": "PUE yaklaşımı ve iyileştirme fırsatlarının belirlenmesi"
        },
        {
          "title": "Kapasite İzleme",
          "text": "Kapasite kullanımının izlenmesi"
        },
        {
          "title": "Maliyet Optimizasyonu",
          "text": "Operasyonel maliyet optimizasyon önerilerinin hazırlanması"
        }
      ]
    },
    "deliverables": {
      "title": "Projeyi izlenebilir ve uygulanabilir hale getiren dokümanlar",
      "items": [
        "Enerji verimliliği analiz raporu",
        "PUE iyileştirme önerileri",
        "Tüketim ve trend dashboard kapsamı",
        "Önceliklendirilmiş aksiyon listesi"
      ]
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "DCIM",
        "SCADA",
        "BMS",
        "Modbus",
        "BACnet",
        "MQTT",
        "SNMP"
      ]
    }
  },
  "veri-merkezi/fiber-cat6-kablolama-altyapisi": {
    "lead": "Veri merkezlerinde düzenli, izlenebilir ve ölçeklenebilir network kablolama altyapıları kuruyoruz.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Server, switch, patch panel, core switch, network omurgası, fiber optik ve bakır kablolama topolojisi.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Kablo Güzergahları",
          "text": "Fiber optik ve bakır kablolama güzergahlarının planlanması"
        },
        {
          "title": "Patch Planı",
          "text": "Patch panel ve core switch bağlantı planının hazırlanması"
        },
        {
          "title": "Bağlantı Topolojisi",
          "text": "Sunucular arası bağlantı topolojisinin oluşturulması"
        },
        {
          "title": "Etiketleme",
          "text": "Etiketleme ve kablo yönetimi standardının kurulması"
        },
        {
          "title": "Test ve Teslim",
          "text": "Test, ölçüm ve teslim dokümantasyonunun hazırlanması"
        }
      ]
    },
    "deliverables": {
      "title": "Projeyi izlenebilir ve uygulanabilir hale getiren dokümanlar",
      "items": [
        "Fiber ve Cat6 bağlantı matrisi",
        "Kablo güzergah ve patch planı",
        "Etiketleme standardı önerisi",
        "Test ve ölçüm rapor formatı"
      ]
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "DCIM",
        "SCADA",
        "BMS",
        "Modbus",
        "BACnet",
        "MQTT",
        "SNMP"
      ]
    }
  },
  "veri-merkezi/fiziksel-guvenlik-erisim-kontrolu": {
    "lead": "Veri salonu ve teknik hacimlerde yetkisiz erişim riskini azaltan entegre güvenlik çözümleri sunuyoruz.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Kartlı geçiş, biyometrik erişim, CCTV, kapı sensörleri, yetkilendirme ve kayıt altına alma sistemleri.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Geçiş Sistemleri",
          "text": "Kartlı ve biyometrik geçiş sistemlerinin kurulması"
        },
        {
          "title": "CCTV",
          "text": "CCTV ve olay kayıt altyapısının planlanması"
        },
        {
          "title": "Kapı Güvenliği",
          "text": "Kapı sensörü ve yetkilendirme senaryolarının hazırlanması"
        },
        {
          "title": "Erişim Kayıtları",
          "text": "Ziyaretçi ve personel erişim kayıtlarının yönetilmesi"
        },
        {
          "title": "Entegrasyon",
          "text": "Güvenlik sistemi entegrasyonlarının gerçekleştirilmesi"
        }
      ]
    },
    "deliverables": {
      "title": "Projeyi izlenebilir ve uygulanabilir hale getiren dokümanlar",
      "items": [
        "Erişim kontrol senaryosu",
        "CCTV ve güvenlik kapsam planı",
        "Yetkilendirme ve kayıt matrisi",
        "Entegrasyon notları"
      ]
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "DCIM",
        "SCADA",
        "BMS",
        "Modbus",
        "BACnet",
        "MQTT",
        "SNMP"
      ]
    }
  },
  "veri-merkezi/hava-akisi-containment-cozumleri": {
    "lead": "Veri merkezlerinde doğru hava akışıyla soğutma performansını artırıyor, enerji kaybını azaltıyoruz.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Sıcak/soğuk koridor, containment, hava kaçakları, basınç farkları ve sıcak nokta risklerinin yönetimi.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Koridor Ayrımı",
          "text": "Sıcak ve soğuk koridor ayrımının planlanması"
        },
        {
          "title": "Containment",
          "text": "Containment tasarım ve performansının değerlendirilmesi"
        },
        {
          "title": "Kaçak Tespiti",
          "text": "Hava kaçak noktalarının tespit edilmesi"
        },
        {
          "title": "Basınç ve Debi",
          "text": "Basınç farkı ve hava debisi yaklaşımının kurulması"
        },
        {
          "title": "Termal Doğrulama",
          "text": "Performansın termal testlerle doğrulanması"
        }
      ]
    },
    "deliverables": {
      "title": "Projeyi izlenebilir ve uygulanabilir hale getiren dokümanlar",
      "items": [
        "Hava akışı iyileştirme notu",
        "Containment kapsam önerisi",
        "Sıcak nokta ve kaçak hava tespit çıktısı",
        "Ölçüm ve raporlama formatı"
      ]
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "DCIM",
        "SCADA",
        "BMS",
        "Modbus",
        "BACnet",
        "MQTT",
        "SNMP"
      ]
    }
  },
  "veri-merkezi/jenerator-yedek-guc-altyapisi": {
    "lead": "Veri merkezlerinde enerji sürekliliği için şebeke dışı çalışma ve yedek güç senaryolarını tasarlıyoruz.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Şebeke kesintilerine karşı jeneratör, transfer panosu, yakıt sistemi ve yedek güç senaryolarının planlanması.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Jeneratör Kapasitesi",
          "text": "Jeneratör kapasite ve çalışma senaryosunun belirlenmesi"
        },
        {
          "title": "Transfer Sistemi",
          "text": "ATS ve transfer sistemi prensiplerinin planlanması"
        },
        {
          "title": "Yakıt Sürekliliği",
          "text": "Yakıt ve operasyon sürekliliği yaklaşımının oluşturulması"
        },
        {
          "title": "Test Prosedürleri",
          "text": "Yedek güç test prosedürlerinin hazırlanması"
        },
        {
          "title": "UPS Koordinasyonu",
          "text": "UPS ve jeneratör koordinasyonunun sağlanması"
        }
      ]
    },
    "deliverables": {
      "title": "Projeyi izlenebilir ve uygulanabilir hale getiren dokümanlar",
      "items": [
        "Yedek güç konsept tasarımı",
        "Transfer senaryosu ve test planı",
        "Yakıt ve süreklilik kapsam notu",
        "Bakım ve periyodik kontrol önerileri"
      ]
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "DCIM",
        "SCADA",
        "BMS",
        "Modbus",
        "BACnet",
        "MQTT",
        "SNMP"
      ]
    }
  },
  "veri-merkezi/network-sistem-odasi-altyapisi": {
    "lead": "Ağ altyapısını, sistem odası düzenini ve veri akışını operasyonel süreklilik hedefiyle yapılandırıyoruz.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Switch, router, firewall, kabin içi bağlantılar, ağ omurgası ve sistem odası düzeninin planlanması.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Ağ Mimarisi",
          "text": "Core ve access switch mimarisinin planlanması"
        },
        {
          "title": "Güvenlik Cihazları",
          "text": "Firewall, router ve güvenlik cihazlarının yerleştirilmesi"
        },
        {
          "title": "Kabin Bağlantıları",
          "text": "Kabin içi bağlantı düzeninin oluşturulması"
        },
        {
          "title": "Ortam İhtiyaçları",
          "text": "Sistem odası enerji ve soğutma ihtiyaçlarının belirlenmesi"
        },
        {
          "title": "Dokümantasyon",
          "text": "Dokümantasyon ve etiketleme yapısının kurulması"
        }
      ]
    },
    "deliverables": {
      "title": "Projeyi izlenebilir ve uygulanabilir hale getiren dokümanlar",
      "items": [
        "Network altyapı kapsam notu",
        "Rack ve switch bağlantı haritası",
        "Sistem odası düzen önerisi",
        "Etiketleme ve envanter formatı"
      ]
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "DCIM",
        "SCADA",
        "BMS",
        "Modbus",
        "BACnet",
        "MQTT",
        "SNMP"
      ]
    }
  },
  "veri-merkezi/rack-kabinet-pdu-altyapisi": {
    "lead": "Rack seviyesinde güç, kablolama, erişim ve izleme ihtiyaçlarını bütünleşik bir altyapı olarak ele alıyoruz.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Rack yerleşimi, kabinet güç dağıtımı, A/B besleme mimarisi, akıllı PDU ve yük dengeleme çözümleri.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Rack Yerleşimi",
          "text": "Rack ve kabinet yerleşim prensiplerinin belirlenmesi"
        },
        {
          "title": "PDU ve Besleme",
          "text": "PDU seçimi ve A/B besleme dağılımının planlanması"
        },
        {
          "title": "Kablo Yönetimi",
          "text": "Kabin içi enerji ve kablo yönetiminin düzenlenmesi"
        },
        {
          "title": "Yük Dengeleme",
          "text": "Yük dengeleme ve kapasite planlamasının yapılması"
        },
        {
          "title": "Akıllı İzleme",
          "text": "Akıllı PDU izleme entegrasyonunun kurulması"
        }
      ]
    },
    "deliverables": {
      "title": "Projeyi izlenebilir ve uygulanabilir hale getiren dokümanlar",
      "items": [
        "Rack yerleşim ve bağlantı matrisi",
        "PDU ve besleme planı",
        "Kabin içi kablo yönetim notları",
        "Yük ve kritik devre dağılım raporu"
      ]
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "DCIM",
        "SCADA",
        "BMS",
        "Modbus",
        "BACnet",
        "MQTT",
        "SNMP"
      ]
    }
  },
  "veri-merkezi/test-devreye-alma-commissioning": {
    "lead": "Teslim öncesinde sistemlerin gerçek çalışma koşullarına uygunluğunu test ediyor ve doğruluyoruz.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Enerji, soğutma, kablolama, izleme, alarm ve operasyon senaryolarının sahada test edilmesi.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Enerji Testleri",
          "text": "Enerji ve UPS testlerinin gerçekleştirilmesi"
        },
        {
          "title": "Termal Doğrulama",
          "text": "Soğutma ve hava akışının doğrulanması"
        },
        {
          "title": "Kablolama Testi",
          "text": "Fiber ve Cat6 testleri ile etiket kontrolünün yapılması"
        },
        {
          "title": "Alarm Testleri",
          "text": "Alarm, sensör ve izleme testlerinin yürütülmesi"
        },
        {
          "title": "Final Kabul",
          "text": "Final kabul ve raporlama sürecinin tamamlanması"
        }
      ]
    },
    "deliverables": {
      "title": "Projeyi izlenebilir ve uygulanabilir hale getiren dokümanlar",
      "items": [
        "Commissioning test planı",
        "Kontrol listeleri ve test kayıtları",
        "Eksik ve uygunsuzluk takip listesi",
        "Final kabul raporu"
      ]
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "DCIM",
        "SCADA",
        "BMS",
        "Modbus",
        "BACnet",
        "MQTT",
        "SNMP"
      ]
    }
  },
  "veri-merkezi/topraklama-parafudr-sistemleri": {
    "lead": "Kritik elektronik ekipmanları gerilim darbeleri, kaçak akımlar ve topraklama risklerine karşı koruyoruz.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Ekipman güvenliği için topraklama, eşpotansiyel bağlantı, SPD/parafudr ve kaçak akım koruma altyapısı.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Topraklama",
          "text": "Topraklama ve eşpotansiyel bağlantı yaklaşımının kurulması"
        },
        {
          "title": "SPD Kademeleri",
          "text": "SPD ve parafudr koruma kademelerinin belirlenmesi"
        },
        {
          "title": "Ekipman Koruma",
          "text": "Pano ve ekipman koruma prensiplerinin uygulanması"
        },
        {
          "title": "Ölçüm",
          "text": "Ölçüm ve uygunluk kontrolünün gerçekleştirilmesi"
        },
        {
          "title": "Periyodik Kontrol",
          "text": "Bakım ve periyodik kontrol önerilerinin hazırlanması"
        }
      ]
    },
    "deliverables": {
      "title": "Projeyi izlenebilir ve uygulanabilir hale getiren dokümanlar",
      "items": [
        "Topraklama kapsam notu",
        "SPD ve parafudr yerleşim önerisi",
        "Ölçüm ve kontrol rapor formatı",
        "Risk ve iyileştirme önerileri"
      ]
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "DCIM",
        "SCADA",
        "BMS",
        "Modbus",
        "BACnet",
        "MQTT",
        "SNMP"
      ]
    }
  },
  "veri-merkezi/ups-ve-kesintisiz-guc-sistemleri": {
    "lead": "Kesintisiz operasyon hedefiyle UPS sistemlerini yük profili, büyüme ve bakım senaryolarına göre kurguluyoruz.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Kritik yüklerin sürekliliği için UPS mimarisi, bypass senaryoları, yedeklilik ve enerji sürekliliği yaklaşımı.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "UPS Kapasitesi",
          "text": "UPS kapasite ve yedeklilik yaklaşımının belirlenmesi"
        },
        {
          "title": "Bypass Kurgusu",
          "text": "A/B besleme ve bypass kurgusunun oluşturulması"
        },
        {
          "title": "Kritik Yükler",
          "text": "Kritik yüklerin sınıflandırılması"
        },
        {
          "title": "Bakım Sürekliliği",
          "text": "Bakım anında süreklilik senaryolarının planlanması"
        },
        {
          "title": "İzleme",
          "text": "UPS izleme ve alarm entegrasyonunun kurulması"
        }
      ]
    },
    "deliverables": {
      "title": "Projeyi izlenebilir ve uygulanabilir hale getiren dokümanlar",
      "items": [
        "UPS mimari tasarım notu",
        "Yedeklilik ve bypass senaryosu",
        "Kritik yük besleme matrisi",
        "Alarm ve izleme entegrasyon listesi"
      ]
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "DCIM",
        "SCADA",
        "BMS",
        "Modbus",
        "BACnet",
        "MQTT",
        "SNMP"
      ]
    }
  },
  "veri-merkezi/veri-merkezi-insaasi": {
    "lead": "Kritik dijital altyapılar için planlı, ölçeklenebilir ve sürdürülebilir veri merkezi inşa süreçleri.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Veri salonu, teknik hacimler, enerji odaları, rack alanları ve büyüme hedeflerine uygun uçtan uca veri merkezi kurulum süreci.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Alan Planlama",
          "text": "Veri salonu ve teknik hacimlerin ihtiyaçlara göre planlanması"
        },
        {
          "title": "Rack Koordinasyonu",
          "text": "Rack yerleşimi, enerji ve soğutma alan koordinasyonunun yapılması"
        },
        {
          "title": "Disiplin Yönetimi",
          "text": "Mekanik, elektrik ve zayıf akım disiplinlerinin birlikte ele alınması"
        },
        {
          "title": "Devreye Alma",
          "text": "Uygulama, devreye alma ve teslim dokümantasyonunun yürütülmesi"
        },
        {
          "title": "Büyüme Planı",
          "text": "Gelecekteki kapasite artışına uygun altyapı yaklaşımının kurulması"
        }
      ]
    },
    "deliverables": {
      "title": "Projeyi izlenebilir ve uygulanabilir hale getiren dokümanlar",
      "items": [
        "Yerleşim ve disiplin koordinasyon çıktıları",
        "Enerji, soğutma ve kablolama kapsam notları",
        "Devreye alma kontrol listeleri",
        "As-built ve teslim doküman yapısı"
      ]
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "DCIM",
        "SCADA",
        "BMS",
        "Modbus",
        "BACnet",
        "MQTT",
        "SNMP"
      ]
    }
  },
  "veri-merkezi/veri-merkezi-izleme-alarm-yonetimi": {
    "lead": "Kritik altyapı verilerini görünür hale getirerek olaylara hızlı müdahale ve güvenilir operasyon sağlıyoruz.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Sıcaklık, nem, kaçak, kapı, enerji, UPS, PDU ve klima verilerinin merkezi olarak izlenmesi.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "İzleme Noktaları",
          "text": "Çevresel sensör ve enerji izleme noktalarının belirlenmesi"
        },
        {
          "title": "Ekipman Alarmları",
          "text": "UPS, PDU ve klima alarm entegrasyonunun kurulması"
        },
        {
          "title": "Olay Takibi",
          "text": "Kapı, kaçak ve güvenlik olaylarının takip edilmesi"
        },
        {
          "title": "Bildirimler",
          "text": "Alarm önceliklendirme ve bildirim senaryolarının hazırlanması"
        },
        {
          "title": "Dashboard",
          "text": "Dashboard ve raporlama altyapısının oluşturulması"
        }
      ]
    },
    "deliverables": {
      "title": "Projeyi izlenebilir ve uygulanabilir hale getiren dokümanlar",
      "items": [
        "İzleme noktaları listesi",
        "Alarm matrisi",
        "Dashboard kapsam notu",
        "Bildirim ve raporlama senaryosu"
      ]
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "DCIM",
        "SCADA",
        "BMS",
        "Modbus",
        "BACnet",
        "MQTT",
        "SNMP"
      ]
    }
  },
  "veri-merkezi/veri-merkezi-kapasite-artirimi-modernizasyon": {
    "lead": "Çalışan veri merkezlerinde kapasiteyi artırırken süreklilik, güvenlik ve operasyon risklerini birlikte yönetiyoruz.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Mevcut veri merkezlerinde yeni rack, sunucu, enerji, soğutma ve kablolama ihtiyaçlarının mevcut yapıya entegre edilmesi.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Mevcut Durum",
          "text": "Mevcut altyapının kapasite ve risk analizinin yapılması"
        },
        {
          "title": "Yeni Kapasite",
          "text": "Yeni sunucu, rack, PDU ve kablolama ihtiyaçlarının planlanması"
        },
        {
          "title": "Termal Etki",
          "text": "Soğutma kapasitesi ve hava akışı etkisinin değerlendirilmesi"
        },
        {
          "title": "Enerji Revizyonu",
          "text": "Enerji altyapısı ve yedeklilik senaryolarının güncellenmesi"
        },
        {
          "title": "Fazlı Uygulama",
          "text": "Kesinti riskini azaltan fazlı uygulama yaklaşımının hazırlanması"
        }
      ]
    },
    "deliverables": {
      "title": "Projeyi izlenebilir ve uygulanabilir hale getiren dokümanlar",
      "items": [
        "Mevcut durum analiz notu",
        "Kapasite artırım uygulama planı",
        "Enerji ve soğutma etki değerlendirmesi",
        "Kablolama ve rack yerleşim revizyonları"
      ]
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "DCIM",
        "SCADA",
        "BMS",
        "Modbus",
        "BACnet",
        "MQTT",
        "SNMP"
      ]
    }
  },
  "veri-merkezi/veri-merkezi-otomasyon-cozumleri": {
    "lead": "Mekanik, elektrik, güvenlik ve çevresel sistemleri otomasyon altyapısı ile merkezi ve izlenebilir hale getiriyoruz.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "BMS, SCADA, sensör verileri, alarm senaryoları ve teknik sistemlerin merkezi kontrol altyapısı.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "BMS ve SCADA",
          "text": "BMS ve SCADA entegrasyon yaklaşımının oluşturulması"
        },
        {
          "title": "Saha Ekipmanları",
          "text": "Saha sensörleri ve kontrol ekipmanlarının bağlanması"
        },
        {
          "title": "Alarm Senaryoları",
          "text": "Alarm, senaryo ve otomatik bildirim mantığının kurulması"
        },
        {
          "title": "Veri Toplama",
          "text": "Veri toplama ve raporlama altyapısının hazırlanması"
        },
        {
          "title": "Operatör Arayüzü",
          "text": "Operasyonel arayüz ve kullanıcı yetkilendirmesinin tasarlanması"
        }
      ]
    },
    "deliverables": {
      "title": "Projeyi izlenebilir ve uygulanabilir hale getiren dokümanlar",
      "items": [
        "Otomasyon mimari notu",
        "Sistem entegrasyon listesi",
        "Alarm ve senaryo matrisi",
        "Operatör ekranı kapsam önerisi"
      ]
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "DCIM",
        "SCADA",
        "BMS",
        "Modbus",
        "BACnet",
        "MQTT",
        "SNMP"
      ]
    }
  },
  "veri-merkezi/veri-merkezi-sogutma-sistemleri": {
    "lead": "Kritik yüklerin termal güvenliği için soğutma kapasitesini, hava akışını ve operasyon koşullarını birlikte planlıyoruz.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Chiller, CRAC/CRAH, in-row cooling, fan-coil, hassas klima ve soğutma kapasitesi planlaması.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Isı Yükü",
          "text": "Mevcut ve hedef ısı yükünün değerlendirilmesi"
        },
        {
          "title": "Soğutma Seçenekleri",
          "text": "Hassas klima, CRAC, CRAH ve in-row seçeneklerinin karşılaştırılması"
        },
        {
          "title": "Yedeklilik",
          "text": "Soğutma yedekliliği ve kapasite planlamasının yapılması"
        },
        {
          "title": "Sıcak Nokta",
          "text": "Sıcak nokta risklerinin azaltılması"
        },
        {
          "title": "Alarm Entegrasyonu",
          "text": "Soğutma izleme ve alarm entegrasyonunun kurulması"
        }
      ]
    },
    "deliverables": {
      "title": "Projeyi izlenebilir ve uygulanabilir hale getiren dokümanlar",
      "items": [
        "Soğutma kapasite değerlendirmesi",
        "Cihaz yerleşim ve hava akışı notları",
        "Sıcak nokta risk raporu",
        "İzleme noktaları önerisi"
      ]
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "DCIM",
        "SCADA",
        "BMS",
        "Modbus",
        "BACnet",
        "MQTT",
        "SNMP"
      ]
    }
  },
  "veri-merkezi/verimet": {
    "lead": "Veri merkezleri için kabinet bazlı güç dağıtımı, enerji izleme ve operasyonel görünürlük sağlayan PDU ürün ailesi.",
    "def": {
      "title": "Rack seviyesinde görünür güç dağıtımı",
      "paragraphs": [
        "Verimet, veri merkezi operasyonlarında rack seviyesinde güç dağıtımı, yük takibi ve enerji izleme ihtiyaçlarına yönelik konumlanan PDU ürün grubudur. AKYA Group'un veri merkezi mühendisliği, enerji altyapısı ve izleme yaklaşımıyla birlikte değerlendirilir.",
        "Veri merkezlerinde PDU sistemleri yalnızca enerji dağıtan pasif ekipmanlar değildir. Kabinet bazlı yüklerin izlenmesi, enerji tüketiminin değerlendirilmesi, kapasite planlaması ve alarm yönetimi gibi operasyonel ihtiyaçların da parçasıdır."
      ]
    },
    "scope": {
      "title": "Proje ihtiyacına göre şekillenen PDU kategorileri",
      "items": [
        {
          "title": "Rack PDU",
          "text": "Kabinet içinde güvenli ve düzenli güç dağıtımı için kullanılan temel PDU yaklaşımı."
        },
        {
          "title": "Akıllı PDU",
          "text": "Enerji verilerini izleme, alarm üretme ve raporlama altyapılarına veri sağlama kabiliyeti olan PDU yaklaşımı."
        },
        {
          "title": "Ölçümlü PDU",
          "text": "Rack veya hat seviyesinde güç tüketimi görünürlüğü sağlayan ölçüm odaklı PDU yaklaşımı."
        },
        {
          "title": "İzlemeli PDU",
          "text": "Enerji, çevresel sensör veya alarm verilerinin merkezi izleme sistemlerine aktarılmasına uygun yapı."
        },
        {
          "title": "Proje Bazlı PDU Çözümleri",
          "text": "Veri merkezi kapasite, kabinet, kablolama ve işletme ihtiyaçlarına göre şekillendirilen PDU çözümleri."
        }
      ]
    },
    "deliverables": {
      "title": "Enerjiyi ölçülebilir operasyon verisine dönüştüren yapı",
      "items": [
        "Kabinet seviyesinde enerji dağıtımı ve yük görünürlüğü",
        "Rack bazlı güç tüketimi takibi",
        "Alarm ve olay yönetimi senaryolarına uygun yapı",
        "DCIM, BMS veya SCADA sistemleriyle entegrasyona uygun yaklaşım",
        "Veri merkezi kapasite planlaması ve operasyon raporlamasına destek",
        "Bakım, arıza müdahale ve periyodik kontrol süreçleri için izlenebilirlik"
      ]
    },
    "uses": {
      "title": null,
      "items": []
    },
    "integrations": {
      "title": "Güç dağıtım verisini merkezi sistemlere taşıyın",
      "items": [
        "DCIM",
        "BMS",
        "SCADA",
        "SNMP",
        "Modbus TCP/IP",
        "Enerji izleme",
        "Alarm yönetimi",
        "Raporlama"
      ]
    },
    "labels": {
      "deliverables": "Temel yetenekler",
      "scope": "Ürün ailesi"
    }
  },
  "veri-merkezi/yangin-algilama-sondurme-sistemleri": {
    "lead": "Kritik ekipmanları ve operasyon sürekliliğini korumak için veri merkezlerine uygun yangın güvenliği yaklaşımı.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Yangın algılama, gazlı söndürme, erken duman algılama, alarm entegrasyonu ve acil durum senaryoları.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Erken Uyarı",
          "text": "Yangın algılama ve erken uyarı prensiplerinin belirlenmesi"
        },
        {
          "title": "Gazlı Söndürme",
          "text": "Gazlı söndürme ve teknik hacim ihtiyaçlarının planlanması"
        },
        {
          "title": "Alarm Entegrasyonu",
          "text": "Alarm ve otomasyon entegrasyonunun kurulması"
        },
        {
          "title": "Acil Durum",
          "text": "Acil durum senaryolarının hazırlanması"
        },
        {
          "title": "Periyodik Kontrol",
          "text": "Test ve periyodik kontrol yaklaşımının oluşturulması"
        }
      ]
    },
    "deliverables": {
      "title": "Projeyi izlenebilir ve uygulanabilir hale getiren dokümanlar",
      "items": [
        "Yangın güvenliği kapsam notu",
        "Algılama ve söndürme entegrasyon listesi",
        "Acil durum senaryo matrisi",
        "Test ve bakım kontrol listesi"
      ]
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Veri merkezleri",
        "Kritik teknik hacimler",
        "Endüstriyel tesisler",
        "Kurumsal kampüsler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "DCIM",
        "SCADA",
        "BMS",
        "Modbus",
        "BACnet",
        "MQTT",
        "SNMP"
      ]
    }
  },
  "zayif-akim-sistemleri/biyometrik-avuc-ici-damar-okuma": {
    "lead": "Kritik oda, laboratuvar ve veri merkezi girişlerinde biyometrik doğrulama. Kart veya şifreye ek olarak çok faktörlü güvenlik kurgusu.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Kritik oda, laboratuvar ve veri merkezi girişlerinde biyometrik doğrulama. Kart veya şifreye ek olarak çok faktörlü güvenlik kurgusu.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Avuç İçi Doğrulama",
          "text": "Kritik oda, laboratuvar ve veri merkezi girişlerinde biyometrik doğrulama"
        },
        {
          "title": "Yüksek Güvenlik",
          "text": "Kart veya şifreye ek olarak çok faktörlü güvenlik kurgusu"
        },
        {
          "title": "Sistem Entegrasyonu",
          "text": "PDKS ve erişim kontrol altyapısıyla entegre yetki yönetimi"
        },
        {
          "title": "Raporlama",
          "text": "Personel geçiş geçmişi ve denetim kayıtlarının raporlanması"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Kamu ve kritik altyapılar",
        "Veri merkezleri",
        "Akıllı binalar",
        "Kampüs ve endüstriyel tesisler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "PDKS",
        "CCTV",
        "RFID",
        "Biyometri",
        "Turnike",
        "BMS",
        "Alarm sistemleri"
      ]
    }
  },
  "zayif-akim-sistemleri/biyometrik-yuz-tanima-sistemi": {
    "lead": "Temassız personel doğrulama ve kritik alan erişiminin yönetilmesi. Turnike, kapı ve güvenlik yazılımı altyapılarıyla entegrasyon.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Temassız personel doğrulama ve kritik alan erişiminin yönetilmesi. Turnike, kapı ve güvenlik yazılımı altyapılarıyla entegrasyon.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Yüz Tanıma",
          "text": "Temassız personel doğrulama ve kritik alan erişiminin yönetilmesi"
        },
        {
          "title": "Yetkili Geçiş",
          "text": "Turnike, kapı ve güvenlik yazılımı altyapılarıyla entegrasyon"
        },
        {
          "title": "Kayıt ve Rapor",
          "text": "Giriş ve çıkış loglarının merkezi olarak izlenmesi"
        },
        {
          "title": "Güvenlik",
          "text": "KVKK ve proje güvenlik gereksinimlerine göre veri yönetimi yaklaşımı"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Kamu ve kritik altyapılar",
        "Veri merkezleri",
        "Akıllı binalar",
        "Kampüs ve endüstriyel tesisler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "PDKS",
        "CCTV",
        "RFID",
        "Biyometri",
        "Turnike",
        "BMS",
        "Alarm sistemleri"
      ]
    }
  },
  "zayif-akim-sistemleri/elektromekanik-kilit-sistemleri": {
    "lead": "Teknik oda, veri merkezi, ofis ve kritik alan kapıları için kilit altyapısı. Kartlı geçiş, biyometrik okuyucu ve kontrol paneli entegrasyonu.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Teknik oda, veri merkezi, ofis ve kritik alan kapıları için kilit altyapısı. Kartlı geçiş, biyometrik okuyucu ve kontrol paneli entegrasyonu.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Kilit Tipleri",
          "text": "Teknik oda, veri merkezi, ofis ve kritik alan kapıları için kilit altyapısı"
        },
        {
          "title": "Kapı Kontrolü",
          "text": "Kartlı geçiş, biyometrik okuyucu ve kontrol paneli entegrasyonu"
        },
        {
          "title": "Acil Durum",
          "text": "Yangın, acil çıkış, fail-safe ve fail-secure senaryoları"
        },
        {
          "title": "Erişim Entegrasyonu",
          "text": "Geçiş kayıtları ile kapı durumunun merkezi izlenmesi"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Kamu ve kritik altyapılar",
        "Veri merkezleri",
        "Akıllı binalar",
        "Kampüs ve endüstriyel tesisler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "PDKS",
        "CCTV",
        "RFID",
        "Biyometri",
        "Turnike",
        "BMS",
        "Alarm sistemleri"
      ]
    }
  },
  "zayif-akim-sistemleri/kartli-gecis-sistemleri": {
    "lead": "Ofis, veri merkezi, teknik oda ve kritik alanlarda yetkilendirilmiş erişim. Mifare kart, okuyucu, kontrol paneli, turnike ve kilit entegrasyonu.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Ofis, veri merkezi, teknik oda ve kritik alanlarda yetkilendirilmiş erişim. Mifare kart, okuyucu, kontrol paneli, turnike ve kilit entegrasyonu.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Kart ve Okuyucu",
          "text": "Ofis, veri merkezi, teknik oda ve kritik alanlarda yetkilendirilmiş erişim"
        },
        {
          "title": "Kapı Kontrolü",
          "text": "Mifare kart, okuyucu, kontrol paneli, turnike ve kilit entegrasyonu"
        },
        {
          "title": "Yetki Seviyeleri",
          "text": "Personel, zaman ve alan bazlı erişim kurallarının uygulanması"
        },
        {
          "title": "Geçiş Raporları",
          "text": "PDKS ve güvenlik yazılımları üzerinden merkezi geçiş raporları"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Kamu ve kritik altyapılar",
        "Veri merkezleri",
        "Akıllı binalar",
        "Kampüs ve endüstriyel tesisler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "PDKS",
        "CCTV",
        "RFID",
        "Biyometri",
        "Turnike",
        "BMS",
        "Alarm sistemleri"
      ]
    }
  },
  "zayif-akim-sistemleri/ogs-otomatik-arac-gecis-sistemleri": {
    "lead": "Otopark, kampüs, tesis ve lojistik girişlerinde araç geçiş yönetimi. RFID, plaka tanıma veya kartlı araç geçiş senaryoları.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Otopark, kampüs, tesis ve lojistik girişlerinde araç geçiş yönetimi. RFID, plaka tanıma veya kartlı araç geçiş senaryoları.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Araç Tanıma",
          "text": "Otopark, kampüs, tesis ve lojistik girişlerinde araç geçiş yönetimi"
        },
        {
          "title": "Bariyer Entegrasyonu",
          "text": "RFID, plaka tanıma veya kartlı araç geçiş senaryoları"
        },
        {
          "title": "Yetkilendirme",
          "text": "Bariyer, loop dedektör, kamera ve yazılım entegrasyonu"
        },
        {
          "title": "Geçiş Raporları",
          "text": "Ziyaretçi ve personel araç hareketlerinin raporlanması"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Kamu ve kritik altyapılar",
        "Veri merkezleri",
        "Akıllı binalar",
        "Kampüs ve endüstriyel tesisler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "PDKS",
        "CCTV",
        "RFID",
        "Biyometri",
        "Turnike",
        "BMS",
        "Alarm sistemleri"
      ]
    }
  },
  "zayif-akim-sistemleri/parmak-izi-okuma-sistemi": {
    "lead": "Personel devam kontrolü ve kritik alan girişlerinde kimlik doğrulama. Kartlı sistemlere ek güvenlik katmanı oluşturulması.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Personel devam kontrolü ve kritik alan girişlerinde kimlik doğrulama. Kartlı sistemlere ek güvenlik katmanı oluşturulması.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Parmak İzi Terminali",
          "text": "Personel devam kontrolü ve kritik alan girişlerinde kimlik doğrulama"
        },
        {
          "title": "Personel Doğrulama",
          "text": "Kartlı sistemlere ek güvenlik katmanı oluşturulması"
        },
        {
          "title": "Geçiş Kayıtları",
          "text": "Kapı, turnike ve merkezi yönetim yazılımı entegrasyonu"
        },
        {
          "title": "PDKS Entegrasyonu",
          "text": "Kullanıcı, yetki ve geçiş kayıtlarının tek merkezden yönetimi"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Kamu ve kritik altyapılar",
        "Veri merkezleri",
        "Akıllı binalar",
        "Kampüs ve endüstriyel tesisler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "PDKS",
        "CCTV",
        "RFID",
        "Biyometri",
        "Turnike",
        "BMS",
        "Alarm sistemleri"
      ]
    }
  },
  "zayif-akim-sistemleri/pdks-personel-devam-kontrol-sistemi": {
    "lead": "Kartlı, biyometrik veya karma erişim senaryolarıyla personel hareketlerinin izlenmesi. Vardiya, zaman ve alan bazlı yetkilendirme kurallarının yönetilmesi.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Kartlı, biyometrik veya karma erişim senaryolarıyla personel hareketlerinin izlenmesi. Vardiya, zaman ve alan bazlı yetkilendirme kurallarının yönetilmesi.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Giriş Çıkış",
          "text": "Kartlı, biyometrik veya karma erişim senaryolarıyla personel hareketlerinin izlenmesi"
        },
        {
          "title": "Yetkilendirme",
          "text": "Vardiya, zaman ve alan bazlı yetkilendirme kurallarının yönetilmesi"
        },
        {
          "title": "Raporlama",
          "text": "Turnike, kapı, kilit ve okuyucu altyapılarıyla bütünleşik çalışma"
        },
        {
          "title": "Entegrasyon",
          "text": "Güvenlik ve insan kaynakları süreçlerine uygun merkezi raporlama"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Kamu ve kritik altyapılar",
        "Veri merkezleri",
        "Akıllı binalar",
        "Kampüs ve endüstriyel tesisler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "PDKS",
        "CCTV",
        "RFID",
        "Biyometri",
        "Turnike",
        "BMS",
        "Alarm sistemleri"
      ]
    }
  },
  "zayif-akim-sistemleri/personel-giris-takip-sistemi": {
    "lead": "Personel giriş çıkış logları ve alan bazlı yetkilendirme. Ziyaretçi ve taşeron süreçlerinin kayıt altına alınması.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Personel giriş çıkış logları ve alan bazlı yetkilendirme. Ziyaretçi ve taşeron süreçlerinin kayıt altına alınması.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Giriş Kayıtları",
          "text": "Personel giriş çıkış logları ve alan bazlı yetkilendirme"
        },
        {
          "title": "Ziyaretçi Yönetimi",
          "text": "Ziyaretçi ve taşeron süreçlerinin kayıt altına alınması"
        },
        {
          "title": "Yetkilendirme",
          "text": "Kartlı, biyometrik ve turnike sistemleriyle entegrasyon"
        },
        {
          "title": "Raporlama",
          "text": "Güvenlik raporları ve denetim kayıtlarının oluşturulması"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Kamu ve kritik altyapılar",
        "Veri merkezleri",
        "Akıllı binalar",
        "Kampüs ve endüstriyel tesisler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "PDKS",
        "CCTV",
        "RFID",
        "Biyometri",
        "Turnike",
        "BMS",
        "Alarm sistemleri"
      ]
    }
  },
  "zayif-akim-sistemleri/personel-konum-takip-sistemi": {
    "lead": "Kritik tesislerde personel varlığı ve konum bilgisinin izlenmesi. Acil durum, güvenli alan ve operasyonel verimlilik senaryoları.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Kritik tesislerde personel varlığı ve konum bilgisinin izlenmesi. Acil durum, güvenli alan ve operasyonel verimlilik senaryoları.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Konum Verisi",
          "text": "Kritik tesislerde personel varlığı ve konum bilgisinin izlenmesi"
        },
        {
          "title": "Alan Bazlı İzleme",
          "text": "Acil durum, güvenli alan ve operasyonel verimlilik senaryoları"
        },
        {
          "title": "Güvenlik",
          "text": "RFID, beacon veya sahaya uygun teknolojilerle ölçeklenebilir kurgu"
        },
        {
          "title": "Raporlama",
          "text": "POE analizleriyle birlikte alan kullanımının değerlendirilmesi"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Kamu ve kritik altyapılar",
        "Veri merkezleri",
        "Akıllı binalar",
        "Kampüs ve endüstriyel tesisler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "PDKS",
        "CCTV",
        "RFID",
        "Biyometri",
        "Turnike",
        "BMS",
        "Alarm sistemleri"
      ]
    }
  },
  "zayif-akim-sistemleri/rfid-etiket-takip-cozumleri": {
    "lead": "Depo, saha, teknik oda ve üretim alanlarında varlıkların izlenmesi. Kullanım senaryosuna uygun RFID okuyucu, anten ve etiket seçimi.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Depo, saha, teknik oda ve üretim alanlarında varlıkların izlenmesi. Kullanım senaryosuna uygun RFID okuyucu, anten ve etiket seçimi.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "RFID Etiketleme",
          "text": "Depo, saha, teknik oda ve üretim alanlarında varlıkların izlenmesi"
        },
        {
          "title": "Okuyucu Altyapısı",
          "text": "Kullanım senaryosuna uygun RFID okuyucu, anten ve etiket seçimi"
        },
        {
          "title": "Varlık Takibi",
          "text": "Stok takip, PDKS, POE ve operasyonel raporlama entegrasyonu"
        },
        {
          "title": "Yazılım Entegrasyonu",
          "text": "Kayıp azaltma, envanter doğruluğu ve izlenebilirlik kazanımı"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Kamu ve kritik altyapılar",
        "Veri merkezleri",
        "Akıllı binalar",
        "Kampüs ve endüstriyel tesisler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "PDKS",
        "CCTV",
        "RFID",
        "Biyometri",
        "Turnike",
        "BMS",
        "Alarm sistemleri"
      ]
    }
  },
  "zayif-akim-sistemleri/terahertz-sistemleri": {
    "lead": "Kritik tesis, özel güvenlik ve Ar-Ge senaryoları için çözüm analizi. Teknik detayların saha, risk ve proje kapsamına göre belirlenmesi.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Kritik tesis, özel güvenlik ve Ar-Ge senaryoları için çözüm analizi. Teknik detayların saha, risk ve proje kapsamına göre belirlenmesi.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Kullanım Alanları",
          "text": "Kritik tesis, özel güvenlik ve Ar-Ge senaryoları için çözüm analizi"
        },
        {
          "title": "Güvenlik ve Tarama",
          "text": "Teknik detayların saha, risk ve proje kapsamına göre belirlenmesi"
        },
        {
          "title": "Entegrasyon",
          "text": "Zayıf akım ve güvenlik sistemleriyle entegrasyon yaklaşımı"
        },
        {
          "title": "Proje Değerlendirmesi",
          "text": "İhtiyaca özel fizibilite, tasarım ve danışmanlık desteği"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Kamu ve kritik altyapılar",
        "Veri merkezleri",
        "Akıllı binalar",
        "Kampüs ve endüstriyel tesisler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "PDKS",
        "CCTV",
        "RFID",
        "Biyometri",
        "Turnike",
        "BMS",
        "Alarm sistemleri"
      ]
    }
  },
  "zayif-akim-sistemleri/x-ray-cihazlari": {
    "lead": "Kamu, kritik tesis ve kurumsal girişlerde güvenlik tarama altyapısı. Giriş güvenliği ve ziyaretçi kontrol süreçleriyle bütünleşik tasarım.",
    "def": {
      "title": "Saha ihtiyacına göre tasarlanan bütünleşik yapı",
      "paragraphs": [
        "Kamu, kritik tesis ve kurumsal girişlerde güvenlik tarama altyapısı. Giriş güvenliği ve ziyaretçi kontrol süreçleriyle bütünleşik tasarım.",
        "AKYA Group, bu çözümü mevcut altyapı, operasyon hedefleri ve büyüme planlarıyla birlikte değerlendirir; tasarımdan entegrasyona ve raporlamaya kadar ölçülebilir bir uygulama yaklaşımı kurar."
      ]
    },
    "scope": {
      "title": "Proje kapsamını oluşturan çalışma alanları",
      "items": [
        {
          "title": "Güvenlik Tarama",
          "text": "Kamu, kritik tesis ve kurumsal girişlerde güvenlik tarama altyapısı"
        },
        {
          "title": "Kontrol Noktası",
          "text": "Giriş güvenliği ve ziyaretçi kontrol süreçleriyle bütünleşik tasarım"
        },
        {
          "title": "Alarm ve Kayıt",
          "text": "Operatör kullanım senaryoları ve kayıt gereksinimlerinin belirlenmesi"
        },
        {
          "title": "Entegrasyon",
          "text": "Cihaz seçimi ve yerleşimin proje güvenlik kriterlerine göre değerlendirilmesi"
        }
      ]
    },
    "deliverables": {
      "title": null,
      "items": []
    },
    "uses": {
      "title": "Farklı tesis tiplerine uyarlanabilir",
      "items": [
        "Kamu ve kritik altyapılar",
        "Veri merkezleri",
        "Akıllı binalar",
        "Kampüs ve endüstriyel tesisler"
      ]
    },
    "integrations": {
      "title": "Mevcut sistemlerle birlikte çalışır",
      "items": [
        "PDKS",
        "CCTV",
        "RFID",
        "Biyometri",
        "Turnike",
        "BMS",
        "Alarm sistemleri"
      ]
    }
  }
};
