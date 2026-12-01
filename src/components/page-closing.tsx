import { Link } from "@/i18n/client";
import fam from "@/app/[lang]/cozumler/[slug]/page.module.css";
import { ClosingBackdrop } from "@/components/closing-backdrop";
import { dict } from "@/i18n/dict";
import { getLocale } from "@/i18n/server";

/** Sayfaların son bölümü: lacivert kapanış, iletişim ve telefon */
export async function PageClosing({ title, text, action }: { title: string; text: string; action?: string }) {
  const cta = action ?? dict[await getLocale()].nav.cta;
  return (
    <section className={fam.closingWrap} aria-labelledby="kapanis-baslik">
      <div className={fam.closing}>
        <ClosingBackdrop />
        <div>
          <h2 id="kapanis-baslik" className={fam.closingTitle}>
            {title}
          </h2>
          <p className={fam.closingText}>{text}</p>
        </div>
        <div className={fam.closingActions}>
          <Link href="/iletisim" className={fam.primary}>
            {cta}
          </Link>
          <a href="tel:+903125112222" className={fam.phone}>
            0312 511 22 22
          </a>
        </div>
      </div>
    </section>
  );
}
