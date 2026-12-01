import type { Metadata } from "next";
import { Link } from "@/i18n/client";
import { getLocale } from "@/i18n/server";
import type { Locale } from "@/i18n/config";
import { localizePath } from "@/i18n/config";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { peopleContact, type TeamRole } from "@/lib/contact";
import { breadcrumb, graph, ORG_ID, webPage } from "@/lib/schema";
import { pageMeta } from "@/lib/site";
import base from "../../projeler/page.module.css";
import styles from "./page.module.css";

const PATH = "/iletisim/is-gelistirme-ekibi";

const copy = (locale: Locale) =>
  ({
    tr: {
      contact: "İletişim",
      page: "Satış ve iş geliştirme",
      title: "Doğru kişiyle doğrudan görüşün",
      lead: "Yeni projeler, teklifler, çözüm ortaklıkları ve kurumsal iş birlikleri için ekibimize doğrudan yazabilirsiniz.",
      directory: "Ekibimiz",
      roles: { ceo: "CEO", director: "Direktör", businessDevelopment: "İş Geliştirme" } as Record<TeamRole, string>,
      subject: "İş geliştirme görüşme talebi",
      body: "Merhaba,\n\nGörüşmek istediğim konu: \nŞirket / kurum: \nKısa açıklama: \n",
      note: "Projenizin kapsamını ve iletişim bilgilerinizi e-postanıza eklerseniz ilk değerlendirme daha hızlı olur.",
      general: "Hangi kişiye yazacağınızdan emin değilseniz iletişim formunu kullanın.",
      form: "İletişim formuna gidin",
    },
    en: {
      contact: "Contact",
      page: "Sales and business development",
      title: "Speak directly with the right person",
      lead: "Write directly to our team about new projects, proposals, solution partnerships and corporate cooperation.",
      directory: "Our team",
      roles: { ceo: "CEO", director: "Director", businessDevelopment: "Business Development" } as Record<TeamRole, string>,
      subject: "Business development meeting request",
      body: "Hello,\n\nTopic: \nCompany / organisation: \nShort description: \n",
      note: "Adding your project scope and contact details to your email helps us complete the first review faster.",
      general: "Not sure whom to write to? Use the contact form.",
      form: "Go to the contact form",
    },
    it: {
      contact: "Contatti",
      page: "Vendite e sviluppo commerciale",
      title: "Parlate direttamente con la persona giusta",
      lead: "Scrivete direttamente al nostro team per nuovi progetti, offerte, partnership di soluzione e collaborazioni aziendali.",
      directory: "Il nostro team",
      roles: { ceo: "CEO", director: "Direttore", businessDevelopment: "Sviluppo commerciale" } as Record<TeamRole, string>,
      subject: "Richiesta di incontro commerciale",
      body: "Buongiorno,\n\nArgomento: \nAzienda / ente: \nBreve descrizione: \n",
      note: "Indicare nell'e-mail l'ambito del progetto e i vostri recapiti aiuta a velocizzare la prima valutazione.",
      general: "Non sapete a chi scrivere? Usate il modulo di contatto.",
      form: "Vai al modulo di contatto",
    },
  })[locale];

const mailto = (email: string, subject: string, body: string) =>
  `mailto:${email.toLowerCase()}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = copy(locale);
  return pageMeta({ title: `${t.page} | AKYA Group`, description: t.lead, path: PATH, locale });
}

/**
 * Satış ve iş geliştirme ekibi: kişiler şirketin verdiği sırayla (CEO,
 * direktörler). Baş harf rozeti ya da sıra numarası yok; her kişi adı,
 * unvanı ve e-postasıyla durur (e-posta tıklanınca konu ve kısa taslakla
 * açılır). CEO en üstte, açık zeminli kutuda; diğerleri ince çizgili satırlarda.
 */
export default async function BusinessDevelopmentTeamPage() {
  const locale = await getLocale();
  const t = copy(locale);
  const pagePath = localizePath(PATH, locale);
  const [lead, ...rest] = peopleContact.businessDevelopment;
  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd
          data={graph(
            webPage(pagePath, t.page, t.lead, "ContactPage", { about: { "@id": ORG_ID } }),
            breadcrumb([
              [t.contact, localizePath("/iletisim", locale)],
              [t.page, pagePath],
            ]),
          )}
        />
        <header className={base.head}>
          <p className={base.crumbs}>
            <Link href="/iletisim">{t.contact}</Link> / {t.page}
          </p>
          <h1 className={base.title}>{t.title}</h1>
          <p className={base.lead}>{t.lead}</p>
        </header>

        <section className={`${base.section} ${styles.team}`} aria-labelledby="ekip-baslik">
          <div className={base.sectionHead}>
            <h2 id="ekip-baslik" className={base.h2}>
              {t.directory}
            </h2>
            <p className={base.intro}>{t.note}</p>
          </div>

          <div className={styles.lead}>
            <div>
              <p className={styles.role}>{t.roles[lead.role]}</p>
              <p className={styles.leadName}>{lead.name}</p>
              <a className={styles.email} href={mailto(lead.email, t.subject, t.body)}>
                {lead.email.toLowerCase()}
              </a>
            </div>
          </div>

          <ul className={styles.people}>
            {rest.map((p) => (
              <li key={p.email} className={styles.person}>
                <div className={styles.who}>
                  <p className={styles.name}>{p.name}</p>
                  <p className={styles.role}>{t.roles[p.role]}</p>
                </div>
                <a className={styles.email} href={mailto(p.email, t.subject, t.body)}>
                  {p.email.toLowerCase()}
                </a>
              </li>
            ))}
          </ul>

          <p className={styles.general}>
            {t.general}{" "}
            <Link href="/iletisim" className={base.allLink}>
              {t.form}
            </Link>
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
