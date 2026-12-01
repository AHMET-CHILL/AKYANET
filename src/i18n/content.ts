import type { Locale } from "./config";

/**
 * Veri dosyalarındaki (src/lib) Türkçe ad ve özetlerin çevirileri.
 * Türkçe veriye dokunulmaz; bu katman kayıt kısaltmasına (slug) ya da Türkçe
 * metne göre üzerine yazar, karşılığı olmayan alan Türkçe kalır.
 * Teknik terimler (SCADA, DCIM, PUE, PoE…) ve kurum/marka adları çevrilmez.
 * Çeviri: 2026-12-01, yayından önce ana dili İngilizce/İtalyanca olan biri okumalı.
 */

type Tx = Partial<Record<Exclude<Locale, "tr">, string>>;
type FamilyTx = { name: Tx; summary: Tx; heroTitle?: Tx; heroLead?: Tx };

export const groupTx: Record<string, Tx> = {
  "Dijital altyapılar": { en: "Digital infrastructure", it: "Infrastrutture digitali" },
  "Kritik tesis mühendisliği": { en: "Critical facility engineering", it: "Ingegneria degli impianti critici" },
  "Sürdürülebilirlik ve analiz": { en: "Sustainability and analysis", it: "Sostenibilità e analisi" },
  // Sektör grupları
  "Kritik altyapılar": { en: "Critical infrastructure", it: "Infrastrutture critiche" },
  "Yapılar ve tesisler": { en: "Buildings and facilities", it: "Edifici e impianti" },
  "Sürdürülebilirlik odaklı alanlar": { en: "Sustainability-focused areas", it: "Ambiti orientati alla sostenibilità" },
  // Alt çözüm grupları (menü)
  "Kurulum ve büyütme": { en: "Build and expansion", it: "Realizzazione ed espansione" },
  Enerji: { en: "Power", it: "Energia" },
  Soğutma: { en: "Cooling", it: "Raffreddamento" },
  "Ağ ve kablolama": { en: "Network and cabling", it: "Rete e cablaggio" },
  "İzleme ve güvenlik": { en: "Monitoring and security", it: "Monitoraggio e sicurezza" },
  "Devreye alma ve işletme": { en: "Commissioning and operation", it: "Messa in servizio e gestione" },
  "İzleme ve analiz": { en: "Monitoring and analytics", it: "Monitoraggio e analisi" },
  "Üretim ve kurumsal sistemler": { en: "Production and enterprise systems", it: "Sistemi di produzione e aziendali" },
  "Geçiş kontrol ve biyometri": { en: "Access control and biometrics", it: "Controllo accessi e biometria" },
  "Personel ve varlık takibi": { en: "Staff and asset tracking", it: "Tracciamento di personale e beni" },
  "Güvenlik tarama ve araç geçişi": { en: "Security screening and vehicle access", it: "Controlli di sicurezza e accesso veicoli" },
};

