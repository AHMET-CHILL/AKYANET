"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { queryWords, rankPages } from "@/lib/search";
import { fold } from "@/lib/text";
import type { SitePage } from "@/lib/site-index";
import styles from "./site-search.module.css";

/** Kutu boşken: bölümler ve sık aranan kelimeler */
const SECTIONS = [
  { href: "/cozumler", title: "Çözümler", text: "8 alan, 61 çözüm" },
  { href: "/projeler", title: "Projeler", text: "16 ülkede 20 proje" },
  { href: "/referanslar", title: "Referanslar", text: "Veri merkezi projeleri" },
  { href: "/iletisim", title: "İletişim", text: "Projenizi konuşalım" },
];
const SUGGESTIONS = ["Veri merkezi", "DCIM", "Termal test", "UPS", "Zayıf akım", "Karbon", "RTÜK"];

/** Sayfa listesi yalnız arama ilk açıldığında yüklenir (menü paketini büyütmez) */
let pagesPromise: Promise<SitePage[]> | null = null;
const loadPages = () => (pagesPromise ??= import("@/lib/site-index").then((m) => m.sitePages()));

/** Kutunun köşeleri: sitedeki kartlarla aynı (yuvarlak 6, sağ üst kesik 24) */
const RADIUS = 6;
const CUT = 24;

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeInOut = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);

/**
 * Yuvarlak köşeli dikdörtgen; sağ üst köşe `s` ile yaydan düz kesiğe döner.
 * Yarıçap kısa kenarın yarısıyken şekil daire (ya da hap) olur.
 */
function shape(x: number, y: number, w: number, h: number, r: number, cut: number, s: number) {
  const k = Math.max(r, cut);
  const ax = x + w - k; // köşenin başladığı nokta (üst kenarda)
  const by = y + k; // köşenin bittiği nokta (sağ kenarda)
  // Kontrol noktaları: s=0'da çeyrek daire, s=1'de düz kesik
  const c1 = [lerp(ax + k * 0.5523, ax + k / 3, s), lerp(y, y + k / 3, s)];
  const c2 = [lerp(x + w, ax + (2 * k) / 3, s), lerp(by - k * 0.5523, y + (2 * k) / 3, s)];
  return (
    `M${x + r},${y}H${ax}C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${x + w},${by}` +
    `V${y + h - r}A${r},${r} 0 0 1 ${x + w - r},${y + h}H${x + r}A${r},${r} 0 0 1 ${x},${y + h - r}` +
    `V${y + r}A${r},${r} 0 0 1 ${x + r},${y}Z`
  );
}

/** Geçişin iki ucu: büyütecin ekrandaki yeri ve kutunun yeri */
type Geo = {
  lens: { x: number; y: number; r: number };
  handle: [number, number, number, number];
  box: { x: number; y: number; w: number; h: number; field: number; inset: number };
};

/**
 * Menüdeki büyüteç. Tıklayınca (ya da Ctrl/⌘+K, "/") büyütecin kendi
 * çizgileri arama kutusuna dönüşür: mercek önce arama çubuğu boyunda bir
 * hapa, sonra kutuya açılır; sap da kayıp kutunun ayırıcı çizgisi olur.
 * Kapanırken aynı çizgiler büyütece geri döner. Arka plan bulanıklaşır.
 */
