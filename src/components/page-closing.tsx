import Link from "next/link";
import fam from "@/app/cozumler/[slug]/page.module.css";
import { ClosingBackdrop } from "@/components/closing-backdrop";

/** Sayfaların son bölümü: lacivert kapanış, iletişim ve telefon */
export function PageClosing({ title, text, action = "Projenizi konuşalım" }: { title: string; text: string; action?: string }) {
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
            {action}
          </Link>
          <a href="tel:+903125112222" className={fam.phone}>
            0312 511 22 22
          </a>
        </div>
      </div>
    </section>
  );
}