export const familyTx: Record<string, FamilyTx> = {
  "veri-merkezi": {
    name: { en: "Data Centre", it: "Data Center" },
    summary: {
      en: "We design scalable, secure and observable data centre infrastructure for critical workloads.",
      it: "Progettiamo infrastrutture data center scalabili, sicure e monitorabili per carichi di lavoro critici.",
    },
    heroTitle: { en: "Data Centre Solutions", it: "Soluzioni per data center" },
    heroLead: {
      en: "Design, analysis, testing and management services for critical digital infrastructure.",
      it: "Servizi di progettazione, analisi, collaudo e gestione per infrastrutture digitali critiche.",
    },
  },
  "dcim-yazilimlari": {
    name: { en: "DCIM Software", it: "Software DCIM" },
    summary: {
      en: "We make data centre assets, energy consumption and capacity use manageable from a single screen.",
      it: "Rendiamo gestibili da un'unica schermata gli asset del data center, i consumi energetici e l'uso della capacità.",
    },
    heroTitle: { en: "DCIM Software", it: "Software DCIM" },
    heroLead: {
      en: "Monitor, manage and optimise your data centres, technical rooms and critical infrastructure from one place.",
      it: "Monitorate, gestite e ottimizzate data center, locali tecnici e infrastrutture critiche da un unico punto.",
    },
  },
  "zayif-akim-sistemleri": {
    name: { en: "Low-Voltage Systems", it: "Sistemi a bassa tensione" },
    summary: {
      en: "We engineer security, communication and monitoring systems in line with building operations.",
      it: "Progettiamo sistemi di sicurezza, comunicazione e monitoraggio coerenti con la gestione dell'edificio.",
    },
    heroTitle: { en: "Low-Voltage Systems", it: "Sistemi a bassa tensione" },
    heroLead: {
      en: "Integrated digital infrastructure for data, security, communication and building technologies.",
      it: "Infrastrutture digitali integrate per dati, sicurezza, comunicazione e tecnologie dell'edificio.",
    },
  },
  "termal-testler": {
    name: { en: "Thermal Testing", it: "Test termici" },
    summary: {
      en: "We measure heat distribution in critical facilities to reveal risk points and areas for improvement.",
      it: "Misuriamo la distribuzione del calore negli impianti critici per individuare punti a rischio e margini di miglioramento.",
    },
    heroTitle: { en: "Thermal Testing", it: "Test termici" },
    heroLead: {
      en: "We assess temperature distribution, airflow and cooling performance in data centres and critical facilities with a measurement-led engineering approach.",
      it: "Valutiamo distribuzione delle temperature, flussi d'aria e prestazioni di raffreddamento in data center e impianti critici con un approccio ingegneristico basato sulla misura.",
    },
  },
  "basinc-testleri": {
    name: { en: "Pressure Testing", it: "Test di pressione" },
    summary: {
      en: "We test facility and room pressure conditions to assess airflow, airtightness and operational safety.",
      it: "Testiamo le condizioni di pressione di impianti e locali per valutare flussi d'aria, tenuta e sicurezza operativa.",
    },
    heroTitle: { en: "Pressure Testing", it: "Test di pressione" },
    heroLead: {
      en: "We improve operational reliability by measuring air tightness, pressure balance and containment performance in critical facilities.",
      it: "Aumentiamo l'affidabilità operativa misurando tenuta all'aria, equilibrio di pressione e prestazioni del contenimento negli impianti critici.",
    },
  },
  "poe-analizleri": {
    name: { en: "PoE Analysis", it: "Analisi PoE" },
    summary: {
      en: "With post-occupancy performance analysis we measure real operating efficiency and user experience.",
      it: "Con analisi delle prestazioni in esercizio misuriamo l'efficienza operativa reale e l'esperienza degli utenti.",
    },
    heroTitle: { en: "PoE Analysis", it: "Analisi PoE" },
    heroLead: {
      en: "We analyse power budget, capacity and performance of PoE infrastructure for IP cameras, access control, wireless networks and IoT devices.",
      it: "Analizziamo budget di potenza, capacità e prestazioni delle infrastrutture PoE per telecamere IP, controllo accessi, reti wireless e dispositivi IoT.",
    },
  },
  "karbon-analizi": {
    name: { en: "Carbon Analysis", it: "Analisi del carbonio" },
    summary: {
      en: "We measure the carbon impact of operations and identify reduction opportunities and reportable sustainability steps.",
      it: "Misuriamo l'impatto di carbonio delle attività e individuiamo opportunità di riduzione e passi di sostenibilità rendicontabili.",
    },
    heroTitle: { en: "Carbon Analysis and Emissions Management", it: "Analisi del carbonio e gestione delle emissioni" },
    heroLead: {
      en: "We measure and analyse emissions from energy use, facility operations and digital infrastructure, and develop reduction strategies.",
      it: "Misuriamo e analizziamo le emissioni di consumi energetici, gestione degli impianti e infrastrutture digitali, e sviluppiamo strategie di riduzione.",
    },
  },
  "su-analizi": {
    name: { en: "Water Analysis", it: "Analisi dell'acqua" },
    summary: {
      en: "We analyse water consumption data to identify efficiency, recovery and sustainable use opportunities.",
      it: "Analizziamo i dati di consumo idrico per individuare opportunità di efficienza, recupero e uso sostenibile.",
    },
    heroTitle: { en: "Water Analysis and Resource Efficiency", it: "Analisi dell'acqua ed efficienza delle risorse" },
    heroLead: {
      en: "We analyse water use, consumption patterns and efficiency opportunities in your facilities to build sustainable, measurable water management.",
      it: "Analizziamo consumi, abitudini d'uso e opportunità di efficienza idrica nei vostri impianti per una gestione dell'acqua sostenibile e misurabile.",
    },
  },
};

