/**
 * Çalışma yaklaşımı: 5 adım. Başlık, giriş ve adım metinleri yayındaki
 * www.akya.net ana sayfasının "Süreç" bölümüyle aynıdır.
 *
 * `families`: geçiş animasyonunda o adımın altında toplanan çözüm şeritleri.
 * Her çözüm tek bir adıma gider; eşleştirme adım metinlerinden yorumdur
 * (ör. Test ve Doğrulama metni termal, basınç ve POE'yi adıyla anar).
 */

export const processIntro = {
  title: "Çalışma yaklaşımımız",
  lead: "Analizden optimizasyona, ölçülebilir mühendislik süreci.",
};

export type ProcessStep = { name: string; text: string; families: string[] };

export const processSteps: ProcessStep[] = [
  {
    name: "Analiz",
    text: "Mevcut altyapı, tesis koşulları, operasyonel ihtiyaçlar ve teknik riskler değerlendirilir. Veri merkezi, zayıf akım, enerji, çevresel koşullar ve sürdürülebilirlik başlıklarında başlangıç durumu ortaya konur.",
    families: ["su-analizi"],
  },
  {
    name: "Tasarım",
    text: "İhtiyaçlara uygun mühendislik çözümleri geliştirilir. Veri merkezi yerleşimi, zayıf akım sistemleri, DCIM altyapısı, test senaryoları ve analiz yöntemleri proje gereksinimlerine göre planlanır.",
    families: ["veri-merkezi", "zayif-akim-sistemleri"],
  },
  {
    name: "Test ve doğrulama",
    text: "Termal testler, basınç testleri, POE analizleri ve saha ölçümleri ile tasarım kararları doğrulanır. Sistemlerin güvenilirliği, performansı ve sürdürülebilirliği ölçülebilir verilerle değerlendirilir.",
    families: ["termal-testler", "basinc-testleri", "poe-analizleri"],
  },
  {
    name: "Entegrasyon",
    text: "DCIM yazılımları, izleme sistemleri, raporlama altyapıları ve operasyonel yönetim araçları tesis süreçlerine entegre edilir. Altyapı performansı gerçek zamanlı takip edilebilir hale gelir.",
    families: ["dcim-yazilimlari"],
  },
  {
    name: "Optimizasyon",
    text: "Enerji tüketimi, kapasite kullanımı, çevresel performans ve operasyonel süreklilik düzenli olarak analiz edilir. Sistemlerin daha verimli, güvenli ve sürdürülebilir çalışması sağlanır.",
    families: ["karbon-analizi"],
  },
];
