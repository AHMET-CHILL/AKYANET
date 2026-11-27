import type { RingItem } from "@/components/hero-scene";
import { brandBySlug } from "./brands";
import { GLOBAL_HERO, GLOBAL_PATH, globalCountries } from "./global";

/**
 * Hero'daki dönen şeridin kartları: marka görselleri ve AKYA Global.
 */
const [hekimhan, ankasera, noa, mdb, bozok] = (
  ["hekimhan-dijital", "ankasera", "noa-teknoloji", "mdb-medikal", "bozok-dijital"] as const
).map((slug) => {
  const brand = brandBySlug(slug)!;
  return { brand, name: brand.name, field: brand.field, href: `/markalar/${slug}`, hero: brand.hero };
});

/**
 * AKYA Global: yurt dışı işler. Görsel, Natural Earth verisinden çizilen
 * Türkiye'ye dönük bir dünya küresi (düz resim): proje yapılan ülkeler mavi,
 * Türkiye turkuaz, Ankara'dan 15 ülkeye büyük daire yayları.
 */
const global = {
  name: "AKYA Global",
  field: `${globalCountries.length} ülkede yurt dışı projeler`,
  href: GLOBAL_PATH,
  hero: GLOBAL_HERO,
};

// Aynı marka yan yana gelmeyecek sırada; halka kapandığında da (son → ilk) tekrar etmez.
export const brandCards: RingItem[] = [
  { ...hekimhan, src: "/markalar/hekimhan-tarla.webp", alt: "Tarlada çalışan tarım makineleri" },
  { ...global, src: "/markalar/akya-global-kure.jpg", alt: "Ankara'dan proje yapılan ülkelere yaylar çizilmiş dünya küresi" },
  { ...noa, src: "/markalar/noa-ruzgar.jpg", alt: "Rüzgâr türbini" },
  { ...ankasera, src: "/markalar/ankasera-sulama.png", alt: "Sulanan tarlada iki uzman" },
  { ...bozok, src: "/projeler/rtuk-koridor.jpeg", alt: "RTÜK veri merkezi koridoru" },
  { ...hekimhan, src: "/markalar/hekimhan-sera.webp", alt: "Domates serası" },
  { ...noa, src: "/markalar/noa-turbin.jpg", alt: "Rüzgâr türbininde bakım yapan teknisyen" },
  { ...mdb, src: "/markalar/mdb-yazilim.jpg", alt: "Tıbbi görüntüleme yazılımıyla çalışan uzman" },
  { ...ankasera, src: "/markalar/ankasera-tarla.png", alt: "Havadan dairesel sulama alanı" },
  { ...hekimhan, src: "/markalar/hekimhan-meyve.webp", alt: "Dalında şeftaliler" },
  { ...bozok, src: "/projeler/turk-telekom-umitkoy-veri-merkezi.jpg", alt: "Türk Telekom Ümitköy veri merkezi" },
  { ...noa, src: "/markalar/noa-gunes-paneli.jpg", alt: "Çatıya güneş paneli kuran ekip" },
  { ...ankasera, src: "/markalar/ankasera-hasat.png", alt: "Domates hasat eden robot kol" },
  { ...hekimhan, src: "/markalar/hekimhan-bugday.webp", alt: "Dağ eteğinde buğday tarlası" },
  { ...bozok, src: "/projeler/cevre-sehircilik-veri-merkezi.jpg", alt: "Çevre ve Şehircilik Bakanlığı veri merkezi" },
  { ...noa, src: "/markalar/noa-enerji-depolama.jpg", alt: "Güneş enerjisi depolama sahası" },
];