/** Alt çözüm adları (slug → çeviri) */
export const subTx: Record<string, Tx> = {
  "veri-merkezi-insaasi": { en: "Data Centre Construction", it: "Realizzazione di data center" },
  "veri-merkezi-kapasite-artirimi-modernizasyon": {
    en: "Data Centre Capacity Expansion and Modernisation",
    it: "Ampliamento e ammodernamento di data center",
  },
  "enerji-altyapisi": { en: "Power Infrastructure", it: "Infrastruttura elettrica" },
  "ups-ve-kesintisiz-guc-sistemleri": { en: "UPS and Uninterruptible Power Systems", it: "UPS e sistemi di continuità" },
  "jenerator-yedek-guc-altyapisi": { en: "Generator and Backup Power", it: "Generatori e alimentazione di riserva" },
  "rack-kabinet-pdu-altyapisi": { en: "Rack, Cabinet and PDU Infrastructure", it: "Infrastruttura rack, armadi e PDU" },
  "veri-merkezi-sogutma-sistemleri": { en: "Data Centre Cooling Systems", it: "Sistemi di raffreddamento per data center" },
  "hava-akisi-containment-cozumleri": { en: "Airflow and Containment Solutions", it: "Soluzioni per flussi d'aria e contenimento" },
  "fiber-cat6-kablolama-altyapisi": { en: "Fibre and Cat6 Cabling", it: "Cablaggio in fibra e Cat6" },
  "network-sistem-odasi-altyapisi": { en: "Network and System Room Infrastructure", it: "Infrastruttura di rete e sala sistemi" },
  "veri-merkezi-izleme-alarm-yonetimi": {
    en: "Data Centre Monitoring and Alarm Management",
    it: "Monitoraggio e gestione allarmi del data center",
  },
  "veri-merkezi-otomasyon-cozumleri": { en: "Data Centre Automation", it: "Automazione del data center" },
  "fiziksel-guvenlik-erisim-kontrolu": { en: "Physical Security and Access Control", it: "Sicurezza fisica e controllo accessi" },
  "yangin-algilama-sondurme-sistemleri": {
    en: "Fire Detection and Suppression Systems",
    it: "Sistemi di rilevazione e spegnimento incendi",
  },
  "topraklama-parafudr-sistemleri": { en: "Earthing and Surge Protection", it: "Messa a terra e protezione da sovratensioni" },
  "test-devreye-alma-commissioning": { en: "Testing and Commissioning", it: "Collaudo e messa in servizio" },
  "enerji-verimliligi-pue-optimizasyonu": {
    en: "Energy Efficiency and PUE Optimisation",
    it: "Efficienza energetica e ottimizzazione del PUE",
  },
  "bakim-operasyon-periyodik-kontrol": {
    en: "Maintenance, Operations and Periodic Inspection",
    it: "Manutenzione, gestione e controlli periodici",
  },
  verimet: { en: "Verimet Smart PDU Solutions", it: "Soluzioni PDU intelligenti Verimet" },
  "scada-entegrasyonu": { en: "SCADA Integration", it: "Integrazione SCADA" },
  "hmi-arayuzleri": { en: "HMI Interfaces", it: "Interfacce HMI" },
  "raporlama-yazilimi": { en: "Reporting Software", it: "Software di reportistica" },
  "bulut-tabanli-izleme": { en: "Cloud-Based Monitoring", it: "Monitoraggio in cloud" },
  "buyuk-veri-analizi": { en: "Big Data Analytics", it: "Analisi dei big data" },
  "sap-erp-entegrasyonu": { en: "SAP / ERP Integration", it: "Integrazione SAP / ERP" },
  "mrp-malzeme-ihtiyac-planlama": { en: "MRP - Material Requirements Planning", it: "MRP - Pianificazione dei fabbisogni" },
  "mom-uretim-operasyon-yonetimi": { en: "MOM - Manufacturing Operations Management", it: "MOM - Gestione delle operazioni di produzione" },
  "stok-takip-yazilimi": { en: "Inventory Tracking Software", it: "Software di gestione scorte" },
  "andon-ekran-yonetim-sistemi": { en: "Andon Display Management System", it: "Sistema di gestione display Andon" },
  "pdks-personel-devam-kontrol-sistemi": { en: "Time and Attendance System", it: "Sistema di rilevazione presenze" },
  "kartli-gecis-sistemleri": { en: "Card Access Systems", it: "Sistemi di accesso con badge" },
  "biyometrik-yuz-tanima-sistemi": { en: "Biometric Face Recognition", it: "Riconoscimento facciale biometrico" },
  "biyometrik-avuc-ici-damar-okuma": { en: "Biometric Palm Vein Reading", it: "Lettura biometrica delle vene del palmo" },
  "parmak-izi-okuma-sistemi": { en: "Fingerprint Reading System", it: "Sistema di lettura delle impronte digitali" },
  "personel-konum-takip-sistemi": { en: "Staff Location Tracking", it: "Localizzazione del personale" },
  "personel-giris-takip-sistemi": { en: "Staff Entry Tracking", it: "Tracciamento degli ingressi del personale" },
  "x-ray-cihazlari": { en: "X-Ray Equipment", it: "Apparecchiature a raggi X" },
  "elektromekanik-kilit-sistemleri": { en: "Electromechanical Locking Systems", it: "Sistemi di chiusura elettromeccanici" },
  "ogs-otomatik-arac-gecis-sistemleri": { en: "Automatic Vehicle Access Systems", it: "Sistemi di accesso automatico dei veicoli" },
  "terahertz-sistemleri": { en: "Terahertz Systems", it: "Sistemi terahertz" },
  "rfid-etiket-takip-cozumleri": { en: "RFID Tag Tracking", it: "Tracciamento con tag RFID" },
  "goruntu-isleme": { en: "Image Processing", it: "Elaborazione delle immagini" },
  "goruntu-kalite-kontrol": { en: "Image-Based Quality Control", it: "Controllo qualità basato su immagini" },
  "2d-goruntu-isleme": { en: "2D Image Processing", it: "Elaborazione di immagini 2D" },
  "3d-goruntu-isleme": { en: "3D Image Processing", it: "Elaborazione di immagini 3D" },
  "boyut-renk-ve-doku-analizi": { en: "Size, Colour and Texture Analysis", it: "Analisi di dimensioni, colore e texture" },
  "endustriyel-goruntu-isleme-cozumleri": { en: "Industrial Image Processing", it: "Elaborazione di immagini industriali" },
  "goruntu-isleme-kameralari": { en: "Machine Vision Cameras", it: "Telecamere per visione artificiale" },
  "uyarlanabilir-goruntu-isleme-cozumleri": { en: "Adaptive Image Processing", it: "Elaborazione adattiva delle immagini" },
  "basinc-ve-hava-akisi-izleme": { en: "Pressure and Airflow Monitoring", it: "Monitoraggio di pressione e flussi d'aria" },
  "containment-performans-raporlama": { en: "Containment Performance Reporting", it: "Report sulle prestazioni del contenimento" },
  "personel-isyeri-verimliligi-cozumleri": { en: "Workplace Productivity Solutions", it: "Soluzioni per la produttività sul lavoro" },
  "barkod-ve-stok-takip-cozumleri": { en: "Barcode and Inventory Tracking", it: "Codici a barre e gestione scorte" },
  "model-fabrika": { en: "Model Factory", it: "Fabbrica modello" },
  "egitim-kitleri-cozumleri": { en: "Training Kit Solutions", it: "Kit didattici" },
  "robotik-montaj-sistemleri": { en: "Robotic Assembly Systems", it: "Sistemi di assemblaggio robotizzati" },
  "auto-scale": { en: "Auto Scale", it: "Auto Scale" },
  "karbon-raporlama-ve-veri-analitigi": { en: "Carbon Reporting and Data Analytics", it: "Rendicontazione del carbonio e analisi dei dati" },
  "enerji-ve-tuketim-izleme": { en: "Energy and Consumption Monitoring", it: "Monitoraggio di energia e consumi" },
  "atik-su-aritma-simulasyon-yazilimi": {
    en: "Wastewater Treatment Simulation Software",
    it: "Software di simulazione per il trattamento delle acque reflue",
  },
  "su-tuketimi-ve-performans-raporlama": {
    en: "Water Consumption and Performance Reporting",
    it: "Report su consumi idrici e prestazioni",
  },
};

