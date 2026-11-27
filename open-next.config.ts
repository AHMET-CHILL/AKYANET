import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

/**
 * OpenNext ayarı. Sitedeki bütün sayfalar derlemede üretiliyor, sonradan
 * yenilenen (revalidate) sayfa yok; bu yüzden önbellek Worker'ın statik
 * dosyalarından okunur. R2 ya da KV gerekmez. İleride ISR / revalidate
 * eklenirse r2-incremental-cache'e geçilmeli.
 */
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
