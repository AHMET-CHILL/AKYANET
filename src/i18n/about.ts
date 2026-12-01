import type { Locale } from "./config";
import { homeTx } from "./home";
import {
  about,
  aboutApproach,
  emailDisclaimer,
  orgChart,
  organization,
  pillars,
  quality,
  verimet,
  type OrgUnit,
} from "@/lib/about";

/**
 * Hakkımızda ve e-posta uyarısı çevirileri: src/lib/about.ts'teki Türkçe
 * metinlerin birebir karşılığı (aynı paragraf, madde ve kutu sayısı; dizinle
 * eşleşir). Başlık, giriş ve dört yetkinlik ana sayfa çevirisinden (home.ts).
 * Çeviri: 2026-12-01, yayından önce ana dili İngilizce/İtalyanca olan biri okumalı.
 */

type L = Exclude<Locale, "tr">;

type AboutContent = {
  about: { title: string; lead: string; approachTitle: string; paragraphs: string[] };
  pillars: { name: string; text: string; solutions: string[] }[];
  aboutApproach: { title: string; text: string; steps: { name: string; text: string }[] };
  organization: { title: string; text: string; note: string };
  quality: { title: string; paragraphs: string[]; checks: string[] };
  verimet: { title: string; paragraphs: string[] };
  orgChart: { top: string; directors: { code: string; title: string; units: OrgUnit[] }[] };
  emailDisclaimer: { title: string; lead: string; teaser: string; heading: string; paragraphs: string[] };
  ui: {
    page: string;
    sections: string[];
    sectionsLabel: string;
    photoCorridor: string;
    photoThermal: string;
    field: string;
    fieldText: string;
    institutions: string;
    allReferences: string;
    allProjects: string;
    done: string;
    ongoing: string;
    verimetLabel: string;
    verimetLink: string;
    group: string;
    groupText: string;
    allBrands: string;
    readText: string;
    closeTitle: string;
    closeText: string;
    closeAction: string;
    chartTeam: string;
    chartApply: string;
  };
};

const tr: AboutContent = {
  about,
  pillars,
  aboutApproach,
  organization,
  quality,
  verimet,
  orgChart,
  emailDisclaimer,
  ui: {
    page: "Hakkımızda",
    sections: ["Yaklaşımımız", "Nasıl çalışırız", "Organizasyon", "Kalite", "Sahada", "Verimet", "Grup şirketleri"],
    sectionsLabel: "Sayfa bölümleri",
    photoCorridor: "RTÜK veri merkezi koridoru",
    photoThermal: "Saha ölçümü ve termal test",
    field: "Sahada",
    fieldText: "Kamu ve kurumsal veri merkezlerinde tamamladığımız ve sürdürdüğümüz projeler.",
    institutions: "Çalıştığımız kurumlar",
    allReferences: "Tüm referansları görün",
    allProjects: "Dört kıtada 20 proje: tüm projelerimiz",
    done: "Tamamlandı",
    ongoing: "Devam ediyor",
    verimetLabel: "Verimet markası",
    verimetLink: "Verimet akıllı PDU çözümlerini inceleyin",
    group: "Grup şirketlerimiz",
    groupText: "AKYA Group çatısı altında farklı alanlarda çalışan beş marka.",
    allBrands: "Tüm markaları görün",
    readText: "Metni okuyun",
    closeTitle: "Kritik altyapı projelerinizi birlikte değerlendirelim",
    closeText: "Veri merkezi, zayıf akım, DCIM, test ve analiz ihtiyaçlarınız için AKYA Group ekibiyle iletişime geçin.",
    closeAction: "İletişime geçin",
    chartTeam: "Ekip iletişim bilgileri",
    chartApply: "Genel başvuru yapın",
  },
};

const withSolutions = (l: L) => homeTx[l].pillars.map((p, i) => ({ ...p, solutions: pillars[i].solutions }));

