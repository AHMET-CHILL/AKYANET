"use client";

import Image from "next/image";
import { Link, useLocale } from "@/i18n/client";
import { referencesIn } from "@/i18n/data";
import { referenceText } from "@/i18n/home";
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
  const locale = useLocale();
  const titles = new Map(referencesIn(locale).map((item) => [item.slug, item.title]));
  const shown = items.map((item) => ({
    ...item,
    ...referenceText(item, locale),
    title: titles.get(item.slug) ?? item.title,
    href: referenceHref(item),
  }));
  const ui =
    locale === "en"
      ? { title: "What we deliver on site", lead: "How the work we design, build and measure translates into public and corporate data centres.", more: "20 more projects across four continents: view all projects", works: "Work delivered", go: "View project" }
      : locale === "it"
        ? { title: "I nostri interventi sul campo", lead: "Il risultato nei data center pubblici e aziendali dei lavori che progettiamo, realizziamo e misuriamo.", more: "Altri 20 progetti in quattro continenti: tutti i progetti", works: "Interventi realizzati", go: "Scoprite il progetto" }
        : { title: "Sahada yaptıklarımız", lead: "Tasarladığımız, kurduğumuz ve ölçtüğümüz işlerin kamu ve kurumsal veri merkezlerindeki karşılığı.", more: "Dört kıtada 20 proje daha: tüm projelerimiz", works: "Yapılan işler", go: "Projeyi inceleyin" };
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
          {ui.title}
        </h2>
        <p className={styles.lead}>
          {ui.lead}
        </p>
        <Link href="/projeler" className={styles.more}>
          {ui.more}
        </Link>
      </header>

      <div className={styles.grid}>
        <ol className={styles.list}>
          {shown.map((r, i) => (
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
                <Link href={r.href}>{r.title}</Link>
              </h3>
              <p className={styles.summary}>{r.summary}</p>
              <ul className={styles.works} aria-label={ui.works}>
                {r.works.map((w) => (
                  <li key={w.title} className={styles.work}>
                    <span className={styles.step}>{w.label}</span>
                    {w.title}
                  </li>
                ))}
              </ul>
              <Link href={r.href} className={styles.go}>
                {ui.go}
              </Link>
            </li>
          ))}
        </ol>

        <div className={styles.media} aria-hidden="true">
          <div className={styles.frame}>
            {shown.map((r, i) => (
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
              {shown[active].client}
              <span>{shown[active].status}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
