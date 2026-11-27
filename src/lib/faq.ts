/**
 * Sık sorulan sorular. Canlı sitede SSS yok; sorular bu sitede yazıldı,
 * cevaplar yalnızca yayındaki www.akya.net metinlerinden kuruldu (kaynak her
 * cevabın yanında). Yayından önce şirket tarafından kontrol edilmeli.
 */

export type Faq = { topic: string; q: string; a: string };

export const faqTopics = ["Genel", "Projeler", "Yazılım", "Test ve analiz"] as const;

export const faqs: Faq[] = [
  {
    topic: "Genel",
    q: "AKYA Group hangi alanlarda çalışıyor?",
    // hakkimizda: AKYA Group Hakkında
    a: "Dijital altyapılar ve kritik tesisler için mühendislik, yazılım, saha uygulama, test ve analiz hizmetleri sunuyoruz. Veri merkezi altyapılarından zayıf akım sistemlerine, DCIM yazılımlarından termal ve basınç testlerine, karbon ve su analizlerine kadar 8 çözüm alanında çalışıyoruz.",
  },
  {
    topic: "Genel",
    q: "Hangi sektörlere hizmet veriyorsunuz?",
    // sektörler menüsü
    a: "Veri merkezleri, kamu ve kritik altyapılar, teknoloji operasyonları, endüstriyel tesisler, ticari yapılar, akıllı binalar ve kurumsal kampüsler, enerji ve sürdürülebilirlik ile karbon ve su yönetimi.",
  },
  {
    topic: "Genel",
    q: "Hangi şehirlerde hizmet veriyorsunuz?",
    // ana sayfa: Hizmet ağı
    a: "Merkezimiz Ankara'da. Hizmet ağımız İstanbul, Ankara ve İzmir'i kapsıyor; Türkiye merkezli, global standartlarda teslimat yapıyoruz.",
  },
  {
    topic: "Projeler",
    q: "Projeyi tasarımdan teslime kendiniz mi yürütüyorsunuz?",
    // ana sayfa: Veri Merkezi kartı
    a: "Evet. Veri merkezi projelerinde yalnızca tasarımı değil; saha uygulamasını, enerji altyapısını, soğutma kurulumunu, kablolamayı, PDU entegrasyonunu, yazılım bağlantılarını ve devreye almayı da kendi ekiplerimizle yürütüyoruz. Projeyi planlamadan çalışır teslime kadar bütünleşik ele alıyoruz.",
  },
  {
    topic: "Projeler",
    q: "Mevcut veri merkezimizi büyütebilir veya yenileyebilir misiniz?",
    // veri-merkezi alt çözümü
    a: "Evet. Kapasite artırımı ve modernizasyon hizmetimizle mevcut veri merkezinize yeni rack, sunucu, enerji, soğutma ve kablolama ihtiyaçlarını mevcut yapıya entegre ediyoruz.",
  },
  {
    topic: "Projeler",
    q: "Bir proje nasıl ilerliyor?",
    // ana sayfa: Çalışma yaklaşımımız
    a: "Beş adımda: analiz, tasarım, test ve doğrulama, entegrasyon ve optimizasyon. Önce mevcut altyapı ve ihtiyaçlar değerlendirilir, çözüm tasarlanır, testlerle doğrulanır, izleme ve raporlama sistemleri tesise entegre edilir, sonra performans düzenli olarak analiz edilir.",
  },
  {
    topic: "Yazılım",
    q: "DCIM yazılımınız mevcut sistemlerimizle entegre olur mu?",
    // dcim-yazilimlari alt çözümleri
    a: "DCIM alt çözümlerimiz arasında SCADA entegrasyonu ve SAP / ERP entegrasyonu bulunuyor. Varlıklar, enerji tüketimi, kapasite ve alarmlar tek bir yönetim katmanında birleşiyor.",
  },
  {
    topic: "Yazılım",
    q: "Sistemleri uzaktan izleyebilir miyiz?",
    // dcim-yazilimlari alt çözümleri + hero göstergesi
    a: "Evet. Bulut tabanlı izlemeyle farklı tesislerden gelen operasyon verileri tek merkezde toplanır; yetkili kullanıcılar güvenli web ekranlarından 7/24 izleyebilir.",
  },
  {
    topic: "Test ve analiz",
    q: "Termal test neyi ortaya çıkarıyor?",
    // ana sayfa: Termal Testler kartı
    a: "Pano, kabinet, kablo, soğutma hattı ve ekipman yüzeylerinde oluşan sıcaklık risklerini görünür hale getiriyor. Böylece riskli noktalar ve iyileştirme alanları ölçülerek belirleniyor.",
  },
  {
    topic: "Test ve analiz",
    q: "POE analizi nedir?",
    // ana sayfa: POE Analizleri kartı
    a: "Kullanım sonrası değerlendirme. Bir tesisin tasarım hedefleriyle gerçek kullanım performansını karşılaştırır; tesisin gerçek operasyon verimini ve kullanıcı deneyimini ölçer.",
  },
];
