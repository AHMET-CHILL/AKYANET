"use client";

import { useEffect, useRef, useState } from "react";
import { contact } from "@/lib/contact";
import { solutionFamilies } from "@/lib/solutions";
import styles from "./contact-flow.module.css";

const STEPS = ["Konu", "Alan", "İhtiyaç", "İletişim"] as const;
const UNSURE = "Henüz emin değilim";

const QUESTIONS = [
  "Nasıl yardımcı olabiliriz?",
  "Hangi alanla ilgili?",
  "Biraz anlatır mısınız?",
  "Size nasıl ulaşalım?",
];

/** Seçilen konuya göre ihtiyaç adımının ipucu */
const HINTS: Record<string, string> = {
  "Bir projem var": "Tesisiniz, ihtiyacınız ve takviminiz: kısaca yazmanız yeterli.",
  "Bilgi almak istiyorum": "Hangi çözüm ya da hizmet hakkında bilgi almak istersiniz?",
  "İş ortaklığı konuşmak istiyorum": "Şirketiniz ve düşündüğünüz iş birliği hakkında kısaca yazın.",
};

/**
 * İletişim: çalışma yaklaşımının (kadran) ilk adımı gibi, tek seferde tek soru.
 * 1 Konu → 2 Alan (8 çözüm alanı) → 3 İhtiyaç → 4 İletişim.
 * Üstteki halka kadrandaki yay gibi adım adım dolar; verilen cevaplar küçük
 * etiketler olarak durur, tıklayınca o adıma dönülür. Adım değişince içerik
 * anime.js ile yana kayarak gelir.
 *
 * Gönderim altyapısı (e-posta servisi) kurulana kadar son adım, bilgileri hazır
 * yazılmış bir e-postayı kullanıcının e-posta programında açar.
 */
/** Formun o anki durumu (iletişim sayfasındaki 3B sahne bunu izler) */
export type FlowState = { step: number; topic: string | null; areas: string[]; need: string; done: boolean };

