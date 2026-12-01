import type { Metadata } from "next";
import { Link } from "@/i18n/client";
import { getLocale } from "@/i18n/server";
import type { Locale } from "@/i18n/config";
import { localizePath } from "@/i18n/config";
import { GeneralApplicationForm } from "@/components/general-application-form";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { peopleContact } from "@/lib/contact";
import { breadcrumb, graph, ORG_ID, webPage } from "@/lib/schema";
import { pageMeta } from "@/lib/site";
import base from "../../projeler/page.module.css";
import styles from "./page.module.css";

const PATH = "/iletisim/genel-basvuru";

const copy = (locale: Locale) =>
  ({
    tr: {
      contact: "İletişim",
      eyebrow: "Genel başvuru",
      title: "Birlikte üreten ekibimize katılın",
      lead: "Açık bir ilan beklemeden deneyiminizi, ilgi alanınızı ve özgeçmişinizi bize iletin. Uygun bir ihtiyaç oluştuğunda başvurunuza yeniden dönelim.",
      formTitle: "Genel başvurunuzu oluşturun",
      formLead: "Bilgilerinizi doldurduğunuzda başvurunuz e-posta programınızda hazır açılır.",
      process: "Başvuru süreci",
      steps: [
        ["Bilgilerinizi paylaşın", "Çalışmak istediğiniz alanı ve deneyiminizi kısaca anlatın."],
        ["Özgeçmişinizi ekleyin", "Hazırlanan e-postaya güncel CV’nizi PDF olarak ekleyin."],
        ["Değerlendirmeye alalım", "Uygun bir ihtiyaç oluştuğunda İnsan Kaynakları ekibimiz sizinle iletişime geçsin."],
      ],
      direct: "Doğrudan e-posta",
      directText: "Başvurunuzu form kullanmadan da gönderebilirsiniz.",
    },
    en: {
      contact: "Contact",
      eyebrow: "General application",
      title: "Join a team that builds together",
      lead: "Share your experience, interests and CV without waiting for an open role. We will revisit your application when a suitable need arises.",
      formTitle: "Create your general application",
      formLead: "Complete your details and your application will open ready in your email app.",
      process: "Application process",
      steps: [
        ["Share your details", "Tell us briefly about your experience and the field you want to work in."],
        ["Attach your CV", "Add your current CV as a PDF to the prepared email."],
        ["Let us review it", "Our Human Resources team will contact you when a suitable need arises."],
      ],
      direct: "Direct email",
      directText: "You can also send your application without using the form.",
    },
    it: {
      contact: "Contatti",
      eyebrow: "Candidatura spontanea",
      title: "Entrate in un team che crea insieme",
      lead: "Condividete esperienza, interessi e CV senza attendere una posizione aperta. Riprenderemo la candidatura quando emergerà un’esigenza adatta.",
      formTitle: "Create la vostra candidatura spontanea",
      formLead: "Compilate i dati: la candidatura si aprirà già pronta nel programma di posta.",
      process: "Processo di candidatura",
      steps: [
        ["Condividete i dati", "Raccontate brevemente l’esperienza e l’area in cui desiderate lavorare."],
        ["Allegate il CV", "Aggiungete il CV aggiornato in PDF all’e-mail preparata."],
        ["Valutiamo la candidatura", "Il team Risorse Umane vi contatterà quando emergerà un’esigenza adatta."],
      ],
      direct: "E-mail diretta",
      directText: "Potete inviare la candidatura anche senza utilizzare il modulo.",
    },
  })[locale];

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = copy(locale);
  return pageMeta({ title: `${t.eyebrow} | AKYA Group`, description: t.lead, path: PATH, locale });
}

export default async function GeneralApplicationPage() {
  const locale = await getLocale();
  const t = copy(locale);
  const pagePath = localizePath(PATH, locale);
  return (
    <>
      <SiteHeader />
      <main>
        <JsonLd
          data={graph(
            webPage(pagePath, t.eyebrow, t.lead, "ContactPage", { about: { "@id": ORG_ID } }),
            breadcrumb([
              [t.contact, localizePath("/iletisim", locale)],
              [t.eyebrow, pagePath],
            ]),
          )}
        />
        <header className={base.head}>
          <p className={base.crumbs}>
            <Link href="/iletisim">{t.contact}</Link> / {t.eyebrow}
          </p>
          <h1 className={base.title}>{t.title}</h1>
          <p className={base.lead}>{t.lead}</p>
        </header>

        <section className={`${base.section} ${styles.application}`} aria-labelledby="basvuru-baslik">
          <aside className={styles.side}>
            <h2 className={styles.h3}>{t.process}</h2>
            <ol className={styles.steps}>
              {t.steps.map(([name, text], i) => (
                <li key={name}>
                  <span className={styles.no}>{i + 1}</span>
                  <div>
                    <h3>{name}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className={styles.direct}>
              <p className={styles.directTitle}>{t.direct}</p>
              <p>{t.directText}</p>
              <a href={`mailto:${peopleContact.applications}`}>{peopleContact.applications}</a>
            </div>
          </aside>

          <div className={styles.formCol}>
            <h2 id="basvuru-baslik" className={base.h2}>
              {t.formTitle}
            </h2>
            <p className={base.intro}>{t.formLead}</p>
            <GeneralApplicationForm />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