export const sectorTx: Record<string, { name: Tx; summary: Tx }> = {
  "veri-merkezleri": {
    name: { en: "Data Centres", it: "Data center" },
    summary: {
      en: "An engineering approach to power, cooling, monitoring, low-voltage systems and sustainability for data centres that cannot stop.",
      it: "Un approccio ingegneristico a energia, raffreddamento, monitoraggio, bassa tensione e sostenibilità per data center che non possono fermarsi.",
    },
  },
  "kamu-ve-kritik-altyapilar": {
    name: { en: "Public and Critical Infrastructure", it: "Pubblica amministrazione e infrastrutture critiche" },
    summary: {
      en: "Engineering services for public, defence, communication and critical operations that demand high reliability and continuity.",
      it: "Servizi di ingegneria per pubblica amministrazione, difesa, comunicazioni e operazioni critiche che richiedono alta affidabilità e continuità.",
    },
  },
  "teknoloji-operasyonlari": {
    name: { en: "Technology Operations", it: "Operazioni tecnologiche" },
    summary: {
      en: "Digital infrastructure and visibility for IT, network, monitoring, DCIM and operational data management.",
      it: "Infrastrutture digitali e visibilità per IT, rete, monitoraggio, DCIM e gestione dei dati operativi.",
    },
  },
  "endustriyel-tesisler": {
    name: { en: "Industrial Facilities", it: "Impianti industriali" },
    summary: {
      en: "Technical analysis, testing and infrastructure for production continuity, safety, energy efficiency and site traceability.",
      it: "Analisi tecniche, collaudi e infrastrutture per continuità produttiva, sicurezza, efficienza energetica e tracciabilità.",
    },
  },
  "ticari-yapilar": {
    name: { en: "Commercial Buildings", it: "Edifici commerciali" },
    summary: {
      en: "Solutions that improve security, automation, low-voltage systems and sustainability in offices, campuses and commercial buildings.",
      it: "Soluzioni che migliorano sicurezza, automazione, bassa tensione e sostenibilità in uffici, campus ed edifici commerciali.",
    },
  },
  "akilli-binalar-kurumsal-kampusler": {
    name: { en: "Smart Buildings and Corporate Campuses", it: "Edifici intelligenti e campus aziendali" },
    summary: {
      en: "Digital infrastructure that manages security, networking, central monitoring and resource efficiency across distributed building systems.",
      it: "Infrastrutture digitali che gestiscono insieme sicurezza, rete, monitoraggio centralizzato ed efficienza delle risorse in sistemi edilizi distribuiti.",
    },
  },
  "enerji-ve-surdurulebilirlik": {
    name: { en: "Energy and Sustainability", it: "Energia e sostenibilità" },
    summary: {
      en: "Analysis that makes carbon, water, energy consumption and environmental performance indicators measurable.",
      it: "Analisi che rendono misurabili carbonio, acqua, consumi energetici e indicatori di prestazione ambientale.",
    },
  },
  "karbon-ve-su-yonetimi": {
    name: { en: "Carbon and Water Management", it: "Gestione di carbonio e acqua" },
    summary: {
      en: "Linking emissions and water use data to facility operations to find reduction, saving and recovery opportunities.",
      it: "Collegare i dati di emissioni e consumi idrici alla gestione degli impianti per individuare opportunità di riduzione, risparmio e recupero.",
    },
  },
};

