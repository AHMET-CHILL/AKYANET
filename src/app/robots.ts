import type { MetadataRoute } from "next";
import { absolute } from "@/lib/site";

/**
 * robots.txt: bütün site taranabilir (arama motorları ve yapay zekâ
 * tarayıcıları dahil). Önizleme yayınında (VERCEL_ENV=preview gibi) ya da
 * SITE_INDEXING=false verilirse hiçbir sayfa dizine eklenmez; böylece
 * deneme adresleri Google'da asıl sitenin kopyası olarak görünmez.
 */
export default function robots(): MetadataRoute.Robots {
  const closed =
    process.env.SITE_INDEXING === "false" || (process.env.VERCEL_ENV !== undefined && process.env.VERCEL_ENV !== "production");
  if (closed) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absolute("/sitemap.xml"),
  };
}
