import type { MetadataRoute } from "next";
import { insights } from "@/lib/insights";
import { absolute } from "@/lib/site";
import { isoDate, sitePages } from "@/lib/site-index";

/**
 * sitemap.xml: bütün sayfalar (lib/site-index.ts) ve sayfanın ana görseli
 * (görsel site haritası). lastmod yalnız gerçek tarihi olan içgörülerde
 * verilir; changefreq ve priority Google tarafından kullanılmadığı için yok.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const dates = new Map(insights.map((i) => [`/teknik-icgoruler/${i.slug}`, isoDate(i.date)]));
  return sitePages().map((p) => {
    const lastModified = dates.get(p.path);
    return {
      url: absolute(p.path),
      ...(lastModified ? { lastModified } : {}),
      ...(p.image ? { images: [absolute(p.image)] } : {}),
    };
  });
}
