import Link from "next/link";
import { AboutIntro } from "@/components/about-intro";
import { FaqSection } from "@/components/faq-section";
import { HeroScene } from "@/components/hero-scene";
import { ReferenceProjects } from "@/components/reference-projects";
import { SolutionRing } from "@/components/solution-ring";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { brandCards } from "@/lib/brand-cards";
import { references } from "@/lib/references";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroScene
          items={brandCards}
          title={
            <>
              Sahadan yazılıma,
              <br />
              tek mühendislik çatısı
            </>
          }
          lead="Veri merkezi, tarım, sağlık, enerji ve yazılımda; markalarımızla altyapıyı tasarlıyor, kuruyor ve ölçüyoruz."
        >
          <div className={styles.ctas}>
            <Link href="/iletisim" className={styles.primary}>
              Projenizi konuşalım
            </Link>
            <Link href="/referanslar" className={styles.secondary}>
              Referansları inceleyin
            </Link>
          </div>
        </HeroScene>

        <AboutIntro />
        <ReferenceProjects items={references} />
        <SolutionRing />
        <FaqSection />
      </main>
      <SiteFooter />
    </>
  );
}
