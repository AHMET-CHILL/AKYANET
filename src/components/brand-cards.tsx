"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Brand } from "@/lib/brands";
import { photoToFrame } from "@/lib/photo-zoom";
import styles from "./brand-cards.module.css";

/**
 * Marka kartları: kesik köşeli, fotoğraflı. Tıklayınca kartın fotoğrafı marka
 * sayfasının çerçevesine büyür (ana sayfadaki kartlarla aynı geçiş dili).
 */
export function BrandCards({ brands, size = "large" }: { brands: Brand[]; size?: "large" | "small" }) {
  const router = useRouter();

  const open = (e: React.MouseEvent<HTMLAnchorElement>, b: Brand) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const photo = e.currentTarget.querySelector<HTMLElement>("[data-photo]");
    if (!photo) return;
    e.preventDefault();
    const r = photo.getBoundingClientRect();
    router.prefetch(`/markalar/${b.slug}`);
    photoToFrame({
      card: { left: r.left, top: r.top, width: r.width, height: r.height },
      radius: 6,
      src: b.hero,
      navigate: () => router.push(`/markalar/${b.slug}`, { scroll: true }),
    });
  };

  return (
    <ul className={styles.grid} data-size={size}>
      {brands.map((b) => (
        <li key={b.slug}>
          <Link href={`/markalar/${b.slug}`} className={styles.card} onClick={(e) => open(e, b)}>
            <span className={styles.photo} data-photo>
              <Image src={b.hero} alt="" fill sizes={size === "large" ? "(max-width: 900px) 100vw, 40vw" : "(max-width: 900px) 50vw, 25vw"} />
            </span>
            <span className={styles.field}>{b.field}</span>
            <span className={styles.name}>{b.name}</span>
            {size === "large" && <span className={styles.summary}>{b.summary}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}
