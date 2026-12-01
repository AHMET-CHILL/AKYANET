"use client";

import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { createContext, useContext, useMemo, type ComponentProps } from "react";
import { DEFAULT_LOCALE, localizePath, type Locale } from "./config";
import { dict } from "./dict";

const LocaleContext = createContext<Locale>(DEFAULT_LOCALE);

/** Kök düzende bir kez: istemci bileşenleri geçerli dili buradan okur */
export function LocaleProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export const useLocale = () => useContext(LocaleContext);

/** Türkçe site içi adresi geçerli dile çeviren fonksiyon */
export function useLocalize() {
  const locale = useLocale();
  return (href: string) => localizePath(href, locale);
}

/**
 * next/link yerine: site içi adresler Türkçe yazılır ("/projeler"), bağlantı
 * geçerli dildeki adrese gider ("/en/projects"). Dış adresler olduğu gibi.
 */
export function Link({ href, ...props }: ComponentProps<typeof NextLink>) {
  const locale = useLocale();
  const to = typeof href === "string" ? localizePath(href, locale) : href;
  return <NextLink href={to} {...props} />;
}

/**
 * router.push / prefetch: Türkçe adres verilir, geçerli dile çevrilir.
 * Nesne sabit tutulur (efekt bağımlılığı olarak kullanılan yerler her
 * çizimde yeniden kurulmasın).
 */
export function useLocalizedRouter() {
  const router = useRouter();
  const locale = useLocale();
  return useMemo(
    () => ({
      ...router,
      push: (href: string, opts?: Parameters<typeof router.push>[1]) => router.push(localizePath(href, locale), opts),
      replace: (href: string, opts?: Parameters<typeof router.replace>[1]) => router.replace(localizePath(href, locale), opts),
      prefetch: (href: string) => router.prefetch(localizePath(href, locale)),
    }),
    [router, locale],
  );
}

/** Arayüz metinleri geçerli dilde */
export function useT() {
  return dict[useLocale()];
}
