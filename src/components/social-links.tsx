"use client";

import { useT } from "@/i18n/client";
import { contact, social } from "@/lib/contact";
import styles from "./social-links.module.css";

/**
 * Üç simge aynı çizgi ailesinden (Lucide, ISC lisansı): aynı kalınlık, aynı
 * köşe ve aynı görsel ağırlık. Dolu marka logoları yan yana dengesiz duruyordu.
 */
const ICONS = {
  linkedin: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
  github: (
    <>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </>
  ),
  mail: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </>
  ),
};

/**
 * Sosyal hesaplar ve e-posta: çerçevesiz, sade simgeler. Footer'da e-postayla
 * birlikte; iletişim bölümünde e-posta zaten yazılı olduğu için onsuz.
 */
export function SocialLinks({
  mail = false,
  labels = false,
  className,
}: {
  mail?: boolean;
  /** Simgenin yanında hesap adı da yazsın (iletişim bilgileri listesinde) */
  labels?: boolean;
  className?: string;
}) {
  const t = useT().footer;
  return (
    <ul className={`${styles.list} ${className ?? ""}`} data-labels={labels || undefined}>
      {social.map((s) => (
        <li key={s.name}>
          <a
            className={styles.link}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${s.name} ${t.newTab}`}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {ICONS[s.icon]}
            </svg>
            {labels && <span>{s.name}</span>}
          </a>
        </li>
      ))}
      {mail && (
        <li>
          <a className={styles.link} href={`mailto:${contact.email}`} aria-label={`${t.email}: ${contact.email}`}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {ICONS.mail}
            </svg>
            {labels && <span>{t.email}</span>}
          </a>
        </li>
      )}
    </ul>
  );
}
