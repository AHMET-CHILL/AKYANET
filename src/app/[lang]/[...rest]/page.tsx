import { notFound } from "next/navigation";

/**
 * Dil öneki altındaki bilinmeyen adresler: kök düzen [lang] içinde olduğu için
 * genel not-found yerine bu yakalayıcı [lang]/not-found.tsx'i gösterir.
 */
export default function CatchAll() {
  notFound();
}