export const brandTx: Record<string, { field: Tx; summary: Tx }> = {
  "hekimhan-dijital": {
    field: { en: "Agricultural technology", it: "Tecnologie agricole" },
    summary: {
      en: "Based at Malatya Teknokent, it develops turnkey greenhouses, crop drying machines, smart drip irrigation and solar-powered farming systems.",
      it: "Con sede al Malatya Teknokent, sviluppa serre chiavi in mano, essiccatori per prodotti agricoli, irrigazione a goccia intelligente e sistemi agricoli a energia solare.",
    },
  },
  ankasera: {
    field: { en: "Smart farming R&D", it: "R&S per l'agricoltura intelligente" },
    summary: {
      en: "R&D for agriculture and industry: smart irrigation, autonomous harvesting and water treatment with plasma technology.",
      it: "R&S per agricoltura e industria: irrigazione intelligente, raccolta autonoma e trattamento dell'acqua con tecnologia al plasma.",
    },
  },
  "noa-teknoloji": {
    field: { en: "Environmental technology", it: "Tecnologie ambientali" },
    summary: {
      en: "Works in renewable energy and environmental technology across every software layer, from idea to product.",
      it: "Opera nelle energie rinnovabili e nelle tecnologie ambientali, in ogni livello del software, dall'idea al prodotto.",
    },
  },
  "mdb-medikal": {
    field: { en: "Healthcare software", it: "Software sanitario" },
    summary: {
      en: "Healthcare software that speeds up clinical processes: AI-assisted diagnosis, HL7 and FHIR integration, hospital camera systems.",
      it: "Software sanitario che accelera i processi clinici: diagnosi assistita dall'IA, integrazione HL7 e FHIR, sistemi di telecamere ospedaliere.",
    },
  },
  "bozok-dijital": {
    field: { en: "Data centre consultancy", it: "Consulenza per data center" },
    summary: {
      en: "Provides independent technical consultancy on behalf of investors in data centre projects, from feasibility to acceptance testing.",
      it: "Fornisce consulenza tecnica indipendente per conto degli investitori nei progetti di data center, dalla fattibilità ai collaudi di accettazione.",
    },
  },
};

