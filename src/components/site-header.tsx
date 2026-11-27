"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { brands } from "@/lib/brands";
import { catalogSectors, visibleProjects } from "@/lib/catalog";
import { referenceHref, references } from "@/lib/references";
import { sectorDetails } from "@/lib/sector-details";
import { sectorGroups, sectors } from "@/lib/sectors";
import { subGroups } from "@/lib/solution-menu";
import { familyBySlug, solutionFamilies, solutionGroups } from "@/lib/solutions";
import { AkyaLogo } from "./akya-logo";
import { SiteSearch } from "./site-search";
import { GLOBAL_PATH, globalCountries, globalProjects } from "@/lib/global";
import styles from "./site-header.module.css";

type Menu = "cozumler" | "sektorler" | "markalar" | "projeler";

/** Önizlemedeki bağlantı listeleri (alanın alt çözümleri, sektörün çözüm alanları) */
type LinkGroup = { title: string | null; links: { name: string; href: string }[] };
/** Bir menünün satırı: önizlemede gösterilecek her şey (metinler canlı siteden) */
type Entry = {
  key: string;
  name: string;
  href: string;
  text: string;
  image?: string;
  meta?: string;
  brand?: boolean;
  links?: LinkGroup[];
};
type Group = { title: string | null; entries: Entry[] };

const MENUS: Record<Menu, { label: string; groups: Group[] }> = {
  cozumler: {
    label: "Çözümler",
    groups: solutionGroups.map((g) => ({
      title: g,
      entries: solutionFamilies
        .filter((f) => f.group === g)
        .map((f) => ({
          key: f.slug,
          name: f.name,
          href: `/cozumler/${f.slug}`,
          text: f.summary,
          image: f.image,
          meta: `${f.subs.length} alt çözüm`,
          links: subGroups(f.slug).map((sg) => ({
            title: sg.title,
            links: sg.subs.map((x) => ({ name: x.title, href: `/cozumler/${f.slug}/${x.slug}` })),
          })),
        })),
    })),
  },
  sektorler: {
    label: "Sektörler",
    groups: sectorGroups.map((g) => ({
      title: g.title,
      entries: g.slugs.map((slug) => {
        const s = sectors.find((x) => x.slug === slug)!;
        return {
          key: s.slug,
          name: s.name,
          href: `/sektorler/${s.slug}`,
          text: s.summary,
          links: [
            {
              title: "Bu sektördeki çözüm alanları",
              links: (sectorDetails[s.slug]?.solutions ?? []).flatMap((slug) => {
                const f = familyBySlug(slug);
                return f ? [{ name: f.name, href: `/cozumler/${f.slug}` }] : [];
              }),
            },
          ],
        };
      }),
    })),
  },
  markalar: {
    label: "Markalar",
    groups: [
      {
        title: null,
        entries: brands.map((b) => ({
          key: b.slug,
          name: b.name,
          href: `/markalar/${b.slug}`,
          text: b.summary,
          image: b.hero,
          meta: b.field,
          brand: true,
        })),
      },
    ],
  },
  projeler: {
    label: "Projeler",
    groups: [
      {
        title: "Küresel projeler",
        entries: catalogSectors
          .filter((sec) => visibleProjects.some((p) => p.sector === sec.slug))
          .map((sec) => {
            const items = visibleProjects.filter((p) => p.sector === sec.slug);
            return {
              key: sec.slug,
              name: sec.name,
              href: sec.slug === "arge" ? "/projeler/ar-ge-portfoyu" : `/projeler?sektor=${sec.slug}`,
              text: sec.intro,
              meta: `${items.length} proje`,
              links: [
                {
                  title: null,
                  links: items.map((p) => ({ name: `${p.client}: ${p.title}`, href: `/projeler/${p.slug}` })),
                },
              ],
            };
          }),
      },
      {
        title: "Yurt dışı",
        entries: [
          {
            key: "global",
            name: "AKYA Global",
            href: GLOBAL_PATH,
            text: "Türkiye dışında Avrupa, Orta Doğu, Afrika ve Amerika'da yürüttüğümüz projeler.",
            image: "/markalar/akya-global-kure.jpg",
            meta: `${globalCountries.length} ülke`,
            links: [{ title: null, links: globalProjects.map((p) => ({ name: `${p.client}: ${p.title}`, href: p.href! })) }],
          },
        ],
      },
      {
        title: "Veri merkezi",
        entries: [
          {
            key: "referanslar",
            name: "Veri merkezi referansları",
            href: "/referanslar",
            text: "Kamu ve kurumsal veri merkezlerinde tamamladığımız ve sürdürdüğümüz projeler.",
            image: "/projeler/rtuk-koridor.jpeg",
            meta: `${references.length} proje`,
            links: [{ title: null, links: references.map((r) => ({ name: r.title, href: referenceHref(r) })) }],
          },
        ],
      },
    ],
  },
};

