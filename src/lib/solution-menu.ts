import { familyBySlug } from "./solutions";

/**
 * Alt çözümlerin alan içindeki küçük grupları (menü ve alan sayfası). Canlı
 * sitede alt çözümler tek liste; çok maddeli alanlar okunabilsin diye
 * konularına göre toplandı. Burada olmayan alanlar tek liste gösterilir.
 */
const SUBGROUPS: Record<string, { title: string; slugs: string[] }[]> = {
  "veri-merkezi": [
    { title: "Kurulum ve büyütme", slugs: ["veri-merkezi-insaasi", "veri-merkezi-kapasite-artirimi-modernizasyon"] },
    {
      title: "Enerji",
      slugs: ["enerji-altyapisi", "ups-ve-kesintisiz-guc-sistemleri", "jenerator-yedek-guc-altyapisi", "rack-kabinet-pdu-altyapisi", "verimet"],
    },
    { title: "Soğutma", slugs: ["veri-merkezi-sogutma-sistemleri", "hava-akisi-containment-cozumleri"] },
    { title: "Ağ ve kablolama", slugs: ["fiber-cat6-kablolama-altyapisi", "network-sistem-odasi-altyapisi"] },
    {
      title: "İzleme ve güvenlik",
      slugs: [
        "veri-merkezi-izleme-alarm-yonetimi",
        "veri-merkezi-otomasyon-cozumleri",
        "fiziksel-guvenlik-erisim-kontrolu",
        "yangin-algilama-sondurme-sistemleri",
        "topraklama-parafudr-sistemleri",
      ],
    },
    {
      title: "Devreye alma ve işletme",
      slugs: ["test-devreye-alma-commissioning", "enerji-verimliligi-pue-optimizasyonu", "bakim-operasyon-periyodik-kontrol"],
    },
  ],
  "dcim-yazilimlari": [
    { title: "İzleme ve analiz", slugs: ["scada-entegrasyonu", "hmi-arayuzleri", "raporlama-yazilimi", "bulut-tabanli-izleme", "buyuk-veri-analizi"] },
    {
      title: "Üretim ve kurumsal sistemler",
      slugs: ["sap-erp-entegrasyonu", "mrp-malzeme-ihtiyac-planlama", "mom-uretim-operasyon-yonetimi", "stok-takip-yazilimi", "andon-ekran-yonetim-sistemi"],
    },
  ],
  "zayif-akim-sistemleri": [
    {
      title: "Geçiş kontrol ve biyometri",
      slugs: [
        "pdks-personel-devam-kontrol-sistemi",
        "kartli-gecis-sistemleri",
        "biyometrik-yuz-tanima-sistemi",
        "biyometrik-avuc-ici-damar-okuma",
        "parmak-izi-okuma-sistemi",
        "elektromekanik-kilit-sistemleri",
      ],
    },
    { title: "Personel ve varlık takibi", slugs: ["personel-konum-takip-sistemi", "personel-giris-takip-sistemi", "rfid-etiket-takip-cozumleri"] },
    { title: "Güvenlik tarama ve araç geçişi", slugs: ["x-ray-cihazlari", "terahertz-sistemleri", "ogs-otomatik-arac-gecis-sistemleri"] },
  ],
};

export type SubGroup = { title: string | null; subs: { slug: string; title: string; text?: string }[] };

/** Alanın alt çözümleri, gruplu (grup yoksa tek başlıksız grup) */
export function subGroups(familySlug: string): SubGroup[] {
  const f = familyBySlug(familySlug);
  if (!f) return [];
  const groups = SUBGROUPS[familySlug];
  if (!groups) return [{ title: null, subs: f.subs }];
  return groups.map((g) => ({
    title: g.title,
    subs: g.slugs.map((s) => f.subs.find((x) => x.slug === s)!).filter(Boolean),
  }));
}
