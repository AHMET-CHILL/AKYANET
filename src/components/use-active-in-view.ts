"use client";

import { useEffect, type RefObject } from "react";

/**
 * Yatay kayan sekme çubuğunda etkin öğeyi (aria-current) görünür tutar: dar
 * ekranda sayfa kaydıkça etkin bölüm değişince çubuk da o sekmeye kayar.
 * Yalnız çubuğun kendisi kayar; sayfanın dikey konumu değişmez.
 */
export function useActiveInView(ref: RefObject<HTMLElement | null>, active: unknown) {
  useEffect(() => {
    const bar = ref.current;
    const el = bar?.querySelector<HTMLElement>("[aria-current]");
    if (!bar || !el || bar.scrollWidth <= bar.clientWidth) return;
    const left = el.getBoundingClientRect().left - bar.getBoundingClientRect().left + bar.scrollLeft;
    const pad = 24;
    if (left < bar.scrollLeft + pad || left + el.offsetWidth > bar.scrollLeft + bar.clientWidth - pad) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      bar.scrollTo({ left: Math.max(0, left - pad), behavior: reduce ? "auto" : "smooth" });
    }
  }, [ref, active]);
}
