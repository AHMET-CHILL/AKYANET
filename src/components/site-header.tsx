"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { Link, useLocale } from "@/i18n/client";
import { brandsIn, catalogSectorsIn, familiesIn, groupName, projectsIn, referencesIn, sectorsIn, subTitle } from "@/i18n/data";
import { dict } from "@/i18n/dict";
import { visibleProjects } from "@/lib/catalog";
import { referenceHref } from "@/lib/references";
import { sectorDetails } from "@/lib/sector-details";
import { sectorGroups } from "@/lib/sectors";
import { subGroups } from "@/lib/solution-menu";
import { solutionGroups } from "@/lib/solutions";
import { AkyaLogo } from "./akya-logo";
import { SiteSearch } from "./site-search";
import { GLOBAL_PATH, globalCountries, globalProjects } from "@/lib/global";
import { LanguageSwitcher } from "./language-switcher";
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

/** Menüler geçerli dilde kurulur (dil başına bir kez) */
const menuCache = new Map<Locale, Record<Menu, { label: string; groups: Group[] }>>();
function menusFor(l: Locale): Record<Menu, { label: string; groups: Group[] }> {
  const hit = menuCache.get(l);
  if (hit) return hit;
  const t = dict[l].nav;
  const families = familiesIn(l);
  const famBySlug = (slug: string) => families.find((f) => f.slug === slug);
  const secs = sectorsIn(l);
  const projects = projectsIn(l).filter((p) => visibleProjects.some((v) => v.slug === p.slug));
  const refs = referencesIn(l);
  const menus: Record<Menu, { label: string; groups: Group[] }> = {
    cozumler: {
      label: t.solutions,
      groups: solutionGroups.map((g) => ({
        title: groupName(g, l),
        entries: families
          .filter((f) => f.group === g)
          .map((f) => ({
            key: f.slug,
            name: f.name,
            href: `/cozumler/${f.slug}`,
            text: f.summary,
            image: f.image,
            meta: t.subs(f.subs.length),
            links: subGroups(f.slug).map((sg) => ({
              title: sg.title ? groupName(sg.title, l) : null,
              links: sg.subs.map((x) => ({ name: subTitle(x.slug, x.title, l), href: `/cozumler/${f.slug}/${x.slug}` })),
            })),
          })),
      })),
    },
    sektorler: {
      label: t.sectors,
      groups: sectorGroups.map((g) => ({
        title: groupName(g.title, l),
        entries: g.slugs.map((slug) => {
          const s = secs.find((x) => x.slug === slug)!;
          return {
            key: s.slug,
            name: s.name,
            href: `/sektorler/${s.slug}`,
            text: s.summary,
            links: [
              {
                title: t.sectorFamilies,
                links: (sectorDetails[s.slug]?.solutions ?? []).flatMap((slug) => {
                  const f = famBySlug(slug);
                  return f ? [{ name: f.name, href: `/cozumler/${f.slug}` }] : [];
                }),
              },
            ],
          };
        }),
      })),
    },
    markalar: {
      label: t.brands,
      groups: [
        {
          title: null,
          entries: brandsIn(l).map((b) => ({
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
      label: t.projects,
      groups: [
        {
          title: t.globalProjects,
          entries: catalogSectorsIn(l)
            .filter((sec) => projects.some((p) => p.sector === sec.slug))
            .map((sec) => {
              const items = projects.filter((p) => p.sector === sec.slug);
              return {
                key: sec.slug,
                name: sec.name,
                href: sec.slug === "arge" ? "/projeler/ar-ge-portfoyu" : `/projeler?sektor=${sec.slug}`,
                text: sec.intro,
                meta: t.projectCount(items.length),
                links: [{ title: null, links: items.map((p) => ({ name: `${p.client}: ${p.title}`, href: `/projeler/${p.slug}` })) }],
              };
            }),
        },
        {
          title: t.abroad,
          entries: [
            {
              key: "global",
              name: "AKYA Global",
              href: GLOBAL_PATH,
              text: t.globalText,
              image: "/markalar/akya-global-kure.jpg",
              meta: t.countryCount(globalCountries.length),
              links: [
                {
                  title: null,
                  links: projects
                    .filter((p) => globalProjects.some((g) => g.key === p.slug))
                    .map((p) => ({ name: `${p.client}: ${p.title}`, href: `/projeler/${p.slug}` })),
                },
              ],
            },
          ],
        },
        {
          title: t.dataCentre,
          entries: [
            {
              key: "referanslar",
              name: t.dcRefs,
              href: "/referanslar",
              text: t.dcRefsText,
              image: "/projeler/rtuk-koridor.jpeg",
              meta: t.projectCount(refs.length),
              links: [{ title: null, links: refs.map((r) => ({ name: r.title, href: referenceHref(r) })) }],
            },
          ],
        },
      ],
    },
  };
  menuCache.set(l, menus);
  return menus;
}

const MENU_KEYS: Menu[] = ["cozumler", "sektorler", "markalar", "projeler"];
const solutionCount = familiesIn("tr").reduce((n, f) => n + f.subs.length, 0);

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
  const locale = useLocale();
  const t = dict[locale].nav;
  const MENUS = menusFor(locale);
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
      data-sheet={sheet || undefined}
    >
      <div className={styles.bar}>
        <Link href="/" className={styles.brand} aria-label={t.home} onClick={close}>
          <AkyaLogo className={styles.logo} />
        </Link>

        <nav className={styles.nav} aria-label={t.main}>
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
            {t.references}
          </Link>
          <Link href="/hakkimizda" className={styles.link} onClick={close} onPointerEnter={hoverClose}>
            {t.about}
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
            {t.cta}
          </Link>
          <button
            type="button"
            className={styles.burger}
            aria-label={sheet ? t.closeMenu : t.openMenu}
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

      <div className={styles.languageEdge}>
        <LanguageSwitcher compact onOpen={close} />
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
                      {t.allSolutions(solutionCount)}
                    </Link>
                  )}
                  {m === "projeler" && (
                    <Link href="/projeler" className={styles.allLink} onClick={close}>
                      {t.allProjects(16, visibleProjects.length)}
                    </Link>
                  )}
                  {m === "markalar" && (
                    <Link href="/markalar" className={styles.allLink} onClick={close}>
                      {t.allBrands}
                    </Link>
                  )}
                  {m === "sektorler" && (
                    <Link href="/sektorler" className={styles.allLink} onClick={close}>
                      {t.allSectorsMap}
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
                          {t.goTo(cur.name)}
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
                        {t.goTo(e.name)}
                      </Link>
                    </details>
                  ))}
                </div>
              ))}
            </details>
          ))}

          <nav className={styles.sheetLinks} aria-label={t.otherPages}>
            <Link href="/cozumler" onClick={close}>
              {t.allSolutionsShort}
            </Link>
            <Link href="/sektorler" onClick={close}>
              {t.allSectors}
            </Link>
            <Link href="/markalar" onClick={close}>
              {t.allBrands}
            </Link>
            <Link href="/referanslar" onClick={close}>
              {t.references}
            </Link>
            <Link href="/hakkimizda" onClick={close}>
              {t.about}
            </Link>
          </nav>

          <div className={styles.sheetLang}>
            <LanguageSwitcher inline onOpen={() => undefined} />
          </div>
          <Link href="/iletisim" className={`${styles.cta} ${styles.sheetCta}`} onClick={close}>
            {t.cta}
          </Link>
        </div>
      </div>
    </header>
  );
}
