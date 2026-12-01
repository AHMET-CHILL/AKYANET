"use client";

import { Link } from "@/i18n/client";
import { useLocalizedRouter } from "@/i18n/client";
import { photoToFrame } from "@/lib/photo-zoom";

/**
 * Fotoğraflı bağlantı: tıklayınca içindeki fotoğraf ([data-photo]) sayfanın
 * üst çerçevesine büyür, sonra gidilir (marka ve proje kartları).
 */
export function ZoomLink({
  href,
  src,
  className,
  children,
  ...rest
}: { href: string; src: string; className?: string; children: React.ReactNode } & Omit<
  React.AnchorHTMLAttributes<HTMLAnchorElement>,
  "href" | "onClick"
>) {
  const router = useLocalizedRouter();
  return (
    <Link
      href={href}
      className={className}
      {...rest}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        const photo = e.currentTarget.querySelector<HTMLElement>("[data-photo]");
        if (!photo) return;
        e.preventDefault();
        const r = photo.getBoundingClientRect();
        router.prefetch(href);
        photoToFrame({
          card: { left: r.left, top: r.top, width: r.width, height: r.height },
          radius: 6,
          src,
          navigate: () => router.push(href),
        });
      }}
    >
      {children}
    </Link>
  );
}
