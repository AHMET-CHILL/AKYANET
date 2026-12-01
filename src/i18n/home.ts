import type { Locale } from "./config";

/**
 * Ana sayfa içeriğinin çevirileri: src/lib/about.ts (giriş, yetkinlikler,
 * rakamlar), process.ts, network.ts, faq.ts ve references.ts'teki metinler.
 * Sıra Türkçe veriyle aynıdır (dizinle eşleşir); referanslar slug ile.
 * Çeviri: 2026-12-01, yayından önce ana dili İngilizce/İtalyanca olan biri okumalı.
 */

type L = Exclude<Locale, "tr">;

export const homeTx: Record<
  L,
  {
    heroTitle: [string, string];
    steps: { title: string; text: string }[];
    about: { title: string; lead: string };
    pillars: { name: string; text: string }[];
    stats: string[];
    process: { title: string; lead: string; steps: { name: string; text: string }[] };
    network: { title: string; lead: string; text: string };
    faqTopics: string[];
    faqs: { q: string; a: string }[];
    references: Record<string, { client?: string; summary: string; works: string[] }>;
    status: { done: string; ongoing: string };
    stepNames: { design: string; build: string; measure: string };
  }
> = {
  en: {
    heroTitle: ["From the field to software,", "one engineering roof"],
    steps: [
      {
        title: "We design",
        text: "Feasibility, capacity planning and design. We address power, cooling, security and monitoring decisions together from the very start.",
      },
      {
        title: "We build",
        text: "Site installation, power infrastructure, cooling, cabling and PDU integration. With our own teams, through to a working handover.",
      },
      {
        title: "We measure",
        text: "With thermal and pressure tests, PoE analysis and DCIM software, we measure and monitor how the facility actually performs.",
      },
    ],
    about: {
      title: "An engineering-led technology company for critical facilities and digital infrastructure",
      lead: "With data centre, low-voltage, DCIM software, testing and analysis services, AKYA Group helps critical infrastructure run safely, observably and sustainably.",
    },
    pillars: [
      {
        name: "Digital infrastructure",
        text: "Takes an integrated engineering view of data centres, low-voltage systems, network infrastructure and monitoring.",
      },
      {
        name: "Software and monitoring",
        text: "Develops DCIM, HMI, SCADA, reporting and operational visibility software.",
      },
      {
        name: "Testing and validation",
        text: "Validates system performance with thermal tests, pressure tests, PoE analysis and on-site measurements.",
      },
      { name: "Sustainability", text: "Makes the environmental performance of facilities measurable with carbon and water analysis." },
    ],
    stats: ["countries with project references", "continents with projects", "institutions and partners", "R&D and product development projects"],
    process: {
      title: "Our approach",
      lead: "From analysis to optimisation, a measurable engineering process.",
      steps: [
        {
          name: "Analysis",
          text: "Existing infrastructure, site conditions, operational needs and technical risks are assessed. The starting point is established across data centre, low-voltage, power, environmental conditions and sustainability.",
        },
        {
          name: "Design",
          text: "Engineering solutions are developed to fit the needs. Data centre layout, low-voltage systems, DCIM infrastructure, test scenarios and analysis methods are planned to the project requirements.",
        },
        {
          name: "Testing and validation",
          text: "Design decisions are validated with thermal tests, pressure tests, PoE analysis and on-site measurements. Reliability, performance and sustainability are assessed with measurable data.",
        },
        {
          name: "Integration",
          text: "DCIM software, monitoring systems, reporting infrastructure and operational management tools are integrated into facility processes. Infrastructure performance becomes trackable in real time.",
        },
        {
          name: "Optimisation",
          text: "Energy use, capacity utilisation, environmental performance and operational continuity are analysed regularly, so that systems run more efficiently, safely and sustainably.",
        },
      ],
    },
    network: {
      title: "Service network",
      lead: "Based in Türkiye, delivering to global standards.",
      text: "Akya builds measurable, sustainable and secure digital systems for field teams, software teams and management.",
    },
    faqTopics: ["General", "Projects", "Software", "Testing and analysis"],
    faqs: [
      {
        q: "What does AKYA Group work on?",
        a: "We provide engineering, software, site installation, testing and analysis services for digital infrastructure and critical facilities. We work in 8 solution areas, from data centre infrastructure to low-voltage systems, from DCIM software to thermal and pressure testing, and carbon and water analysis.",
      },
      {
        q: "Which sectors do you serve?",
        a: "Data centres, public and critical infrastructure, technology operations, industrial facilities, commercial buildings, smart buildings and corporate campuses, energy and sustainability, and carbon and water management.",
      },
      {
        q: "Which cities do you serve?",
        a: "We are headquartered in Ankara. Our service network covers Istanbul, Ankara and Izmir; we are based in Türkiye and deliver to global standards.",
      },
      {
        q: "Do you run projects yourselves from design to handover?",
        a: "Yes. In data centre projects we carry out not only the design but also site installation, power infrastructure, cooling installation, cabling, PDU integration, software connections and commissioning with our own teams. We take the project as a whole, from planning to a working handover.",
      },
      {
        q: "Can you expand or renew our existing data centre?",
        a: "Yes. With our capacity expansion and modernisation service, we integrate new rack, server, power, cooling and cabling needs into your existing data centre.",
      },
      {
        q: "How does a project progress?",
        a: "In five steps: analysis, design, testing and validation, integration and optimisation. Existing infrastructure and needs are assessed first, the solution is designed and validated by testing, monitoring and reporting systems are integrated into the facility, and performance is then analysed regularly.",
      },
      {
        q: "Does your DCIM software integrate with our existing systems?",
        a: "Our DCIM solutions include SCADA integration and SAP / ERP integration. Assets, energy use, capacity and alarms come together in a single management layer.",
      },
      {
        q: "Can we monitor the systems remotely?",
        a: "Yes. With cloud-based monitoring, operational data from different facilities is gathered in one place; authorised users can monitor it 24/7 through secure web dashboards.",
      },
      {
        q: "What does a thermal test reveal?",
        a: "It makes temperature risks visible on panels, cabinets, cables, cooling lines and equipment surfaces, so that risk points and areas for improvement are identified by measurement.",
      },
      {
        q: "What is a PoE analysis?",
        a: "A post-occupancy evaluation. It compares a facility's design targets with its actual performance in use, measuring real operating efficiency and user experience.",
      },
    ],
    references: {
      "rtuk-veri-merkezi": {
        summary:
          "Capacity expansion, additional cooling, power distribution, cabling and Verimet PDU solutions are making the data centre infrastructure stronger, more observable and more sustainable.",
        works: ["Controlled capacity expansion", "Strengthening cooling capacity", "Power infrastructure and panel upgrades", "Verimet smart PDU solutions"],
      },
      "turk-telekom-umitkoy-veri-merkezi": {
        summary: "DCIM software, central monitoring and advanced integrations are making data centre operations more visible, measurable and manageable.",
        works: ["Central DCIM management platform", "Live monitoring and alarm management", "Energy and capacity visibility"],
      },
      "cevre-ve-sehircilik-bakanligi-veri-merkezi": {
        client: "Ministry of Environment, Urbanisation and Climate Change",
        summary:
          "Structured cabling, thermal and CFD analysis, a sensor network and advanced access control made the data centre more measurable, secure and manageable.",
        works: ["Structured cabling infrastructure", "Thermal and CFD analysis", "Pressure and air leakage analysis", "Environmental sensor network"],
      },
      "ptt-veri-merkezi": {
        summary: "A card access control panel, central authorisation and software integrations made access to critical areas secure, traceable and manageable.",
        works: ["Central access control panel", "Software integrations", "Commissioning and system checks"],
      },
    },
    status: { done: "Completed", ongoing: "Ongoing" },
    stepNames: { design: "We design", build: "We build", measure: "We measure" },
  },
  it: {
    heroTitle: ["Dal cantiere al software,", "un'unica realtà ingegneristica"],
    steps: [
      {
        title: "Progettiamo",
        text: "Fattibilità, pianificazione della capacità e progetto. Affrontiamo insieme fin dall'inizio le scelte su energia, raffreddamento, sicurezza e monitoraggio.",
      },
      {
        title: "Realizziamo",
        text: "Installazione in sito, infrastruttura elettrica, raffreddamento, cablaggio e integrazione delle PDU. Con i nostri team, fino alla consegna funzionante.",
      },
      {
        title: "Misuriamo",
        text: "Con test termici e di pressione, analisi PoE e software DCIM misuriamo e monitoriamo come funziona davvero l'impianto.",
      },
    ],
    about: {
      title: "Un'azienda tecnologica orientata all'ingegneria per impianti critici e infrastrutture digitali",
      lead: "Con servizi di data center, bassa tensione, software DCIM, test e analisi, AKYA Group contribuisce al funzionamento sicuro, monitorabile e sostenibile delle infrastrutture critiche.",
    },
    pillars: [
      {
        name: "Infrastruttura digitale",
        text: "Affronta data center, sistemi a bassa tensione, infrastruttura di rete e monitoraggio con una visione ingegneristica integrata.",
      },
      {
        name: "Software e monitoraggio",
        text: "Sviluppa software DCIM, HMI, SCADA, di reportistica e di visibilità operativa.",
      },
      {
        name: "Test e validazione",
        text: "Verifica le prestazioni dei sistemi con test termici, test di pressione, analisi PoE e misure in sito.",
      },
      { name: "Sostenibilità", text: "Rende misurabili le prestazioni ambientali degli impianti con analisi di carbonio e acqua." },
    ],
    stats: ["paesi con referenze di progetto", "continenti con progetti", "enti e partner", "progetti di R&S e sviluppo prodotto"],
    process: {
      title: "Il nostro approccio",
      lead: "Dall'analisi all'ottimizzazione, un processo ingegneristico misurabile.",
      steps: [
        {
          name: "Analisi",
          text: "Si valutano infrastruttura esistente, condizioni dell'impianto, esigenze operative e rischi tecnici. Si definisce la situazione di partenza per data center, bassa tensione, energia, condizioni ambientali e sostenibilità.",
        },
        {
          name: "Progettazione",
          text: "Si sviluppano soluzioni ingegneristiche adatte alle esigenze. Layout del data center, sistemi a bassa tensione, infrastruttura DCIM, scenari di test e metodi di analisi vengono pianificati secondo i requisiti del progetto.",
        },
        {
          name: "Test e validazione",
          text: "Le scelte progettuali vengono verificate con test termici, test di pressione, analisi PoE e misure in sito. Affidabilità, prestazioni e sostenibilità sono valutate con dati misurabili.",
        },
        {
          name: "Integrazione",
          text: "Software DCIM, sistemi di monitoraggio, infrastrutture di reportistica e strumenti di gestione operativa vengono integrati nei processi dell'impianto. Le prestazioni diventano tracciabili in tempo reale.",
        },
        {
          name: "Ottimizzazione",
          text: "Consumi energetici, uso della capacità, prestazioni ambientali e continuità operativa vengono analizzati regolarmente, per sistemi più efficienti, sicuri e sostenibili.",
        },
      ],
    },
    network: {
      title: "Rete di servizio",
      lead: "Con sede in Turchia, consegne secondo standard globali.",
      text: "Akya realizza sistemi digitali misurabili, sostenibili e sicuri per squadre in campo, team software e management.",
    },
    faqTopics: ["Generale", "Progetti", "Software", "Test e analisi"],
    faqs: [
      {
        q: "Di cosa si occupa AKYA Group?",
        a: "Offriamo servizi di ingegneria, software, installazione in sito, test e analisi per infrastrutture digitali e impianti critici. Operiamo in 8 aree di soluzione: dalle infrastrutture data center ai sistemi a bassa tensione, dal software DCIM ai test termici e di pressione, fino alle analisi di carbonio e acqua.",
      },
      {
        q: "In quali settori operate?",
        a: "Data center, pubblica amministrazione e infrastrutture critiche, operazioni tecnologiche, impianti industriali, edifici commerciali, edifici intelligenti e campus aziendali, energia e sostenibilità, gestione di carbonio e acqua.",
      },
      {
        q: "In quali città operate?",
        a: "La nostra sede è ad Ankara. La rete di servizio copre Istanbul, Ankara e Smirne; operiamo dalla Turchia secondo standard globali.",
      },
      {
        q: "Gestite direttamente i progetti dalla progettazione alla consegna?",
        a: "Sì. Nei progetti di data center curiamo con i nostri team non solo la progettazione, ma anche installazione in sito, infrastruttura elettrica, raffreddamento, cablaggio, integrazione delle PDU, collegamenti software e messa in servizio. Seguiamo il progetto nel suo insieme, dalla pianificazione alla consegna funzionante.",
      },
      {
        q: "Potete ampliare o rinnovare il nostro data center esistente?",
        a: "Sì. Con il servizio di ampliamento e ammodernamento integriamo nel data center esistente nuovi rack, server, energia, raffreddamento e cablaggio.",
      },
      {
        q: "Come si svolge un progetto?",
        a: "In cinque fasi: analisi, progettazione, test e validazione, integrazione e ottimizzazione. Si valutano prima infrastruttura ed esigenze, poi si progetta la soluzione e la si verifica con i test, si integrano monitoraggio e reportistica nell'impianto e infine si analizzano regolarmente le prestazioni.",
      },
      {
        q: "Il vostro software DCIM si integra con i nostri sistemi?",
        a: "Le nostre soluzioni DCIM comprendono l'integrazione SCADA e l'integrazione SAP / ERP. Asset, consumi energetici, capacità e allarmi confluiscono in un unico livello di gestione.",
      },
      {
        q: "Possiamo monitorare i sistemi da remoto?",
        a: "Sì. Con il monitoraggio in cloud i dati operativi di impianti diversi vengono raccolti in un unico punto; gli utenti autorizzati possono seguirli 24/7 da schermate web sicure.",
      },
      {
        q: "Cosa rivela un test termico?",
        a: "Rende visibili i rischi di temperatura su quadri, armadi, cavi, linee di raffreddamento e superfici delle apparecchiature, così che punti a rischio e margini di miglioramento vengano individuati con misure.",
      },
      {
        q: "Che cos'è un'analisi PoE?",
        a: "Una valutazione post-occupazione. Confronta gli obiettivi di progetto di un impianto con le sue prestazioni d'uso reali, misurando l'efficienza operativa effettiva e l'esperienza degli utenti.",
      },
    ],
    references: {
      "rtuk-veri-merkezi": {
        summary:
          "Con ampliamento della capacità, raffreddamento aggiuntivo, distribuzione elettrica, cablaggio e PDU Verimet, l'infrastruttura del data center diventa più solida, monitorabile e sostenibile.",
        works: ["Ampliamento controllato della capacità", "Potenziamento del raffreddamento", "Infrastruttura elettrica e quadri", "PDU intelligenti Verimet"],
      },
      "turk-telekom-umitkoy-veri-merkezi": {
        summary: "Software DCIM, monitoraggio centralizzato e integrazioni avanzate rendono le operazioni del data center più visibili, misurabili e gestibili.",
        works: ["Piattaforma centrale di gestione DCIM", "Monitoraggio in tempo reale e gestione allarmi", "Visibilità su energia e capacità"],
      },
      "cevre-ve-sehircilik-bakanligi-veri-merkezi": {
        client: "Ministero dell'Ambiente, dell'Urbanistica e dei Cambiamenti Climatici",
        summary:
          "Cablaggio strutturato, analisi termiche e CFD, una rete di sensori e un controllo accessi avanzato hanno reso il data center più misurabile, sicuro e gestibile.",
        works: ["Infrastruttura di cablaggio strutturato", "Analisi termica e CFD", "Analisi di pressione e perdite d'aria", "Rete di sensori ambientali"],
      },
      "ptt-veri-merkezi": {
        summary: "Un quadro per il controllo accessi con badge, autorizzazione centralizzata e integrazioni software hanno reso gli accessi alle aree critiche sicuri, tracciabili e gestibili.",
        works: ["Quadro centrale di controllo accessi", "Integrazioni software", "Messa in servizio e controlli di sistema"],
      },
    },
    status: { done: "Completato", ongoing: "In corso" },
    stepNames: { design: "Progettiamo", build: "Realizziamo", measure: "Misuriamo" },
  },
};

/** Referansların geçerli dildeki metinleri (durum anahtarı Türkçe kalır) */
export function referenceText<R extends { slug: string; client: string; summary: string; status: string; works: { title: string; step: string }[] }>(
  r: R,
  l: Locale,
) {
  if (l === "tr") return { client: r.client, summary: r.summary, status: r.status, works: r.works.map((w) => ({ ...w, label: w.step })) };
  const t = homeTx[l];
  const x = t.references[r.slug];
  const step = (s: string) => (s === "Tasarlıyoruz" ? t.stepNames.design : s === "Kuruyoruz" ? t.stepNames.build : t.stepNames.measure);
  return {
    client: x?.client ?? r.client,
    summary: x?.summary ?? r.summary,
    status: r.status === "Tamamlandı" ? t.status.done : t.status.ongoing,
    works: r.works.map((w, i) => ({ ...w, title: x?.works[i] ?? w.title, label: step(w.step) })),
  };
}
