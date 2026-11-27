"use client";

import Image from "next/image";
import Link from "next/link";
import { referenceHref } from "@/lib/references";
import { useEffect, useRef, useState } from "react";
import type { Reference } from "@/lib/references";
import styles from "./reference-projects.module.css";

/**
 * Referans projeler: solda proje satırları, sağda kaydırma boyunca sabit duran
 * yuvarlak çerçevede seçili projenin fotoğrafı. Ekranın ortasına gelen satır
 * (ya da fareyle üzerine gelinen) seçilir. Mobilde her satır kendi fotoğrafını gösterir.
 */
export function ReferenceProjects({ items }: { items: Reference[] }) {
  const [active, setActive] = useState(0);
  const rowRefs = useRef<(HTMLElement | null)[]>([]);
  const hovering = useRef(false);

  // Kaydırırken üst kenarı ekranın ortasını geçen son satır seçilir. Listenin sonu
  // ekrana girdiyse son satır seçilir (son satır ekranın ortasına hiç ulaşamayabilir).
  useEffect(() => {
    let raf = 0;
    const pick = () => {
      raf = 0;
      if (hovering.current) return;
      const vh = window.innerHeight;
      const rows = rowRefs.current.filter((el): el is HTMLElement => !!el);
      if (!rows.length) return;
      let best = 0;
      rows.forEach((el, i) => {
        if (el.getBoundingClientRect().top < vh * 0.55) best = i;
      });
      if (rows[rows.length - 1].getBoundingClientRect().bottom < vh - 24) best = rows.length - 1;
      setActive(best);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(pick);
    };
    pick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className={styles.section} aria-labelledby="referanslar-baslik">
      <header className={styles.head}>
        <h2 id="referanslar-baslik" className={styles.title}>
          Sahada yaptıklarımız
        </h2>
        <p className={styles.lead}>
          Tasarladığımız, kurduğumuz ve ölçtüğümüz işlerin kamu ve kurumsal veri merkezlerindeki karşılığı.
        </p>
        <Link href="/projeler" className={styles.more}>
          Dört kıtada 20 proje daha: tüm projelerimiz
        </Link>
      </header>

      <div className={styles.grid}>
        <ol className={styles.list}>
          {items.map((r, i) => (
            <li
              key={r.slug}
              ref={(el) => {
                rowRefs.current[i] = el;
              }}
              data-index={i}
              data-active={i === active || undefined}
              className={styles.row}
              onPointerEnter={(e) => {
                if (e.pointerType !== "mouse") return;
                hovering.current = true;
                setActive(i);
              }}
              onPointerLeave={() => (hovering.current = false)}
            >
              <div className={styles.rowImage}>
                <Image src={r.image} alt={r.title} fill sizes="100vw" quality={85} />
              </div>

              <div className={styles.rowTop}>
                <Image src={r.logo.src} alt={r.client} width={r.logo.w} height={r.logo.h} className={styles.logo} />
                <span className={styles.status} data-status={r.status === "Tamamlandı" ? "done" : "ongoing"}>
                  {r.status}
                </span>
              </div>
              <h3 className={styles.rowTitle}>
                <Link href={referenceHref(r)}>{r.title}</Link>
              </h3>
              <p className={styles.summary}>{r.summary}</p>
              <ul className={styles.works} aria-label="Yapılan işler">
                {r.works.map((w) => (
                  <li key={w.title} className={styles.work}>
                    <span className={styles.step}>{w.step}</span>
                    {w.title}
                  </li>
                ))}
              </ul>
              <Link href={referenceHref(r)} className={styles.go}>
                Projeyi inceleyin
              </Link>
            </li>
          ))}
        </ol>

        <div className={styles.media} aria-hidden="true">
          <div className={styles.frame}>
            {items.map((r, i) => (
              <Image
                key={r.slug}
                src={r.image}
                alt=""
                fill
                sizes="(max-width: 1100px) 100vw, 40vw"
                quality={85}
                className={styles.frameImg}
                data-active={i === active || undefined}
              />
            ))}
            <span className={styles.caption}>
              {items[active].client}
              <span>{items[active].status}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
