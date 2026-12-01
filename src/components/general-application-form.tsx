"use client";

import { useLocale } from "@/i18n/client";
import { peopleContact } from "@/lib/contact";
import type { FormEvent, InputHTMLAttributes } from "react";
import styles from "./general-application-form.module.css";

const copy = {
  tr: {
    first: "Ad",
    last: "Soyad",
    email: "E-posta",
    phone: "Telefon",
    area: "İlgilendiğiniz alan",
    choose: "Bir alan seçin",
    areas: [
      "Yazılım ve teknoloji",
      "Proje ve saha operasyonları",
      "Satış ve iş geliştirme",
      "Finans ve idari işler",
      "İnsan kaynakları",
      "Staj",
      "Diğer",
    ],
    linkedin: "LinkedIn / portföy bağlantısı",
    note: "Kendinizden kısaca bahsedin",
    placeholder: "Deneyiminiz, güçlü olduğunuz alanlar ve AKYA Group’ta neden çalışmak istediğiniz…",
    cv: "CV’nizi e-postaya ekleyin",
    cvText: "Form gönderildiğinde e-posta programınız açılır. Güncel özgeçmişinizi PDF olarak ekleyip gönderin.",
    send: "Başvuruyu e-postada hazırlayın",
    required: "Zorunlu alan",
    optional: "isteğe bağlı",
    subject: "Genel İş Başvurusu",
    labels: ["Ad soyad", "E-posta", "Telefon", "İlgilenilen alan", "LinkedIn / portföy", "Aday notu"],
  },
  en: {
    first: "First name",
    last: "Last name",
    email: "Email",
    phone: "Phone",
    area: "Field of interest",
    choose: "Choose a field",
    areas: [
      "Software and technology",
      "Projects and field operations",
      "Sales and business development",
      "Finance and administration",
      "Human resources",
      "Internship",
      "Other",
    ],
    linkedin: "LinkedIn / portfolio link",
    note: "Tell us briefly about yourself",
    placeholder: "Your experience, strengths and why you would like to work at AKYA Group…",
    cv: "Attach your CV to the email",
    cvText: "Your email app will open when you submit. Attach your current CV as a PDF before sending.",
    send: "Prepare application email",
    required: "Required",
    optional: "optional",
    subject: "General Job Application",
    labels: ["Name", "Email", "Phone", "Field of interest", "LinkedIn / portfolio", "Candidate note"],
  },
  it: {
    first: "Nome",
    last: "Cognome",
    email: "E-mail",
    phone: "Telefono",
    area: "Area di interesse",
    choose: "Scegliete un’area",
    areas: [
      "Software e tecnologia",
      "Progetti e operazioni sul campo",
      "Vendite e sviluppo commerciale",
      "Finanza e amministrazione",
      "Risorse umane",
      "Tirocinio",
      "Altro",
    ],
    linkedin: "LinkedIn / portfolio",
    note: "Parlateci brevemente di voi",
    placeholder: "Esperienza, punti di forza e perché desiderate lavorare in AKYA Group…",
    cv: "Allegate il CV all’e-mail",
    cvText: "All’invio si aprirà il programma di posta. Allegate il CV aggiornato in PDF prima di inviare.",
    send: "Prepara l’e-mail di candidatura",
    required: "Obbligatorio",
    optional: "facoltativo",
    subject: "Candidatura spontanea",
    labels: ["Nome e cognome", "E-mail", "Telefono", "Area di interesse", "LinkedIn / portfolio", "Nota del candidato"],
  },
} as const;

export function GeneralApplicationForm() {
  const locale = useLocale();
  const t = copy[locale];
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const body = [
      `${t.labels[0]}: ${value("first")} ${value("last")}`,
      `${t.labels[1]}: ${value("email")}`,
      `${t.labels[2]}: ${value("phone") || "-"}`,
      `${t.labels[3]}: ${value("area")}`,
      `${t.labels[4]}: ${value("linkedin") || "-"}`,
      "",
      `${t.labels[5]}:`,
      value("note") || "-",
      "",
      t.cvText,
    ].join("\n");
    window.location.assign(
      `mailto:${peopleContact.applications}?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(body)}`,
    );
  };
  return (
    <form className={styles.form} onSubmit={submit}>
      <div className={styles.two}>
        <Field name="first" label={t.first} required autoComplete="given-name" />
        <Field name="last" label={t.last} required autoComplete="family-name" />
      </div>
      <div className={styles.two}>
        <Field name="email" label={t.email} type="email" required autoComplete="email" />
        <Field name="phone" label={t.phone} type="tel" autoComplete="tel" optional={t.optional} />
      </div>
      <label className={styles.field}>
        <span className={styles.label}>{t.area}</span>
        <select name="area" defaultValue="" required className={styles.input}>
          <option value="" disabled>
            {t.choose}
          </option>
          {t.areas.map((area) => (
            <option key={area} value={area}>
              {area}
            </option>
          ))}
        </select>
      </label>
      <Field name="linkedin" label={t.linkedin} type="url" placeholder="https://" optional={t.optional} />
      <label className={styles.field}>
        <span className={styles.label}>
          {t.note} <span className={styles.optional}>{t.optional}</span>
        </span>
        <textarea name="note" rows={5} placeholder={t.placeholder} className={styles.textarea} />
      </label>
      <p className={styles.cv}>
        <strong>{t.cv}.</strong> {t.cvText}
      </p>
      <button className={styles.submit} type="submit">
        {t.send}
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M4 10h11M11 5.5 15.5 10 11 14.5" />
        </svg>
      </button>
    </form>
  );
}

function Field({
  name,
  label,
  optional,
  ...props
}: { name: string; label: string; optional?: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={styles.field}>
      <span className={styles.label}>
        {label} {optional && <span className={styles.optional}>{optional}</span>}
      </span>
      <input name={name} className={styles.input} {...props} />
    </label>
  );
}
