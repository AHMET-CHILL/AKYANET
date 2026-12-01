import { lang } from "next/root-params";
import { DEFAULT_LOCALE, isLocale, type Locale } from "./config";

/**
 * Sunucu bileşenlerinde geçerli dil: kök rota parametresinden (app/[lang]).
 * Prop olarak taşımaya gerek yok; her sunucu bileşeni çağırabilir.
 */
export async function getLocale(): Promise<Locale> {
  const l = await lang();
  return isLocale(l) ? l : DEFAULT_LOCALE;
}
