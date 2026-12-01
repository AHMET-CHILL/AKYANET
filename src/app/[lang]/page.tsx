import { AboutIntro } from "@/components/about-intro";
import { FaqSection } from "@/components/faq-section";
import { HeroScene } from "@/components/hero-scene";
import { ReferenceProjects } from "@/components/reference-projects";
import { SolutionRing } from "@/components/solution-ring";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { brandCards } from "@/lib/brand-cards";
import { globalCountries, globalPins } from "@/lib/global";
import { references } from "@/lib/references";
import { JsonLd } from "@/components/json-ld";
import { faqPage, graph, ORG_ID, webPage } from "@/lib/schema";
import { faqs } from "@/lib/faq";
import { site } from "@/lib/site";
import { getLocale } from "@/i18n/server";
import { homeTx } from "@/i18n/home";
import { brandsIn, countryName, projectsIn } from "@/i18n/data";

export default async function Home() {
  const locale = await getLocale();
  const heroTitle = locale === "tr" ? ["Sahadan yazılıma,", "tek mühendislik çatısı"] : homeTx[locale].heroTitle;
  const brandBySlug = new Map(brandsIn(locale).map((brand) => [brand.slug, brand]));
  const heroCards = brandCards.map((card) => {
    if (card.brand) {
      const brand = brandBySlug.get(card.brand.slug);
      return brand ? { ...card, name: brand.name, field: brand.field } : card;
    }
    const field =
      locale === "en"
        ? `International projects in ${globalCountries.length} countries`
        : locale === "it"
          ? `Progetti internazionali in ${globalCountries.length} paesi`
          : card.field;
    return { ...card, field };
  });
  const projectBySlug = new Map(projectsIn(locale).map((project) => [project.slug, project]));
  const pins = globalPins.map((pin) => {
    const project = projectBySlug.get(pin.key);
    const [country, extra] = pin.country.split(" +");
    return { ...pin, title: project?.title ?? pin.title, country: `${countryName(country, locale)}${extra ? ` +${extra}` : ""}` };
  });
  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd
          data={graph(webPage("/", "AKYA Group", site.description, "WebPage", { about: { "@id": ORG_ID } }), faqPage(faqs))}
        />
        <HeroScene
          items={heroCards}
          pins={pins}
          title={
            <>
              {heroTitle[0]}
              <br />
              {heroTitle[1]}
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