export function ContactFlow({ idPrefix = "f", onChange }: { idPrefix?: string; onChange?: (s: FlowState) => void }) {
  const [step, setStep] = useState(0);
  const [topic, setTopic] = useState<string | null>(null);
  const [areas, setAreas] = useState<string[]>([]);
  const [need, setNeed] = useState("");
  const [sentTo, setSentTo] = useState<string | null>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const dir = useRef(1);
  const id = (n: string) => `${idPrefix}-${n}`;

  const go = (n: number) => {
    dir.current = n >= step ? 1 : -1;
    setStep(n);
  };

  // Adım geçişi (anime.js)
  useEffect(() => {
    const el = bodyRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let a: { revert(): unknown } | null = null;
    let live = true;
    import("animejs").then(({ animate, stagger }) => {
      if (!live) return;
      a = animate(el.querySelectorAll("[data-in]"), {
        opacity: [0, 1],
        translateX: [24 * dir.current, 0],
        duration: 420,
        delay: stagger(45),
        ease: "outCubic",
      });
    });
    return () => {
      live = false;
      a?.revert();
    };
  }, [step, sentTo]);

  // Durumu dışarı bildir
  useEffect(() => {
    onChange?.({ step, topic, areas, need, done: sentTo !== null });
  }, [onChange, step, topic, areas, need, sentTo]);

  const toggleArea = (name: string) =>
    setAreas((cur) => {
      if (name === UNSURE) return cur.includes(UNSURE) ? [] : [UNSURE];
      const rest = cur.filter((x) => x !== UNSURE);
      return rest.includes(name) ? rest.filter((x) => x !== name) : [...rest, name];
    });

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const v = (k: string) => String(d.get(k) ?? "").trim();
    const name = `${v("ad")} ${v("soyad")}`.trim();
    const body = [
      `Konu: ${topic}`,
      areas.length ? `Alan: ${areas.join(", ")}` : null,
      `Ad soyad: ${name}`,
      `E-posta: ${v("eposta")}`,
      v("telefon") ? `Telefon: ${v("telefon")}` : null,
      need.trim() ? `\n${need.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");
    const subject = `${topic} – ${name}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    dir.current = 1;
    setSentTo(v("ad"));
  };

  const reset = () => {
    setStep(0);
    setTopic(null);
    setAreas([]);
    setNeed("");
    setSentTo(null);
  };

  // Verilen cevaplar: tıklayınca o adıma dönülür
  const answers = [
    topic,
    areas.length ? (areas.length > 2 ? `${areas.length} alan` : areas.join(", ")) : step > 1 ? "Alan seçilmedi" : null,
    need.trim() ? "Not eklendi" : step > 2 ? "Not yok" : null,
  ];

  const done = sentTo !== null;

  return (
    <div className={styles.flow}>
      {/* Adımlar: dört parçalı çizgi; geçilen adımın altında verilen cevap, tıklayınca o adıma dönülür */}
      <ol className={styles.steps}>
        {STEPS.map((name, i) => {
          const state = done || i < step ? "done" : i === step ? "now" : "next";
          const canGo = !done && i < step;
          const label = (
            <>
              <span className={styles.stepName}>
                {String(i + 1).padStart(2, "0")} {name}
              </span>
              <span className={styles.stepValue}>{i < 3 && (done || i < step) ? answers[i] : " "}</span>
            </>
          );
          return (
            <li key={name} className={styles.step} data-state={state} aria-current={state === "now" ? "step" : undefined}>
              {canGo ? (
                <button type="button" className={styles.stepBtn} onClick={() => go(i)} title={`${name} adımına dön`}>
                  {label}
                </button>
              ) : (
                <span className={styles.stepBtn}>{label}</span>
              )}
            </li>
          );
        })}
      </ol>

      <div ref={bodyRef} className={styles.body} aria-live="polite">
        {done ? (
          <div className={styles.done}>
            <p className={styles.question} data-in>
              Teşekkürler{sentTo ? `, ${sentTo}` : ""}.
            </p>
            <p className={styles.doneText} data-in>
              Mesajınız e-posta programınızda hazırlandı; gönderdiğinizde ekibimize ulaşır. Program açılmadıysa{" "}
              <a href={`mailto:${contact.email}`}>{contact.email}</a> adresine doğrudan yazabilirsiniz.
            </p>
            <button type="button" className={styles.back} onClick={reset} data-in>
              Yeni mesaj yaz
            </button>
          </div>
        ) : (
          <>
            <h3 className={styles.question} key={`q${step}`} data-in>
              {QUESTIONS[step]}
            </h3>

            {step === 0 && (
              <ul className={styles.topics} key="s0">
                {contact.topics.map((t, i) => (
                  <li key={t} data-in>
                    <button
                      type="button"
                      className={styles.topic}
                      aria-pressed={topic === t}
                      onClick={() => {
                        setTopic(t);
                        go(1);
                      }}
                    >
                      <span className={styles.topicNo}>{String(i + 1).padStart(2, "0")}</span>
                      <span className={styles.topicName}>{t}</span>
                      <svg viewBox="0 0 20 20" aria-hidden="true" className={styles.topicArrow}>
                        <path d="M4 10h11M11 5.5 15.5 10 11 14.5" />
                      </svg>
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {step === 1 && (
              <div key="s1">
                <ul className={styles.areas}>
                  {solutionFamilies.map((f) => (
                    <li key={f.slug} data-in>
                      <button type="button" className={styles.area} aria-pressed={areas.includes(f.name)} onClick={() => toggleArea(f.name)}>
                        <span className={styles.areaGroup}>{f.group}</span>
                        <span className={styles.areaName}>{f.name}</span>
                      </button>
                    </li>
                  ))}
                  <li data-in>
                    <button type="button" className={`${styles.area} ${styles.areaUnsure}`} aria-pressed={areas.includes(UNSURE)} onClick={() => toggleArea(UNSURE)}>
                      <span className={styles.areaName}>{UNSURE}</span>
                    </button>
                  </li>
                </ul>
                <Nav onBack={() => go(0)} onNext={() => go(2)} next={areas.length ? "Devam" : "Atla"} />
              </div>
            )}

            {step === 2 && (
              <div key="s2">
                <label htmlFor={id("ihtiyac")} className={styles.srOnly}>
                  İhtiyacınız
                </label>
                <textarea
                  id={id("ihtiyac")}
                  className={styles.textarea}
                  rows={4}
                  value={need}
                  onChange={(e) => setNeed(e.target.value)}
                  placeholder={topic ? HINTS[topic] : ""}
                  data-in
                />
                <Nav onBack={() => go(1)} onNext={() => go(3)} next={need.trim() ? "Devam" : "Atla"} />
              </div>
            )}

            {step === 3 && (
              <form key="s3" onSubmit={submit} className={styles.form}>
                <div className={styles.row} data-in>
                  <Field id={id("ad")} name="ad" label="Ad" autoComplete="given-name" required />
                  <Field id={id("soyad")} name="soyad" label="Soyad" autoComplete="family-name" required />
                </div>
                <div className={styles.row} data-in>
                  <Field id={id("eposta")} name="eposta" label="E-posta" type="email" autoComplete="email" required />
                  <Field id={id("telefon")} name="telefon" label="Telefon" optional type="tel" autoComplete="tel" />
                </div>
                <Nav onBack={() => go(2)} next="Mesaj gönder" submit />
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function Nav({ onBack, onNext, next, submit }: { onBack: () => void; onNext?: () => void; next: string; submit?: boolean }) {
  return (
    <div className={styles.nav} data-in>
      <button type="button" className={styles.back} onClick={onBack}>
        Geri
      </button>
      <button type={submit ? "submit" : "button"} className={styles.next} onClick={onNext}>
        {next}
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M4 10h11M11 5.5 15.5 10 11 14.5" />
        </svg>
      </button>
    </div>
  );
}

function Field({
  id,
  label,
  optional,
  ...input
}: { id: string; label: string; optional?: boolean } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label} {optional && <span className={styles.optional}>isteğe bağlı</span>}
      </label>
      <input id={id} className={styles.input} {...input} />
    </div>
  );
}