export const catalogSectorTx: Record<string, { name: Tx; intro: Tx }> = {
  "su-ve-altyapi": {
    name: { en: "Water and infrastructure", it: "Acqua e infrastrutture" },
    intro: {
      en: "From city-scale water distribution to desalination plants: infrastructure monitored remotely with SCADA and RTU.",
      it: "Dalla distribuzione idrica urbana agli impianti di dissalazione: infrastrutture monitorate a distanza con SCADA e RTU.",
    },
  },
  enerji: {
    name: { en: "Energy, oil and gas", it: "Energia, petrolio e gas" },
    intro: {
      en: "From offshore fields to solar and biomass plants: automation and control in critical energy facilities.",
      it: "Dai giacimenti offshore agli impianti solari e a biomassa: automazione e controllo negli impianti energetici critici.",
    },
  },
  "akilli-sehir-ve-guvenlik": {
    name: { en: "Smart city and security", it: "Smart city e sicurezza" },
    intro: {
      en: "From urban IoT infrastructure to perimeter security: smart systems working in the field.",
      it: "Dall'infrastruttura IoT urbana alla sicurezza perimetrale: sistemi intelligenti operativi sul campo.",
    },
  },
  "savunma-ve-havacilik": {
    name: { en: "Defence and aerospace", it: "Difesa e aerospazio" },
    intro: {
      en: "From terahertz imaging to radar systems and power management electronics: advanced technology projects.",
      it: "Dall'imaging terahertz ai sistemi radar e all'elettronica di gestione della potenza: progetti ad alta tecnologia.",
    },
  },
  "endustri-ve-dijital-donusum": {
    name: { en: "Industry and digital transformation", it: "Industria e trasformazione digitale" },
    intro: {
      en: "From automotive to logistics: systems that turn production lines into data, and data into decisions.",
      it: "Dall'automotive alla logistica: sistemi che trasformano le linee di produzione in dati e i dati in decisioni.",
    },
  },
  "elektronik-ve-cihaz-tasarimi": {
    name: { en: "Electronics and device design", it: "Elettronica e progettazione di dispositivi" },
    intro: {
      en: "From PCB design to finished product: boards, sensors, measurement and communication devices.",
      it: "Dalla progettazione PCB al prodotto finito: schede, sensori, strumenti di misura e di comunicazione.",
    },
  },
  "saglik-tarim-ve-cevre": {
    name: { en: "Health, agriculture and environment", it: "Salute, agricoltura e ambiente" },
    intro: {
      en: "From sterile operating cabins to pest detection and carbon accounting: projects that touch everyday life.",
      it: "Dalle cabine operatorie sterili al rilevamento dei parassiti e al calcolo del carbonio: progetti che toccano la vita quotidiana.",
    },
  },
  arge: {
    name: { en: "R&D portfolio", it: "Portafoglio di R&S" },
    intro: {
      en: "R&D projects in measurement, analysis and AI; robotics, software and industrial IoT.",
      it: "Progetti di R&S in misura, analisi e intelligenza artificiale; robotica, software e IoT industriale.",
    },
  },
};

