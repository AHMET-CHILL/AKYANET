import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/**
 * Web uygulaması bildirimi: telefonda "Ana ekrana ekle" ve Android simgesi.
 * Simgeler kelebek logosundan üretildi (şeffaf zemin; maskable olanı beyaz, güvenli
 * alanda). Tarayıcı sekmesi simgeleri app/favicon.ico, icon.png, apple-icon.png.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "AKYA",
    description: site.description,
    lang: site.language,
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