const en: AboutContent = {
  about: {
    ...homeTx.en.about,
    approachTitle: "An integrated approach from engineering to operations",
    paragraphs: [
      "AKYA Group is a technology-driven company providing engineering, software, on-site implementation, testing and analysis services for digital infrastructure and critical facilities. It works across a broad range of solutions, from data centre infrastructure to low-voltage systems, and from DCIM software to thermal and pressure tests.",
      "The company focuses not only on installing systems but on ensuring that the infrastructure it builds is managed in a measurable, observable and sustainable way. Design, implementation, commissioning, reporting and operations are handled through an integrated engineering model.",
    ],
  },
  pillars: withSolutions("en"),
  aboutApproach: {
    title: "Integrated processes serving the same goal",
    text: "AKYA Group's working approach consists of analysis, design, implementation, testing, integration and optimisation. Every project is assessed with site realities and operational needs in mind. In this way, data centre, low-voltage, software, quality and on-site implementation processes are managed not as separate pieces but as an integrated system serving the same goal.",
    steps: [
      { name: "Analysis", text: "Existing infrastructure, site conditions, operational needs and technical risks are assessed." },
      { name: "Design", text: "Engineering solutions suited to the needs are planned according to the project requirements." },
      {
        name: "Implementation",
        text: "On-site installation, power infrastructure, cooling, cabling and PDU integration are carried out by our own teams.",
      },
      {
        name: "Testing",
        text: "Design decisions are validated with thermal tests, pressure tests, PoE analysis and on-site measurements.",
      },
      { name: "Integration", text: "DCIM, monitoring and reporting infrastructure is integrated into facility processes." },
      { name: "Optimisation", text: "Energy, capacity and environmental performance are analysed regularly." },
    ],
  },
  organization: {
    title: "Our organisational structure",
    text: "AKYA Group's organisational structure is built on a management model in which technology, operations, quality, finance, sales and human resources functions work together. This structure ensures that software development, on-site implementation, quality control, product development and customer processes are run with clear responsibilities.",
    note: "The CTO, COO, CQO, CFO, CSO and CHRO functions are positioned as separate areas of responsibility.",
  },
  quality: {
    title: "We extend quality across the entire project life cycle",
    paragraphs: [
      "In critical infrastructure projects, AKYA Group treats quality not merely as a final inspection stage but as a process spanning the entire project life cycle. Design review, incoming product inspection, on-site implementation inspection, and testing and commissioning validation are the core steps of this approach.",
      "Preventing nonconformities, tracking corrective actions, standard reporting and continuous improvement are integral parts of this structure.",
    ],
    checks: [
      "Design review",
      "Incoming product inspection",
      "On-site implementation inspection",
      "Testing and commissioning validation",
    ],
  },
  verimet: {
    title: "PDU product development capability",
    paragraphs: [
      "Verimet is AKYA Group's brand focused on PDU product development and product management. Smart PDU solutions, product design, manufacturing, testing and quality validation are handled under this structure.",
      "The brand represents product development capability for power distribution, monitoring and operational visibility needs in data centre and critical facility projects.",
    ],
  },
  orgChart: {
    top: "CEO / General Manager",
    directors: [
      {
        code: "CTO",
        title: "Technology Director",
        units: [
          {
            name: "Software Development Team",
            items: ["DCIM Software", "HMI Interfaces", "SCADA Integrations", "Reporting & Dashboards"],
          },
          {
            name: "Systems and Infrastructure Team",
            items: ["Data Centre Monitoring Systems", "Network and Server Infrastructure", "Cybersecurity Infrastructure"],
          },
          {
            name: "Product and R&D Team",
            items: ["New Product Development", "IoT / Sensor Integrations", "Technical Documentation"],
          },
          { name: "VERİMET", items: ["Product Design", "Manufacturing", "Testing and Quality", "Product Management"] },
        ],
      },
      {
        code: "COO",
        title: "Operations Director",
        units: [
          { name: "Project Management", items: ["Data Centre Projects", "Low-Voltage Projects", "Critical Facility Projects"] },
          {
            name: "On-site Implementation Team",
            items: ["Installation and Commissioning", "Fibre / Cat6 Infrastructure", "Rack, PDU, UPS and Cooling Coordination"],
          },
          { name: "Maintenance and Support", items: ["Service Processes", "Fault Response", "Periodic Inspection"] },
        ],
      },
      {
        code: "CQO",
        title: "Quality and Process Director",
        units: [
          { name: "Quality Management System", items: ["ISO 9001 Processes", "Procedures and Instructions", "Internal Audit"] },
          {
            name: "Quality Control Process",
            items: [
              "Design Review",
              "Incoming Material / Product Inspection",
              "On-site Implementation Inspection",
              "Testing and Commissioning Inspection",
              "Final Acceptance / Reporting",
            ],
          },
          { name: "Continuous Improvement", items: ["Nonconformity Management", "Corrective Actions", "Performance Indicators"] },
        ],
      },
      {
        code: "CFO",
        title: "Finance Director",
        units: [
          { name: "", items: ["Accounting", "Procurement", "Budget and Cost Control", "Contract / Progress Payment Tracking"] },
        ],
      },
      {
        code: "CSO",
        title: "Sales and Business Development Director",
        units: [
          {
            name: "",
            items: ["Corporate Sales", "Proposal Preparation", "Customer Relations", "Marketing / Corporate Communications"],
          },
        ],
      },
      {
        code: "CHRO",
        title: "Human Resources and Administrative Affairs",
        units: [
          {
            name: "",
            items: ["Recruitment", "Training and Competence Management", "OHS Coordination", "Administrative Affairs"],
          },
        ],
      },
    ],
  },
  emailDisclaimer: {
    title: "Email Confidentiality and Legal Notice",
    lead: "Confidentiality and legal notice concerning emails sent by AKYA Dijital Dönüşüm A.Ş.",
    teaser:
      "Review the confidentiality, liability and intellectual property terms that apply to emails and attachments sent by AKYA Dijital Dönüşüm A.Ş.",
    heading: "Confidentiality and Legal Notice",
    paragraphs: [
      "This email and its attachments may contain confidential and/or private information and are intended solely for the use of the person or organisation to which they are addressed. If you are not the addressee of this email or are not authorised with respect to its content, reading, modifying, copying, sharing with third parties, publishing, disclosing, forwarding or using this email for any purpose without the prior written permission of the sender and/or the relevant right holder is prohibited.",
      "If you are not the intended recipient of this email or it has reached you in error, please notify the sender immediately and delete the email, together with its attachments, from your system.",
      "No guarantee is given that electronic mail communication is secure, uninterrupted or error-free. Consequently, the transmission of the message may be subject to delay, incompleteness, loss, alteration or viruses. To the extent permitted by applicable law, AKYA Dijital Dönüşüm A.Ş. cannot be held liable for such disruptions that may occur during email transmission, or for damages that may arise from the unauthorised use, sharing, forwarding or storage of the message.",
      "Unless expressly stated otherwise, the views and assessments contained in this email belong solely to the sender of the message and should not be regarded as the official view or statement of AKYA Dijital Dönüşüm A.Ş.",
      "Intellectual and industrial property rights belonging to AKYA Dijital Dönüşüm A.Ş. or created on behalf of the company, contained in or shared through this email and its attachments, belong to the relevant right holders. All economic and moral rights in any information, document, design, software, technical documentation and other intellectual product within this scope are reserved. Reproducing, using, modifying or sharing them with third parties without the written permission of the relevant right holder is prohibited.",
    ],
  },
  ui: {
    page: "About us",
    sections: ["Our approach", "How we work", "Organisation", "Quality", "In the field", "Verimet", "Group companies"],
    sectionsLabel: "Page sections",
    photoCorridor: "RTÜK data centre corridor",
    photoThermal: "On-site measurement and thermal testing",
    field: "In the field",
    fieldText: "Projects we have completed and continue to deliver in public and corporate data centres.",
    institutions: "Organisations we work with",
    allReferences: "View all references",
    allProjects: "20 projects on four continents: all our projects",
    done: "Completed",
    ongoing: "Ongoing",
    verimetLabel: "The Verimet brand",
    verimetLink: "Explore Verimet smart PDU solutions",
    group: "Our group companies",
    groupText: "Five brands working in different fields under the AKYA Group umbrella.",
    allBrands: "View all brands",
    readText: "Read the notice",
    closeTitle: "Let's assess your critical infrastructure projects together",
    closeText: "Contact the AKYA Group team for your data centre, low-voltage, DCIM, testing and analysis needs.",
    closeAction: "Get in touch",
    chartTeam: "Team contact details",
    chartApply: "Submit a general application",
  },
};