const MENU_KEYS = Object.keys(MENUS) as Menu[];

/**
 * Ana sayfadaysak marka bağlantısı, şeritteki aynı yakınlaşmayla açılır:
 * sahne isteği üstlenirse olayı iptal eder, biz de normal gezinmeyi durdururuz.
 */
function openBrand(e: React.MouseEvent, slug: string) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
  const ev = new CustomEvent("akya:brand", { detail: { slug }, cancelable: true });
  window.dispatchEvent(ev);
  if (ev.defaultPrevented) e.preventDefault();
}

function Chevron() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" className={styles.chevron}>
      <path d="M2 3.75 5 6.75l3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/** Önizlemedeki bağlantı listeleri: grup adı ve altında bağlantılar */
function LinkGroups({ groups, onClick }: { groups: LinkGroup[]; onClick: () => void }) {
  return (
    <div className={styles.linkGroups} data-single={groups.length === 1 || undefined}>
      {groups.map((g) => (
        <div key={g.title ?? "tek"} className={styles.linkGroup}>
          {g.title && <p className={styles.linkGroupName}>{g.title}</p>}
          <ul>
            {g.links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={onClick}>
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/**
 * Üst menü. Açılır menü ayrı bir kart olarak belirmez: başlık çubuğu aynı beyaz
 * yüzeyle aşağı uzar, sağ alt köşesi kesik ("Biz kimiz" kartlarıyla aynı dil).
 * Solda grup ve satırlar (yalnız adlar), sağda üzerine gelinen satırın önizlemesi:
 * gerçek görseli, canlı sitedeki tanımı, sayfa bağlantısı ve altında alanın
 * gruplu alt çözümleri (sektörde: o sektördeki çözüm alanları). Satırlar yer
 * değiştirmez; yalnız önizleme değişir.
 */
export function SiteHeader() {
  const [open, setOpen] = useState<Menu | null>(null);
  const [active, setActive] = useState<Record<Menu, number>>({ cozumler: 0, sektorler: 0, markalar: 0, projeler: 0 });
  const [sheet, setSheet] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Esc ve dışarı tıklama açık menüyü kapatır
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    const onDown = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [open]);

  // Mobil menü açıkken sayfa kaymaz
  useEffect(() => {
    if (!sheet) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSheet(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [sheet]);

  // Fareyle üzerine gelince açılır; kısa gecikmeyle kapanır (menüler arası geçişte titremez)
  const hoverOpen = (m: Menu) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(closeTimer.current);
    setOpen(m);
  };
  const keepOpen = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") window.clearTimeout(closeTimer.current);
  };
  const hoverClose = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(null), 180);
  };
  // Fareli cihazda tıklama açık menüyü kapatmasın; klavye ve dokunmatikte aç/kapa
  const toggle = (m: Menu) => (e: React.MouseEvent) => {
    if (e.detail > 0 && window.matchMedia("(hover: hover)").matches) {
      window.clearTimeout(closeTimer.current);
      setOpen(m);
      return;
    }
    setOpen((v) => (v === m ? null : m));
  };
  const close = () => {
    setOpen(null);
    setSheet(false);
  };
  const pick = (m: Menu, i: number) => setActive((a) => (a[m] === i ? a : { ...a, [m]: i }));
  // Fare satırın üzerinde kısa bir an durunca seçilir: önizlemeye çapraz giderken
  // yoldan geçilen satırlar önizlemeyi değiştirmez
  const pickTimer = useRef<number | undefined>(undefined);
  const pickSoon = (m: Menu, i: number) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(pickTimer.current);
    pickTimer.current = window.setTimeout(() => pick(m, i), 110);
  };
  const pickCancel = () => window.clearTimeout(pickTimer.current);

  return (
    <header
      ref={headerRef}
      className={styles.header}
      data-scrolled={scrolled || sheet || undefined}
      data-menu={open || undefined}
    >
      <div className={styles.bar}>
        <Link href="/" className={styles.brand} aria-label="AKYA Group ana sayfa" onClick={close}>
          <AkyaLogo className={styles.logo} />
        </Link>

        <nav className={styles.nav} aria-label="Ana menü">
          {MENU_KEYS.map((m) => (
            <button
              key={m}
              type="button"
              className={styles.link}
              aria-expanded={open === m}
              aria-controls={`menu-${m}`}
              onClick={toggle(m)}
              onPointerEnter={hoverOpen(m)}
              onPointerLeave={hoverClose}
            >
              {MENUS[m].label}
              <Chevron />
            </button>
          ))}
          <Link href="/referanslar" className={styles.link} onClick={close} onPointerEnter={hoverClose}>
            Referanslar
          </Link>
          <Link href="/hakkimizda" className={styles.link} onClick={close} onPointerEnter={hoverClose}>
            Hakkımızda
          </Link>
        </nav>

        <div className={styles.actions}>
          <SiteSearch
            onOpen={() => {
              close();
              setSheet(false);
            }}
          />
          <Link href="/iletisim" className={styles.cta} onClick={close}>
            Projenizi konuşalım
          </Link>
          <button
            type="button"
            className={styles.burger}
            aria-label={sheet ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={sheet}
            aria-controls="menu-mobil"
            data-open={sheet || undefined}
            onClick={() => setSheet((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Geniş ekran: başlığın aşağı uzayan kısmı */}
      <div className={styles.drop} data-open={open || undefined} onPointerEnter={keepOpen} onPointerLeave={hoverClose}>
        <div className={styles.dropInner}>
          {MENU_KEYS.map((m) => {
            const menu = MENUS[m];
            const all = menu.groups.flatMap((g) => g.entries);
            const cur = all[active[m]];
            let n = -1;
            return (
              <div key={m} id={`menu-${m}`} className={styles.pane} data-menu={m} hidden={open !== m}>
                <div className={styles.groups}>
                  {menu.groups.map((g) => (
                    <div key={g.title ?? "tek"} className={styles.group} data-flat={g.title === null || undefined}>
                      {g.title && <p className={styles.groupName}>{g.title}</p>}
                      <ul className={styles.entries}>
                        {g.entries.map((e) => {
                          n += 1;
                          const i = n;
                          return (
                            <li key={e.key}>
                              <Link
                                href={e.href}
                                className={styles.entry}
                                data-active={active[m] === i || undefined}
                                onPointerEnter={pickSoon(m, i)}
                                onPointerLeave={pickCancel}
                                onFocus={() => pick(m, i)}
                                onClick={(ev) => {
                                  if (e.brand) openBrand(ev, e.key);
                                  close();
                                }}
                              >
                                {g.title === null && e.meta ? (
                                  <>
                                    <span>{e.name}</span>
                                    <span className={styles.entryMeta}>{e.meta}</span>
                                  </>
                                ) : (
                                  e.name
                                )}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                  {m === "cozumler" && (
                    <Link href="/cozumler" className={styles.allLink} onClick={close}>
                      Tüm çözüm alanları ve 61 çözüm
                    </Link>
                  )}
                  {m === "projeler" && (
                    <Link href="/projeler" className={styles.allLink} onClick={close}>
                      Tüm projeler: 16 ülke, 20 proje
                    </Link>
                  )}
                  {m === "markalar" && (
                    <Link href="/markalar" className={styles.allLink} onClick={close}>
                      Tüm markalar
                    </Link>
                  )}
                  {m === "sektorler" && (
                    <Link href="/sektorler" className={styles.allLink} onClick={close}>
                      Tüm sektörler ve kapsam haritası
                    </Link>
                  )}
                </div>

                <div className={styles.preview}>
                  <div className={styles.previewHead}>
                    {/* Görsel yalnız o satırın görseli varsa (Projeler'de sektörlerin görseli yok) */}
                    {cur.image && (
                      <div className={styles.shots}>
                        {all.map((e, i) =>
                          e.image ? (
                            <Image
                              key={e.key}
                              src={e.image}
                              alt=""
                              fill
                              sizes="420px"
                              className={styles.shot}
                              data-on={i === active[m] || undefined}
                            />
                          ) : null,
                        )}
                      </div>
                    )}
                    <div>
                      <p className={styles.previewText} data-large={!cur.image || undefined}>
                        {cur.text}
                      </p>
                      <p className={styles.previewFoot}>
                        <Link
                          href={cur.href}
                          className={styles.previewLink}
                          onClick={(ev) => {
                            if (cur.brand) openBrand(ev, cur.key);
                            close();
                          }}
                        >
                          {cur.name} sayfasına gidin
                        </Link>
                        {cur.meta && !cur.brand && <span>{cur.meta}</span>}
                      </p>
                    </div>
                  </div>
                  {cur.links && <LinkGroups groups={cur.links} onClick={close} />}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobil: menünün altından tam ekran açılan liste */}
      <div id="menu-mobil" className={styles.sheet} data-open={sheet || undefined} hidden={!sheet}>
        <div className={styles.sheetInner}>
          {MENU_KEYS.map((m) => (
            <details key={m} className={styles.acc}>
              <summary>
                {MENUS[m].label}
                <Chevron />
              </summary>
              {MENUS[m].groups.map((g) => (
                <div key={g.title ?? "tek"} className={styles.sheetGroup}>
                  {g.title && <p className={styles.groupName}>{g.title}</p>}
                  {g.entries.map((e) => (
                    <details key={e.key} className={styles.sheetEntry}>
                      <summary>{e.name}</summary>
                      <p>{e.text}</p>
                      {e.links && <LinkGroups groups={e.links} onClick={close} />}
                      <Link
                        href={e.href}
                        className={styles.previewLink}
                        onClick={(ev) => {
                          if (e.brand) openBrand(ev, e.key);
                          close();
                        }}
                      >
                        {e.name} sayfasına gidin
                      </Link>
                    </details>
                  ))}
                </div>
              ))}
            </details>
          ))}

          <nav className={styles.sheetLinks} aria-label="Diğer sayfalar">
            <Link href="/cozumler" onClick={close}>
              Tüm çözüm alanları
            </Link>
            <Link href="/sektorler" onClick={close}>
              Tüm sektörler
            </Link>
            <Link href="/markalar" onClick={close}>
              Tüm markalar
            </Link>
            <Link href="/referanslar" onClick={close}>
              Referanslar
            </Link>
            <Link href="/hakkimizda" onClick={close}>
              Hakkımızda
            </Link>
          </nav>

          <Link href="/iletisim" className={`${styles.cta} ${styles.sheetCta}`} onClick={close}>
            Projenizi konuşalım
          </Link>
        </div>
      </div>
    </header>
  );
}
