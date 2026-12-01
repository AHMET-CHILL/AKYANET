"use client";

import type { Ref } from "react";
import { useT } from "@/i18n/client";
import { contact } from "@/lib/contact";
import { ContactFlow } from "./contact-flow";
import { SocialLinks } from "./social-links";
import styles from "./contact-block.module.css";

/**
 * İletişim bilgileri: adres, e-posta, telefon ve sosyal hesaplar. Ana sayfadaki geçişte haritanın
 * Ankara halkası adres işaretine dönüşüp buradaki boş yere oturur; bu yüzden
 * adres simgesi dışarıdan verilebilir (pinSlot: işaretin oturacağı yer).
 */
export function ContactInfo({ pinSlot }: { pinSlot?: Ref<HTMLSpanElement> }) {
  const t = useT().contact;
  return (
    <ul className={styles.info}>
      <li>
        <span className={styles.icon} ref={pinSlot} data-slot={pinSlot ? "" : undefined}>
          {!pinSlot && <PinIcon />}
        </span>
        <span>
          <span className={styles.label}>{t.location}</span>
          <span className={styles.value}>{t.address}</span>
        </span>
      </li>
      <li>
        <span className={styles.icon}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
            <path d="m4 7 8 6 8-6" />
          </svg>
        </span>
        <span>
          <span className={styles.label}>{t.email}</span>
          <a className={styles.value} href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
        </span>
      </li>
      <li>
        <span className={styles.icon}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6.6 3.8h2.6l1.4 4.1-2 1.4a11 11 0 0 0 6.1 6.1l1.4-2 4.1 1.4v2.6a2 2 0 0 1-2.2 2A16.4 16.4 0 0 1 4.6 6a2 2 0 0 1 2-2.2Z" />
          </svg>
        </span>
        <span>
          <span className={styles.label}>{t.phone}</span>
          <a className={styles.value} href={contact.phoneHref}>
            {contact.phone}
          </a>
        </span>
      </li>
      <li>
        <span className={styles.icon}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8.5 13.5 15.5 17M15.5 7l-7 3.5" />
            <circle cx="6" cy="12" r="2.5" />
            <circle cx="18" cy="5.5" r="2.5" />
            <circle cx="18" cy="18.5" r="2.5" />
          </svg>
        </span>
        <span>
          <span className={styles.label}>{t.follow}</span>
          <SocialLinks labels className={styles.social} />
        </span>
      </li>
    </ul>
  );
}

/** Adres işareti (ana sayfadaki geçişte de aynı biçim) */
export function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.pin}>
      <path d="M12 21.5s-6.5-6.2-6.5-11.4a6.5 6.5 0 0 1 13 0c0 5.2-6.5 11.4-6.5 11.4Z" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  );
}

/** İletişim formu: adım adım soru akışı (contact-flow.tsx) */
export { ContactFlow as ContactForm };

/** Tam bölüm: dar ekranda ana sayfada ve /iletisim sayfasında */
export function ContactSection({ as: H = "h2", idPrefix }: { as?: "h1" | "h2"; idPrefix?: string }) {
  const t = useT().contact;
  const titleId = `${idPrefix ?? "c"}-baslik`;
  return (
    <section className={styles.section} aria-labelledby={titleId}>
      <div className={styles.side}>
        <H id={titleId} className={styles.title}>
          {t.title}
        </H>
        <p className={styles.lead}>{t.lead}</p>
        <ContactInfo />
      </div>
      <div className={styles.formCol}>
        <ContactFlow idPrefix={idPrefix} />
      </div>
    </section>
  );
}