const it: AboutContent = {
  about: {
    ...homeTx.it.about,
    approachTitle: "Un approccio integrato dall'ingegneria all'operatività",
    paragraphs: [
      "AKYA Group è un'azienda orientata alla tecnologia che offre servizi di ingegneria, software, installazione in sito, test e analisi per infrastrutture digitali e impianti critici. Opera in un ampio ambito di soluzioni: dalle infrastrutture di data center ai sistemi a bassa tensione, dai software DCIM ai test termici e di pressione.",
      "L'azienda non si concentra solo sull'installazione dei sistemi, ma sulla gestione misurabile, monitorabile e sostenibile delle infrastrutture realizzate. Progettazione, installazione, messa in servizio, reportistica e operatività sono gestite con un modello ingegneristico integrato.",
    ],
  },
  pillars: withSolutions("it"),
  aboutApproach: {
    title: "Processi integrati al servizio dello stesso obiettivo",
    text: "L'approccio di lavoro di AKYA Group si articola in analisi, progettazione, installazione, test, integrazione e ottimizzazione. Ogni progetto viene valutato tenendo conto della realtà del sito e delle esigenze operative. In questo modo data center, bassa tensione, software, qualità e installazione in sito non sono gestiti come processi separati, ma come un sistema integrato al servizio dello stesso obiettivo.",
    steps: [
      {
        name: "Analisi",
        text: "Si valutano infrastruttura esistente, condizioni dell'impianto, esigenze operative e rischi tecnici.",
      },
      {
        name: "Progettazione",
        text: "Le soluzioni ingegneristiche adatte alle esigenze vengono pianificate secondo i requisiti del progetto.",
      },
      {
        name: "Installazione",
        text: "Installazione in sito, infrastruttura elettrica, raffreddamento, cablaggio e integrazione delle PDU sono eseguiti dai nostri team.",
      },
      {
        name: "Test",
        text: "Le scelte progettuali vengono verificate con test termici, test di pressione, analisi PoE e misure in sito.",
      },
      {
        name: "Integrazione",
        text: "Le infrastrutture DCIM, di monitoraggio e di reportistica vengono integrate nei processi dell'impianto.",
      },
      { name: "Ottimizzazione", text: "Energia, capacità e prestazioni ambientali vengono analizzate regolarmente." },
    ],
  },
  organization: {
    title: "La nostra struttura organizzativa",
    text: "La struttura organizzativa di AKYA Group si basa su un modello di gestione in cui le funzioni tecnologia, operazioni, qualità, finanza, vendite e risorse umane lavorano insieme. Questa struttura assicura che sviluppo software, installazione in sito, controllo qualità, sviluppo prodotto e processi cliente siano gestiti con responsabilità chiare.",
    note: "Le funzioni CTO, COO, CQO, CFO, CSO e CHRO sono definite come aree di responsabilità distinte.",
  },
  quality: {
    title: "Estendiamo la qualità all'intero ciclo di vita del progetto",
    paragraphs: [
      "Nei progetti di infrastrutture critiche, AKYA Group considera la qualità non solo come una fase di controllo finale, ma come un processo esteso all'intero ciclo di vita del progetto. Controllo della progettazione, controllo dei prodotti in ingresso, controllo dell'installazione in sito e verifica di test e messa in servizio sono i passaggi fondamentali di questo approccio.",
      "La prevenzione delle non conformità, il monitoraggio delle azioni correttive, la reportistica standard e il miglioramento continuo sono parte integrante di questa struttura.",
    ],
    checks: [
      "Controllo della progettazione",
      "Controllo dei prodotti in ingresso",
      "Controllo dell'installazione in sito",
      "Verifica di test e messa in servizio",
    ],
  },
  verimet: {
    title: "Capacità di sviluppo prodotto PDU",
    paragraphs: [
      "Verimet è il marchio di AKYA Group dedicato allo sviluppo e alla gestione di prodotti PDU. Soluzioni PDU intelligenti, progettazione del prodotto, produzione, test e verifica della qualità sono gestiti all'interno di questa struttura.",
      "Il marchio rappresenta la capacità di sviluppo prodotto per le esigenze di distribuzione dell'energia, monitoraggio e visibilità operativa nei progetti di data center e impianti critici.",
    ],
  },
  orgChart: {
    top: "CEO / Direttore generale",
    directors: [
      {
        code: "CTO",
        title: "Direttore tecnologico",
        units: [
          {
            name: "Team sviluppo software",
            items: ["Software DCIM", "Interfacce HMI", "Integrazioni SCADA", "Reportistica e dashboard"],
          },
          {
            name: "Team sistemi e infrastruttura",
            items: ["Sistemi di monitoraggio data center", "Infrastruttura di rete e server", "Infrastruttura di cybersicurezza"],
          },
          {
            name: "Team prodotto e R&S",
            items: ["Sviluppo nuovi prodotti", "Integrazioni IoT / sensori", "Documentazione tecnica"],
          },
          { name: "VERİMET", items: ["Progettazione del prodotto", "Produzione", "Test e qualità", "Gestione del prodotto"] },
        ],
      },
      {
        code: "COO",
        title: "Direttore operativo",
        units: [
          { name: "Gestione progetti", items: ["Progetti data center", "Progetti bassa tensione", "Progetti impianti critici"] },
          {
            name: "Team installazione in sito",
            items: [
              "Montaggio e messa in servizio",
              "Infrastruttura fibra / Cat6",
              "Coordinamento rack, PDU, UPS e raffreddamento",
            ],
          },
          { name: "Manutenzione e assistenza", items: ["Processi di assistenza", "Intervento guasti", "Controlli periodici"] },
        ],
      },
      {
        code: "CQO",
        title: "Direttore qualità e processi",
        units: [
          { name: "Sistema di gestione della qualità", items: ["Processi ISO 9001", "Procedure e istruzioni", "Audit interno"] },
          {
            name: "Processo di controllo qualità",
            items: [
              "Controllo della progettazione",
              "Controllo materiali / prodotti in ingresso",
              "Controllo dell'installazione in sito",
              "Controllo di test e messa in servizio",
              "Collaudo finale / reportistica",
            ],
          },
          {
            name: "Miglioramento continuo",
            items: ["Gestione delle non conformità", "Azioni correttive", "Indicatori di prestazione"],
          },
        ],
      },
      {
        code: "CFO",
        title: "Direttore finanziario",
        units: [
          {
            name: "",
            items: ["Contabilità", "Acquisti", "Controllo di budget e costi", "Monitoraggio contratti / stati di avanzamento"],
          },
        ],
      },
      {
        code: "CSO",
        title: "Direttore vendite e sviluppo commerciale",
        units: [
          {
            name: "",
            items: [
              "Vendite aziendali",
              "Preparazione offerte",
              "Relazioni con i clienti",
              "Marketing / comunicazione aziendale",
            ],
          },
        ],
      },
      {
        code: "CHRO",
        title: "Risorse umane e affari amministrativi",
        units: [
          {
            name: "",
            items: [
              "Selezione del personale",
              "Formazione e gestione delle competenze",
              "Coordinamento SSL",
              "Affari amministrativi",
            ],
          },
        ],
      },
    ],
  },
  emailDisclaimer: {
    title: "Riservatezza e avviso legale e-mail",
    lead: "Avviso di riservatezza e avviso legale relativi alle e-mail inviate da AKYA Dijital Dönüşüm A.Ş.",
    teaser:
      "Consultate le condizioni di riservatezza, responsabilità e proprietà intellettuale relative alle e-mail e agli allegati inviati da AKYA Dijital Dönüşüm A.Ş.",
    heading: "Riservatezza e avviso legale",
    paragraphs: [
      "Questa e-mail e i relativi allegati possono contenere informazioni riservate e/o private e sono destinati esclusivamente all'uso della persona o dell'ente a cui sono indirizzati. Se non siete il destinatario di questa e-mail o non siete autorizzati in merito al suo contenuto, è vietato leggere, modificare, copiare, condividere con terzi, pubblicare, divulgare, inoltrare o utilizzare per qualsiasi scopo questa e-mail senza il previo consenso scritto del mittente e/o del relativo titolare dei diritti.",
      "Se non siete il destinatario previsto di questa e-mail o l'avete ricevuta per errore, vi preghiamo di informare immediatamente il mittente e di eliminare l'e-mail, insieme ai suoi allegati, dal vostro sistema.",
      "Non viene fornita alcuna garanzia che la comunicazione tramite posta elettronica sia sicura, ininterrotta o priva di errori. Di conseguenza, la trasmissione del messaggio può essere soggetta a ritardi, incompletezza, perdita, alterazione o virus. Nei limiti consentiti dalla normativa vigente, AKYA Dijital Dönüşüm A.Ş. non può essere ritenuta responsabile di tali disservizi durante la trasmissione dell'e-mail, né dei danni derivanti dall'uso, dalla condivisione, dall'inoltro o dalla conservazione non autorizzati del messaggio.",
      "Salvo diversa indicazione espressa, le opinioni e le valutazioni contenute in questa e-mail appartengono esclusivamente al mittente del messaggio e non devono essere considerate come opinione o dichiarazione ufficiale di AKYA Dijital Dönüşüm A.Ş.",
      "I diritti di proprietà intellettuale e industriale appartenenti ad AKYA Dijital Dönüşüm A.Ş. o creati per conto della società, contenuti in questa e-mail e nei suoi allegati o condivisi tramite essi, appartengono ai rispettivi titolari. Tutti i diritti patrimoniali e morali su qualsiasi informazione, documento, progetto, software, documentazione tecnica e altra opera dell'ingegno in tale ambito sono riservati. Ne è vietata la riproduzione, l'uso, la modifica o la condivisione con terzi senza il consenso scritto del relativo titolare dei diritti.",
    ],
  },
  ui: {
    page: "Chi siamo",
    sections: [
      "Il nostro approccio",
      "Come lavoriamo",
      "Organizzazione",
      "Qualità",
      "Sul campo",
      "Verimet",
      "Società del gruppo",
    ],
    sectionsLabel: "Sezioni della pagina",
    photoCorridor: "Corridoio del data center RTÜK",
    photoThermal: "Misure in sito e test termico",
    field: "Sul campo",
    fieldText: "Progetti che abbiamo completato e che portiamo avanti in data center pubblici e aziendali.",
    institutions: "Enti con cui lavoriamo",
    allReferences: "Vedi tutte le referenze",
    allProjects: "20 progetti in quattro continenti: tutti i nostri progetti",
    done: "Completato",
    ongoing: "In corso",
    verimetLabel: "Il marchio Verimet",
    verimetLink: "Scoprite le soluzioni PDU intelligenti Verimet",
    group: "Le società del gruppo",
    groupText: "Cinque marchi che operano in ambiti diversi sotto l'ombrello di AKYA Group.",
    allBrands: "Vedi tutti i marchi",
    readText: "Leggi l'avviso",
    closeTitle: "Valutiamo insieme i vostri progetti di infrastrutture critiche",
    closeText: "Contattate il team AKYA Group per le vostre esigenze di data center, bassa tensione, DCIM, test e analisi.",
    closeAction: "Contattateci",
    chartTeam: "Contatti del team",
    chartApply: "Invia una candidatura spontanea",
  },
};

export const aboutIn = (locale: Locale): AboutContent => ({ tr, en, it })[locale];