/** Proje etiketleri (katalogdaki üst etiket) */
export const labelTx: Record<string, Tx> = {
  "Su ve altyapı": { en: "Water and infrastructure", it: "Acqua e infrastrutture" },
  Enerji: { en: "Energy", it: "Energia" },
  "Akıllı şehir": { en: "Smart city", it: "Smart city" },
  Güvenlik: { en: "Security", it: "Sicurezza" },
  Haberleşme: { en: "Telecommunications", it: "Telecomunicazioni" },
  Savunma: { en: "Defence", it: "Difesa" },
  Endüstri: { en: "Industry", it: "Industria" },
  Lojistik: { en: "Logistics", it: "Logistica" },
  Elektronik: { en: "Electronics", it: "Elettronica" },
  Sağlık: { en: "Healthcare", it: "Sanità" },
  Tarım: { en: "Agriculture", it: "Agricoltura" },
  "Ar-Ge": { en: "R&D", it: "R&S" },
};

/** Proje adları ve tanım olan müşteri adları (kurum adları çevrilmez) */
export const projectTx: Record<string, { title: Tx; client?: Tx; location?: Tx; technology?: Tx }> = {
  "libya-yapay-nehir-scada": {
    title: { en: "Man-Made River SCADA and RTU", it: "SCADA e RTU per il Grande Fiume Artificiale" },
    client: { en: "EPC contractor", it: "Appaltatore EPC" },
    location: { en: "Libya", it: "Libia" },
    technology: { en: "SCADA, RTU, Telemetry", it: "SCADA, RTU, Telemetria" },
  },
  "aski-kaski-su-scada": {
    title: { en: "City Water SCADA and RTU", it: "SCADA e RTU per l'acqua urbana" },
  },
  "umman-tuzdan-arindirma-scada": {
    title: { en: "Desalination SCADA and RTU", it: "SCADA e RTU per la dissalazione" },
    client: { en: "Public water authority", it: "Ente idrico pubblico" },
    location: { en: "Oman", it: "Oman" },
    technology: { en: "SCADA, RTU, Process control", it: "SCADA, RTU, Controllo di processo" },
  },
  "bp-acik-deniz-scada": {
    title: { en: "Offshore Gas Injection SCADA", it: "SCADA per l'iniezione di gas offshore" },
    location: { en: "Abu Dhabi", it: "Abu Dhabi" },
    technology: { en: "SCADA, Offshore", it: "SCADA, Offshore" },
  },
  "abb-dcs-kabin-optimizasyonu": {
    title: { en: "DCS Cabinet Optimisation", it: "Ottimizzazione degli armadi DCS" },
    location: { en: "Paris, Abu Dhabi", it: "Parigi, Abu Dhabi" },
    technology: { en: "DCS, Cabinet engineering", it: "DCS, Ingegneria degli armadi" },
  },
  "kalyon-kosgeb-gunes-enerjisi": {
    title: { en: "Solar Plant Infrastructure and Concentrated Solar Panel", it: "Infrastruttura per impianto solare e pannello solare a concentrazione" },
    location: { en: "Türkiye, Van", it: "Turchia, Van" },
  },
  "kocsistem-akilli-sehir": {
    title: { en: "Smart City Platform, Phases 1 and 2", it: "Piattaforma smart city, fasi 1 e 2" },
    location: { en: "Kirkuk, Iraq", it: "Kirkuk, Iraq" },
  },
  "adalet-bakanligi-akilli-cit": {
    title: { en: "Smart Fence System", it: "Sistema di recinzione intelligente" },
    client: { en: "Ministry of Justice", it: "Ministero della Giustizia" },
    technology: { en: "Sensor, Alarm", it: "Sensori, Allarme" },
  },
  "iraqcell-vodafone-baz-istasyonu": {
    title: { en: "Base Station Remote Monitoring and Locking System", it: "Monitoraggio remoto e chiusura delle stazioni radio base" },
    location: { en: "Baghdad, Greece", it: "Baghdad, Grecia" },
    technology: { en: "Remote monitoring, Locking", it: "Monitoraggio remoto, Chiusura" },
  },
  "havelsan-terahertz": {
    title: { en: "Terahertz Systems", it: "Sistemi terahertz" },
  },
  "eurostars-hava-tespit-radari": {
    title: { en: "Air Target Detection and Security Radar", it: "Radar di rilevamento aereo e sicurezza" },
    location: { en: "Türkiye", it: "Turchia" },
    technology: { en: "Radar, Signal processing", it: "Radar, Elaborazione del segnale" },
  },
  "faurecia-otomotiv-uretim": {
    title: { en: "Automotive Production Solutions, 8 Countries", it: "Soluzioni per la produzione automotive, 8 paesi" },
    location: { en: "8 countries", it: "8 paesi" },
    technology: { en: "Industry 4.0, Automation", it: "Industria 4.0, Automazione" },
  },
  "sumitomo-robotik-boru-muayenesi": {
    title: { en: "Robotic Pipeline Inspection", it: "Ispezione robotizzata delle condotte" },
    location: { en: "Saudi Arabia", it: "Arabia Saudita" },
    technology: { en: "Robotics, Sensor", it: "Robotica, Sensori" },
  },
  "aras-kargo-akilli-dolap": {
    title: { en: "Logistics Locker Automation", it: "Automazione di armadietti logistici" },
    location: { en: "Türkiye", it: "Turchia" },
    technology: { en: "Automation, Electronic lock", it: "Automazione, Serratura elettronica" },
  },
  "elimko-olcum-cihazlari": {
    title: { en: "Industrial Measurement Device Family", it: "Famiglia di strumenti di misura industriali" },
    location: { en: "Türkiye", it: "Turchia" },
    technology: { en: "PCB, Measurement", it: "PCB, Misura" },
  },
  "novartis-steril-ameliyat-kabini": {
    title: { en: "Mobile Sterile Operating Cabin", it: "Cabina operatoria sterile mobile" },
    location: { en: "Türkiye", it: "Turchia" },
    technology: { en: "Medical device", it: "Dispositivo medico" },
  },
  "tmo-sune-tespit-sistemi": {
    title: { en: "Sunn Pest Detection System", it: "Sistema di rilevamento della cimice del grano" },
    location: { en: "Türkiye", it: "Turchia" },
    technology: { en: "Image processing", it: "Elaborazione delle immagini" },
  },
  "termal-goruntuleme-kalite-kontrol": {
    title: { en: "Quality Control with Thermal Imaging", it: "Controllo qualità con termografia" },
    technology: { en: "Thermal camera, AI", it: "Termocamera, IA" },
  },
  "toprak-analizorleri": {
    title: { en: "Soil Analysers", it: "Analizzatori del suolo" },
    technology: { en: "Spectroscopy, GSM / GPS", it: "Spettroscopia, GSM / GPS" },
  },
  "robot-tutucu-agirlik-sensoru": {
    title: { en: "Robot Gripper Weight Sensor", it: "Sensore di peso per pinza robotica" },
    technology: { en: "Robotics, Sensor", it: "Robotica, Sensori" },
  },
};

