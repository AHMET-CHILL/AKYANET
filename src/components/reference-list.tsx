"use client";

import Image from "next/image";
import { Link, useLocale } from "@/i18n/client";
import { familiesIn, referencesIn } from "@/i18n/data";
import { referenceText } from "@/i18n/home";
import { referenceHref, type Reference, type Step } from "@/lib/references";
import { ZoomLink } from "./zoom-link";
import styles from "./reference-list.module.css";

const STEPS: Step[] = ["Tasarlıyoruz", "Kuruyoruz", "Ölçüyoruz"];

/**
 * Proje satırları (/referanslar): solda köşesi kesik saha fotoğrafı (tıklayınca
 * proje sayfasının çerçevesine büyür), sağda logo, durum, ad, özet; altında
 * yapılan işler ana sayfadaki üç adıma göre (Tasarlıyoruz, Kuruyoruz, Ölçüyoruz)
 * ve çözüm alanları.
 */
export function ReferenceList({ items }: { items: Reference[] }) {
  const locale = useLocale();
  const families = familiesIn(locale);
  const titles = new Map(referencesIn(locale).map((reference) => [reference.slug, reference.title]));
  const ui = locale === "en"
    ? { review: "View project", areas: "Solution areas", aria: (title: string) => `View the ${title} project` }
    : locale === "it"
      ? { review: "Scoprite il progetto", areas: "Aree di soluzione", aria: (title: string) => `Scoprite il progetto ${title}` }
      : { review: "Projeyi inceleyin", areas: "Çözüm alanları", aria: (title: string) => `${title} projesini inceleyin` };
  return (
    <ul className={styles.list}>
      {items.map((r) => {
        const href = referenceHref(r);
        const translated = referenceText(r, locale);
        const title = titles.get(r.slug) ?? r.title;
        return (
          <li key={r.slug} className={styles.row}>
            <ZoomLink href={href} src={r.image} className={styles.photoLink} aria-label={ui.aria(title)}>
              <span className={styles.photo} data-photo>
                <Image src={r.image} alt={title} fill sizes="(max-width: 900px) 100vw, 45vw" quality={85} />
              </span>
            </ZoomLink>

            <div className={styles.body}>
              <div className={styles.top}>
                <Image src={r.logo.src} alt={r.client} width={r.logo.w} height={r.logo.h} className={styles.logo} />
                <span className={styles.status} data-status={r.status === "Tamamlandı" ? "done" : "ongoing"}>
                  {translated.status}
                </span>
              </div>
              <h3 className={styles.title}>
                <Link href={href}>{title}</Link>
              </h3>
              <p className={styles.summary}>{translated.summary}</p>

              <dl className={styles.steps}>
                {STEPS.map((step) => {
                  const list = translated.works.filter((work) => work.step === step);
                  if (!list.length) return null;
                  return (
                    <div key={step} className={styles.step}>
                      <dt>{list[0].label}</dt>
                      <dd>{list.map((w) => w.title).join(", ")}</dd>
                    </div>
                  );
                })}
              </dl>

              <p className={styles.families}>
                <span>{ui.areas}: </span>
                {r.families.map((slug, i) => {
                  const f = families.find((family) => family.slug === slug);
                  return f ? (
                    <span key={slug}>
                      {i > 0 && ", "}
                      <Link href={`/cozumler/${slug}`}>{f.name}</Link>
                    </span>
                  ) : null;
                })}
              </p>

              <Link href={href} className={styles.go}>
                {ui.review}
              </Link>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