export function SiteSearch({ onOpen }: { onOpen?: () => void }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [pages, setPages] = useState<SitePage[] | null>(null);
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const outlineRef = useRef<SVGPathElement>(null);
  const ruleRef = useRef<SVGLineElement>(null);
  const morphRef = useRef<SVGSVGElement>(null);
  const raf = useRef(0);
  const closing = useRef(false);
  const router = useRouter();
  const id = useId();

  const words = queryWords(q);
  const searching = q.trim().length > 0;
  const ranked = pages ? rankPages(pages, words, { limit: 8 }) : [];
  const results = ranked;
  const byPath = new Map((pages ?? []).map((p) => [p.path, p]));
  /** Üst sayfalar (kökten aşağı): sonucun sitede nerede durduğu */
  const parents = (p: SitePage) => {
    const seg = p.path.split("/").filter(Boolean);
    return seg
      .slice(0, -1)
      .map((_, i) => byPath.get("/" + seg.slice(0, i + 1).join("/")))
      .filter((x): x is SitePage => !!x);
  };
  const parentPath = (path: string) => path.slice(0, path.lastIndexOf("/")) || "/";
  const childrenOf = (path: string) => (pages ?? []).filter((x) => x.path !== path && parentPath(x.path) === path);
  /**
   * Önizlemedeki ilgili sayfalar: sayfanın alt sayfaları; alt sayfası yoksa
   * aynı üst sayfadaki kardeşleri. Kullanıcı aradığının çevresini görür.
   */
  const related = (p: SitePage) => {
    const kids = childrenOf(p.path);
    if (kids.length) return { label: "Bu sayfanın altında", items: kids };
    const up = parentPath(p.path);
    return {
      label: `${byPath.get(up)?.title ?? p.section} altında`,
      items: up === "/" ? [] : childrenOf(up).filter((x) => x.path !== p.path),
    };
  };
  const crumb = (p: SitePage) => parents(p).map((x) => x.title);
  const current = searching ? results[active] : undefined;
  const reduce = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const measure = (): Geo | null => {
    const lens = triggerRef.current?.querySelector("svg");
    const panel = panelRef.current;
    const field = fieldRef.current;
    if (!lens || !panel || !field) return null;
    const i = lens.getBoundingClientRect();
    const u = i.width / 24; // simge 24 birimlik çizim
    const p = panel.getBoundingClientRect();
    return {
      lens: { x: i.left + 10.5 * u, y: i.top + 10.5 * u, r: 6.5 * u },
      handle: [i.left + 15.4 * u, i.top + 15.4 * u, i.left + 20 * u, i.top + 20 * u],
      box: {
        x: p.left,
        y: p.top,
        w: p.width,
        h: p.height,
        field: field.offsetHeight,
        inset: parseFloat(getComputedStyle(field).paddingLeft),
      },
    };
  };

  /** t=0 büyüteç, t=1 kutu */
  const draw = (g: Geo, t: number) => {
    const outline = outlineRef.current;
    const rule = ruleRef.current;
    if (!outline || !rule) return;
    const a = easeInOut(clamp(t / 0.55)); // mercek kayar ve arama çubuğu olur
    const b = easeInOut(clamp((t - 0.35) / 0.55)); // çubuk aşağı açılıp kutu olur (t=0.9'da tamam)
    const { lens, handle, box } = g;
    const w = lerp(2 * lens.r, box.w, a);
    const bar = lerp(2 * lens.r, box.field, a); // arama çubuğunun yüksekliği
    const h = bar + (box.h - box.field) * b;
    const x = lerp(lens.x - lens.r, box.x, a);
    const y = lerp(lens.y - lens.r, box.y, a);
    // Köşe yarıçapı çubuğunkinden kutununkine iner; kutu uzarken köşeler şişmez
    const r = lerp(Math.min(w, bar) / 2, RADIUS, b);
    outline.setAttribute("d", shape(x, y, w, h, r, CUT * b, b));
    outline.style.fillOpacity = String(clamp((t - 0.3) / 0.4));
    // Son anda mavi çizgi söner: kutunun kendi kenarı yok, yalnız kesik köşesi mavi
    const fade = 1 - clamp((t - 0.75) / 0.2);
    outline.style.strokeOpacity = String(fade);
    rule.style.strokeOpacity = String(0.2 + 0.8 * fade);
    const ry = box.y + box.field;
    rule.setAttribute("x1", String(lerp(handle[0], box.x + box.inset, a)));
    rule.setAttribute("y1", String(lerp(handle[1], ry, a)));
    rule.setAttribute("x2", String(lerp(handle[2], box.x + box.w - box.inset, a)));
    rule.setAttribute("y2", String(lerp(handle[3], ry, a)));
  };

  /** Geçişi oynatır; `at` verilirse t o değeri geçtiği karede bir kez çağrılır */
  const run = (g: Geo, from: number, to: number, ms: number, at?: { t: number; fn: () => void }) =>
    new Promise<void>((done) => {
      cancelAnimationFrame(raf.current);
      const t0 = performance.now();
      let fired = false;
      const step = (t: number) => {
        draw(g, t);
        if (at && !fired && t >= at.t) {
          fired = true;
          at.fn();
        }
      };
      const tick = (now: number) => {
        const k = clamp((now - t0) / ms);
        step(lerp(from, to, k));
        if (k < 1) raf.current = requestAnimationFrame(tick);
        else done();
      };
      step(from);
      raf.current = requestAnimationFrame(tick);
    });

  const show = () => {
    if (open) return;
    onOpen?.();
    closing.current = false;
    setOpen(true);
    loadPages().then(setPages);
  };

  const hide = (then?: () => void) => {
    if (!open || closing.current) return;
    closing.current = true;
    const finish = () => {
      cancelAnimationFrame(raf.current);
      setOpen(false);
      setQ("");
      setActive(0);
      closing.current = false;
      then?.();
      if (!then) triggerRef.current?.focus({ preventScroll: true });
    };
    const g = measure();
    const frame = frameRef.current;
    if (!g || !frame || reduce()) return finish();
    // Kutu çizgilerine döner, çizgiler büyütece geri çekilir
    overlayRef.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, easing: "ease", fill: "forwards" });
    frame.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, fill: "forwards" });
    morphRef.current?.setAttribute("data-on", "");
    run(g, 1, 0, 420).then(finish);
  };

  // Açılış: büyütecin çizgileri kutuya dönüşür, sonra içerik belirir
  useLayoutEffect(() => {
    if (!open) return;
    const frame = frameRef.current;
    const morph = morphRef.current;
    inputRef.current?.focus({ preventScroll: true });
    const g = measure();
    if (!frame || !morph || !g || reduce()) {
      frame?.removeAttribute("data-hidden");
      return;
    }
    morph.setAttribute("data-on", "");
    overlayRef.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 360, easing: "ease" });
    // Şekil t=0.9'da kutuya oturur: içerik o karede belirmeye başlar, boş kutu beklemez
    const reveal = () => {
      if (closing.current) return;
      frame.removeAttribute("data-hidden");
      frame.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease" });
      panelRef.current?.querySelector<HTMLElement>("[data-body]")?.animate(
        [
          { opacity: 0, transform: "translateY(4px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 260, delay: 40, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)", fill: "backwards" },
      );
    };
    // Çizgiler, kutu tam görünür olunca kaldırılır
    run(g, 0, 1, 760, { t: 0.9, fn: reveal })
      .then(() => Promise.all(frame.getAnimations().map((x) => x.finished)))
      .finally(() => {
        if (!closing.current) morph.removeAttribute("data-on");
      });
    return () => cancelAnimationFrame(raf.current);
    // measure/run yalnız ref okur; açılışta bir kez çalışır
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  /*
   * Açıkken sayfa kaymaz. <html>'e overflow:hidden vermiyoruz: kaydırma
   * çubuğu kaybolunca sayfa genişliği değişir, WebGL tuvalleri yeniden
   * boyutlanıp bir kare boş kalır (açılıştaki titremenin sebebi buydu).
   * Bunun yerine örtü üstündeki tekerlek ve dokunma kaydırması durdurulur;
   * yalnız kaydırılabilen sonuç listesi kayar.
   */
  useEffect(() => {
    const overlay = overlayRef.current;
    if (!open || !overlay) return;
    const stop = (e: Event) => {
      const body = bodyRef.current;
      const inside = body?.contains(e.target as Node) && body.scrollHeight > body.clientHeight;
      if (!inside) e.preventDefault();
    };
    overlay.addEventListener("wheel", stop, { passive: false });
    overlay.addEventListener("touchmove", stop, { passive: false });
    return () => {
      overlay.removeEventListener("wheel", stop);
      overlay.removeEventListener("touchmove", stop);
    };
  }, [open]);

  // Kısayollar: Ctrl/⌘+K her yerde, "/" yazı alanı dışındayken
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement | null)?.closest("input, textarea, select, [contenteditable]");
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        triggerRef.current?.click();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (path: string) => hide(() => router.push(path));

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      hide();
    } else if (e.key === "ArrowDown" && results.length) {
      e.preventDefault();
      setActive((a) => (a + 1) % results.length);
    } else if (e.key === "ArrowUp" && results.length) {
      e.preventDefault();
      setActive((a) => (a - 1 + results.length) % results.length);
    } else if (e.key === "Enter" && searching && results[active]) {
      e.preventDefault();
      go(results[active].path);
    }
  };

  const optionId = (i: number) => `${id}-opt-${i}`;
  const onLink = (e: React.MouseEvent, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return; // yeni sekme
    e.preventDefault();
    go(path);
  };

  const dialog = open ? (
    <div ref={overlayRef} className={styles.overlay} onMouseDown={(e) => e.target === e.currentTarget && hide()}>
      <div ref={frameRef} className={styles.frame} data-hidden="">
        <div ref={panelRef} className={styles.panel} role="dialog" aria-modal="true" aria-label="Sitede ara">
          <div ref={fieldRef} className={styles.field}>
            <SearchIcon className={styles.fieldIcon} />
            <input
              ref={inputRef}
              type="search"
              className={styles.input}
              placeholder="Sitede arayın: çözüm, proje, sektör"
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setActive(0);
              }}
              onKeyDown={onInputKey}
              role="combobox"
              aria-expanded={searching && results.length > 0}
              aria-controls={`${id}-list`}
              aria-activedescendant={searching && results[active] ? optionId(active) : undefined}
              autoComplete="off"
              spellCheck={false}
            />
            <button type="button" className={styles.close} onClick={() => hide()} aria-label="Aramayı kapat">
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M5 5l10 10M15 5 5 15" />
              </svg>
            </button>
          </div>

          <div ref={bodyRef} data-body className={styles.body} aria-live="polite">
            {!searching && (
              <div className={styles.start}>
                <div>
                  <p className={styles.label}>Bölümler</p>
                  <ul className={styles.sections}>
                    {SECTIONS.map((x) => (
                      <li key={x.href}>
                        <Link href={x.href} onClick={(e) => onLink(e, x.href)}>
                          <span className={styles.secTitle}>{x.title}</span>
                          <span className={styles.secText}>{x.text}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className={styles.label}>Sık arananlar</p>
                  <ul className={styles.suggest}>
                    {SUGGESTIONS.map((s) => (
                      <li key={s}>
                        <button
                          type="button"
                          onClick={() => {
                            setQ(s);
                            setActive(0);
                            inputRef.current?.focus();
                          }}
                        >
                          {s}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {searching && pages && results.length === 0 && (
              <p className={styles.empty}>
                “{q.trim()}” için sonuç bulunamadı. Başka bir kelime deneyin ya da{" "}
                <Link href="/iletisim" onClick={(e) => onLink(e, "/iletisim")}>
                  bize yazın
                </Link>
                .
              </p>
            )}

            {searching && results.length > 0 && (
              <div className={styles.results}>
                <div id={`${id}-list`} className={styles.list} role="listbox" aria-label="Sonuçlar">
                  {results.map((p, i) => (
                    <Link
                      key={p.path}
                      id={optionId(i)}
                      role="option"
                      aria-selected={i === active}
                      href={p.path}
                      className={styles.item}
                      data-active={i === active || undefined}
                      onMouseEnter={() => setActive(i)}
                      onClick={(e) => onLink(e, p.path)}
                    >
                      <span className={styles.itemTitle}>
                        <Marked text={p.title} words={words} />
                      </span>
                      <span className={styles.itemCrumb}>{[p.section, ...crumb(p).slice(1)].join(" › ")}</span>
                      <span className={styles.itemDesc}>
                        <Marked text={p.description} words={words} />
                      </span>
                    </Link>
                  ))}
                </div>

                {/* Seçili sonucun önizlemesi (geniş ekranda) */}
                {current && (
                  <aside key={current.path} className={styles.preview} aria-label="Seçili sonuç">
                    <p className={styles.previewCrumb}>{[current.section, ...crumb(current).slice(1)].join(" › ")}</p>
                    <p className={styles.previewTitle}>{current.title}</p>
                    <p className={styles.previewText}>{current.description}</p>
                    {(() => {
                      const r = related(current);
                      if (!r.items.length) return null;
                      const shown = r.items.slice(0, 5);
                      return (
                        <div className={styles.related}>
                          <p className={styles.relatedHead}>{r.label}</p>
                          <ul>
                            {shown.map((x) => (
                              <li key={x.path}>
                                <Link href={x.path} onClick={(e) => onLink(e, x.path)}>
                                  {x.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                          {r.items.length > shown.length && (
                            <p className={styles.relatedMore}>ve {r.items.length - shown.length} sayfa daha</p>
                          )}
                        </div>
                      );
                    })()}
                    <div className={styles.previewFoot}>
                      <Link href={current.path} className={styles.previewGo} onClick={(e) => onLink(e, current.path)}>
                        Sayfaya git
                      </Link>
                      <span className={styles.previewKey}>
                        ya da <kbd>Enter</kbd>
                      </span>
                    </div>
                  </aside>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Büyüteçten kutuya dönüşen çizgiler */}
      <svg ref={morphRef} className={styles.morph} aria-hidden="true">
        <path ref={outlineRef} />
        <line ref={ruleRef} />
      </svg>
    </div>
  ) : null;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={styles.trigger}
        data-open={open || undefined}
        aria-label="Sitede ara"
        aria-haspopup="dialog"
        aria-keyshortcuts="Control+K Meta+K /"
        onClick={show}
        onPointerEnter={() => void loadPages()}
        onFocus={() => void loadPages()}
      >
        <SearchIcon className={styles.triggerIcon} />
      </button>
      {/* Menü buzlu cam (backdrop-filter) olduğu için örtü gövdeye taşınır; yoksa menünün içine hapsolur */}
      {dialog && createPortal(dialog, document.body)}
    </>
  );
}

/** Büyüteç: mercek ve sap; üzerine gelince mercek hafifçe tarar */
function SearchIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <g data-lens>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m15.4 15.4 4.6 4.6" />
      </g>
    </svg>
  );
}

/**
 * Aranan kelimelerin geçtiği yerler işaretlenir. Karşılaştırma Türkçe harf
 * ve şapka farkı gözetmeden yapılır (arama ile aynı); harf harf katlanır ki
 * işaretin yeri asıl metinle örtüşsün.
 */
function Marked({ text, words }: { text: string; words: string[] }) {
  const chars = [...text];
  const folded = chars.map((c) => fold(c));
  if (!words.length || folded.some((c) => c.length !== 1)) return <>{text}</>;
  const hay = folded.join("");
  const on = new Array<boolean>(chars.length).fill(false);
  for (const w of words) {
    for (let i = hay.indexOf(w); i !== -1; i = hay.indexOf(w, i + w.length)) {
      for (let j = i; j < i + w.length; j++) on[j] = true;
    }
  }
  const parts: React.ReactNode[] = [];
  let i = 0;
  while (i < chars.length) {
    let j = i;
    while (j < chars.length && on[j] === on[i]) j++;
    const piece = chars.slice(i, j).join("");
    parts.push(on[i] ? <mark key={i}>{piece}</mark> : piece);
    i = j;
  }
  return <>{parts}</>;
}
