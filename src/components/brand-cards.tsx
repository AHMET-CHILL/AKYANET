"use client";

import Image from "next/image";
import { Link, useT } from "@/i18n/client";
import { useLocalizedRouter } from "@/i18n/client";
import type { Brand } from "@/lib/brands";
import { photoToFrame } from "@/lib/photo-zoom";
import styles from "./brand-cards.module.css";

/**
 * Marka kartları: kesik köşeli, fotoğraflı. Tıklayınca kartın fotoğrafı marka
 * sayfasının çerçevesine büyür (ana sayfadaki kartlarla aynı geçiş dili).
 */
export function BrandCards({ brands, size = "large" }: { brands: Brand[]; size?: "large" | "small" }) {
  const router = useLocalizedRouter();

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
              <Image
                src={b.hero}
                alt=""
                fill
                sizes={size === "large" ? "(max-width: 900px) 100vw, 40vw" : "(max-width: 900px) 50vw, 25vw"}
              />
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

/**
 * /markalar listesi: her marka bir satır. Solda markanın logosu, ortada alanı,
 * adı, ne yaptığı ve kendi sitesinin adresi; sağda fotoğrafı. Satıra
 * tıklayınca fotoğraf marka sayfasının çerçevesine büyür (kartlarla aynı geçiş).
 * Site bağlantısı satır bağlantısının dışında durur (iç içe bağlantı olmaz).
 */
export function BrandList({ brands }: { brands: Brand[] }) {
  const router = useLocalizedRouter();
  const t = useT().footer;

  const open = (e: React.MouseEvent<HTMLAnchorElement>, b: Brand) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const photo = e.currentTarget.querySelector<HTMLElement>("[data-photo]");
    if (!photo || photo.offsetParent === null) return;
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
    <ul className={styles.rows}>
      {brands.map((b) => {
        const host = new URL(b.site).host.replace(/^www\./, "");
        return (
          <li key={b.slug} className={styles.row} style={{ "--accent": b.accent } as React.CSSProperties}>
            <Link href={`/markalar/${b.slug}`} className={styles.rowLink} onClick={(e) => open(e, b)}>
              <span className={styles.logoTile}>
                <Image src={b.logo.src} alt={`${b.name} logo`} width={b.logo.width} height={b.logo.height} sizes="180px" />
              </span>
              <span className={styles.rowText}>
                <span className={styles.rowField}>{b.field}</span>
                <span className={styles.rowName}>{b.name}</span>
                <span className={styles.rowSummary}>{b.summary}</span>
              </span>
              <span className={styles.rowPhoto} data-photo>
                <Image src={b.hero} alt="" fill sizes="(max-width: 900px) 100vw, 300px" />
              </span>
            </Link>
            <a className={styles.rowSite} href={b.site} target="_blank" rel="noopener noreferrer">
              {host}
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M8 4H4.5v11.5H16V12M11 4h5v5M16 4l-7 7" />
              </svg>
              <span className={styles.srOnly}>{t.newTab}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