export const referenceTx: Record<string, Tx> = {
  "rtuk-veri-merkezi": { en: "RTÜK Data Centre", it: "Data center RTÜK" },
  "turk-telekom-umitkoy-veri-merkezi": { en: "Türk Telekom Ümitköy Data Centre", it: "Data center Türk Telekom Ümitköy" },
  "cevre-ve-sehircilik-bakanligi-veri-merkezi": {
    en: "Ministry of Environment and Urbanisation Data Centre",
    it: "Data center del Ministero dell'Ambiente e dell'Urbanistica",
  },
  "ptt-veri-merkezi": { en: "PTT Data Centre", it: "Data center PTT" },
};

/** Ülke adları (harita ve listeler) */
export const countryTx: Record<string, Tx> = {
  Türkiye: { en: "Türkiye", it: "Turchia" },
  İtalya: { en: "Italy", it: "Italia" },
  Fransa: { en: "France", it: "Francia" },
  İspanya: { en: "Spain", it: "Spagna" },
  Polonya: { en: "Poland", it: "Polonia" },
  Çekya: { en: "Czechia", it: "Cechia" },
  Yunanistan: { en: "Greece", it: "Grecia" },
  "Birleşik Krallık": { en: "United Kingdom", it: "Regno Unito" },
  BAE: { en: "UAE", it: "EAU" },
  Umman: { en: "Oman", it: "Oman" },
  Ürdün: { en: "Jordan", it: "Giordania" },
  Irak: { en: "Iraq", it: "Iraq" },
  "Suudi Arabistan": { en: "Saudi Arabia", it: "Arabia Saudita" },
  Libya: { en: "Libya", it: "Libia" },
  ABD: { en: "USA", it: "USA" },
  Meksika: { en: "Mexico", it: "Messico" },
};

/** Çeviri seçici: karşılık yoksa Türkçe metin */
export const pick = (locale: Locale, tr: string, tx?: Tx) => (locale === "tr" ? tr : (tx?.[locale] ?? tr));
