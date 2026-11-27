import { AboutIntro } from "@/components/about-intro";
import { FaqSection } from "@/components/faq-section";
import { HeroScene } from "@/components/hero-scene";
import { ReferenceProjects } from "@/components/reference-projects";
import { SolutionRing } from "@/components/solution-ring";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { brandCards } from "@/lib/brand-cards";
import { globalPins } from "@/lib/global";
import { references } from "@/lib/references";
import { JsonLd } from "@/components/json-ld";
import { faqPage, graph, ORG_ID, webPage } from "@/lib/schema";
import { faqs } from "@/lib/faq";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd
          data={graph(webPage("/", "AKYA Group", site.description, "WebPage", { about: { "@id": ORG_ID } }), faqPage(faqs))}
        />
        <HeroScene
          items={brandCards}
          pins={globalPins}
          title={
            <>
              Sahadan yazılıma,
              <br />
              tek mühendislik çatısı
            </>
          }
        />

        <AboutIntro />
        <ReferenceProjects items={references} />
        <SolutionRing />
        <FaqSection />
      </main>
      <SiteFooter />
    </>
  );
}
