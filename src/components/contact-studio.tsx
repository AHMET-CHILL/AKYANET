"use client";

import { useT } from "@/i18n/client";
import { contact } from "@/lib/contact";
import { ContactInfo } from "./contact-block";
import { ContactFlow } from "./contact-flow";
import { ContactShowcase } from "./contact-scene/contact-showcase";
import styles from "./contact-studio.module.css";

/**
 * İletişim sayfası (/iletisim): başlık; altında ortada, beyaz zeminde duran
 * 3B vitrin (kurulmuş küçük bir teknik oda); onun altında iletişim bilgileri
 * ve adım adım form; en altta ofisin haritası ve yol tarifi.
 */
export function ContactStudio() {
  const t = useT().contact;
  return (
    <section className={styles.section} aria-labelledby="iletisim-baslik">
      <header className={styles.head}>
        <h1 id="iletisim-baslik" className={styles.title}>
          {t.title}
        </h1>
        <p className={styles.lead}>{t.lead}</p>
      </header>

      <div className={styles.showcase}>
        <ContactShowcase />
      </div>

      <div className={styles.grid}>
        <div className={styles.info}>
          <ContactInfo />
        </div>
        <div className={styles.form}>
          <ContactFlow idPrefix="iletisim" />
        </div>
      </div>

      <section className={styles.office} aria-labelledby="ofis-baslik">
        <div className={styles.officeText}>
          <h2 id="ofis-baslik" className={styles.officeTitle}>
            {t.office}
          </h2>
          <p className={styles.officeAddress}>{t.address}</p>
          <a className={styles.directions} href={contact.directionsHref} target="_blank" rel="noopener noreferrer">
            {t.directions}
          </a>
        </div>
        <div className={styles.map}>
          <iframe
            src={contact.mapEmbed}
            title={t.mapTitle}
            loading="lazy"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </section>
    </section>
  );
}
