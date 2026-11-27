/**
 * Sektörlerde öne çıkan alt çözümler ("aile/alt"). Canlı sitede sektör ile alt
 * çözüm arasında eşleşme yok; bunlar sektör sayfalarındaki çözüm alanlarının
 * içinden seçildi (yalnız o sektörde geçen alanlardan). Kontrol edilmesi gereken
 * bir yorumdur.
 */
export const sectorHighlights: Record<string, string[]> = {
  "veri-merkezleri": [
    "veri-merkezi/ups-ve-kesintisiz-guc-sistemleri",
    "veri-merkezi/veri-merkezi-sogutma-sistemleri",
    "veri-merkezi/veri-merkezi-izleme-alarm-yonetimi",
    "basinc-testleri/containment-performans-raporlama",
    "veri-merkezi/enerji-verimliligi-pue-optimizasyonu",
  ],
  "kamu-ve-kritik-altyapilar": [
    "veri-merkezi/fiziksel-guvenlik-erisim-kontrolu",
    "zayif-akim-sistemleri/kartli-gecis-sistemleri",
    "zayif-akim-sistemleri/x-ray-cihazlari",
    "veri-merkezi/yangin-algilama-sondurme-sistemleri",
    "dcim-yazilimlari/scada-entegrasyonu",
  ],
  "teknoloji-operasyonlari": [
    "veri-merkezi/network-sistem-odasi-altyapisi",
    "veri-merkezi/fiber-cat6-kablolama-altyapisi",
    "dcim-yazilimlari/bulut-tabanli-izleme",
    "dcim-yazilimlari/buyuk-veri-analizi",
    "zayif-akim-sistemleri/rfid-etiket-takip-cozumleri",
  ],
  "endustriyel-tesisler": [
    "termal-testler/endustriyel-goruntu-isleme-cozumleri",
    "zayif-akim-sistemleri/pdks-personel-devam-kontrol-sistemi",
    "basinc-testleri/basinc-ve-hava-akisi-izleme",
    "poe-analizleri/robotik-montaj-sistemleri",
    "karbon-analizi/enerji-ve-tuketim-izleme",
    "su-analizi/atik-su-aritma-simulasyon-yazilimi",
  ],
  "ticari-yapilar": [
    "zayif-akim-sistemleri/kartli-gecis-sistemleri",
    "zayif-akim-sistemleri/ogs-otomatik-arac-gecis-sistemleri",
    "dcim-yazilimlari/raporlama-yazilimi",
    "karbon-analizi/enerji-ve-tuketim-izleme",
    "su-analizi/su-tuketimi-ve-performans-raporlama",
  ],
  "akilli-binalar-kurumsal-kampusler": [
    "zayif-akim-sistemleri/biyometrik-yuz-tanima-sistemi",
    "zayif-akim-sistemleri/personel-konum-takip-sistemi",
    "dcim-yazilimlari/bulut-tabanli-izleme",
    "poe-analizleri/personel-isyeri-verimliligi-cozumleri",
    "karbon-analizi/karbon-raporlama-ve-veri-analitigi",
  ],
  "enerji-ve-surdurulebilirlik": [
    "karbon-analizi/karbon-raporlama-ve-veri-analitigi",
    "karbon-analizi/enerji-ve-tuketim-izleme",
    "su-analizi/su-tuketimi-ve-performans-raporlama",
    "dcim-yazilimlari/buyuk-veri-analizi",
  ],
  "karbon-ve-su-yonetimi": [
    "karbon-analizi/karbon-raporlama-ve-veri-analitigi",
    "su-analizi/atik-su-aritma-simulasyon-yazilimi",
    "su-analizi/su-tuketimi-ve-performans-raporlama",
    "dcim-yazilimlari/raporlama-yazilimi",
  ],
};
