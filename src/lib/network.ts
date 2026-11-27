/**
 * Hizmet ağı. Metin ve konumlar yayındaki www.akya.net ana sayfasının "Hizmet ağı"
 * bölümüyle aynıdır; canlıdaki "Uzaktan global teslimat" maddesi istek üzerine
 * çıkarıldı (konumların ofis mi hizmet bölgesi mi olduğu sitede yazmıyor;
 * burada yalnızca konum olarak gösterilir). Sıra canlı sitedeki gibi.
 */
export const network = {
  title: "Hizmet ağı",
  lead: "Türkiye merkezli, global standartlarda teslimat.",
  text: "Akya; saha ekipleri, yazılım takımları ve yönetim kadroları için ölçülebilir, sürdürülebilir ve güvenli dijital sistemler kurar.",
  locations: [
    { key: "istanbul", name: "İstanbul" },
    { key: "ankara", name: "Ankara" },
    { key: "izmir", name: "İzmir" },
  ],
} as const;
