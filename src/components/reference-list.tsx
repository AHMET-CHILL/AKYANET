import Image from "next/image";
import Link from "next/link";
import { referenceDetails } from "@/lib/reference-details";
import { referenceHref, type Reference, type Step } from "@/lib/references";
import { familyBySlug } from "@/lib/solutions";
import { ZoomLink } from "./zoom-link";
import styles from "./reference-list.module.css";

export const STEPS: Step[] = ["Tasarlıyoruz", "Kuruyoruz", "Ölçüyoruz"];

/**
 * Proje satırları (/referanslar): solda köşesi kesik saha fotoğrafı (tıklayınca
 * proje sayfasının çerçevesine büyür), sağda logo, durum, ad, özet; altında
 * yapılan işler ana sayfadaki üç adıma göre (Tasarlıyoruz, Kuruyoruz, Ölçüyoruz)
 * ve çözüm alanları.
 */
export function ReferenceList({ items }: { items: Reference[] }) {
  return (
    <ul className={styles.list}>
      {items.map((r) => {
        const href = referenceHref(r);
        const works = referenceDetails[r.slug]?.works ?? [];
        return (
          <li key={r.slug} className={styles.row}>
            <ZoomLink href={href} src={r.image} className={styles.photoLink} aria-label={`${r.title} projesini inceleyin`}>
              <span className={styles.photo} data-photo>
                <Image src={r.image} alt={r.title} fill sizes="(max-width: 900px) 100vw, 45vw" quality={85} />
              </span>
            </ZoomLink>

            <div className={styles.body}>
              <div className={styles.top}>
                <Image src={r.logo.src} alt={r.client} width={r.logo.w} height={r.logo.h} className={styles.logo} />
                <span className={styles.status} data-status={r.status === "Tamamlandı" ? "done" : "ongoing"}>
                  {r.status}
                </span>
              </div>
              <h3 className={styles.title}>
                <Link href={href}>{r.title}</Link>
              </h3>
              <p className={styles.summary}>{r.summary}</p>

              <dl className={styles.steps}>
                {STEPS.map((step) => {
                  const list = works.filter((w) => w.step === step);
                  if (!list.length) return null;
                  return (
                    <div key={step} className={styles.step}>
                      <dt>{step}</dt>
                      <dd>{list.map((w) => w.title).join(", ")}</dd>
                    </div>
                  );
                })}
              </dl>

              <p className={styles.families}>
                <span>Çözüm alanları: </span>
                {r.families.map((slug, i) => {
                  const f = familyBySlug(slug);
                  return f ? (
                    <span key={slug}>
                      {i > 0 && ", "}
                      <Link href={`/cozumler/${slug}`}>{f.name}</Link>
                    </span>
                  ) : null;
                })}
              </p>

              <Link href={href} className={styles.go}>
                Projeyi inceleyin
              </Link>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
