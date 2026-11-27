import { brands } from "./brands";
import { visibleProjects } from "./catalog";
import { contact } from "./contact";
import { insights } from "./insights";
import { referenceDetails } from "./reference-details";
import { referenceHref, references } from "./references";
import { sectorDetails } from "./sector-details";
import { sectors } from "./sectors";
import { absolute, site } from "./site";
import { sitePages, type SitePage } from "./site-index";
import { solutionDetails } from "./solution-details";
import { solutionFamilies } from "./solutions";

/**
 * llms.txt (llmstxt.org): yapay zekâ araçları için sitenin özeti ve önemli
 * sayfaları. Biçim: başlık, alıntı satırında özet, bölüm başlıkları altında
 * "- [Ad](adres): açıklama" listeleri; "Optional" bölümü atlanabilir ayrıntı.
 * llms-full.txt aynı içeriğin tam metnini verir.
 */
const link = (p: SitePage) => `- [${p.title}](${absolute(p.path)}): ${p.description}`;

const head = () =>
  [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${site.name} (${site.legalName}), Ankara merkezli bir mühendislik ve teknoloji şirketidir. Veri merkezi, zayıf akım sistemleri, DCIM yazılımları, termal ve basınç testleri, PoE analizleri, su ve karbon analizi alanlarında tasarım, kurulum, test ve izleme hizmeti verir.`,
    "",
    `- Adres: ${contact.address}`,
    `- E-posta: ${contact.email}`,
    `- Telefon: ${contact.phone}`,
    `- Site dili: Türkçe`,
  ].join("\n");

export function llmsTxt(): string {
  const pages = sitePages();
  const pick = (paths: string[]) => paths.map((x) => pages.find((p) => p.path === x)!).filter(Boolean);
  const families = solutionFamilies.map((f) => pages.find((p) => p.path === `/cozumler/${f.slug}`)!);
  const subs = pages.filter((p) => p.section === "Çözümler" && p.path.split("/").length === 4);
  const sectorPages = pages.filter((p) => p.section === "Sektörler" && p.path !== "/sektorler");
  const brandPages = pages.filter((p) => p.section === "Markalar" && p.path !== "/markalar");
  const refPages = references.map((r) => pages.find((p) => p.path === referenceHref(r))!);
  const insightPages = pages.filter((p) => p.section === "Teknik içgörüler" && p.path !== "/teknik-icgoruler");
  const projectPages = pages.filter(
    (p) => p.section === "Projeler" && p.path.split("/").length === 3 && p.path !== "/projeler/ar-ge-portfoyu",
  );

  const block = (title: string, list: SitePage[]) => [`## ${title}`, "", ...list.map(link)].join("\n");
  return [
    head(),
    block("Kurumsal", pick(["/hakkimizda", "/iletisim", "/projeler", "/projeler/ar-ge-portfoyu", "/referanslar"])),
    block("Çözüm alanları", families),
    block("Sektörler", sectorPages),
    block("Markalar", brandPages),
    block("Veri merkezi referansları", refPages),
    block("Teknik içgörüler", insightPages),
    block("Optional", [...subs, ...projectPages]),
    `Tam metin: ${absolute("/llms-full.txt")}`,
    "",
  ].join("\n\n");
}

export function llmsFullTxt(): string {
  const out: string[] = [head()];

  out.push("## Çözüm alanları");
  for (const f of solutionFamilies) {
    out.push(
      [
        `### ${f.heroTitle}`,
        `Adres: ${absolute(`/cozumler/${f.slug}`)}`,
        f.heroLead,
        ...f.intro.paragraphs,
        `${f.scope.title}:`,
        ...f.scope.items.map((i) => `- ${i.title}: ${i.text}`),
        "Alt çözümler:",
        ...f.subs.map((s) => {
          const d = solutionDetails[`${f.slug}/${s.slug}`];
          return `- [${s.title}](${absolute(`/cozumler/${f.slug}/${s.slug}`)}): ${d?.lead ?? s.text ?? ""}`;
        }),
      ].join("\n"),
    );
  }

  out.push("## Sektörler");
  for (const s of sectors) {
    const d = sectorDetails[s.slug];
    out.push(
      [`### ${s.name}`, `Adres: ${absolute(`/sektorler/${s.slug}`)}`, d?.lead ?? s.summary, d ? d.approach.text : ""]
        .filter(Boolean)
        .join("\n"),
    );
  }

  out.push("## Markalar");
  for (const b of brands)
    out.push(
      [`### ${b.name}`, `Adres: ${absolute(`/markalar/${b.slug}`)}`, `Alan: ${b.field}`, b.summary, `Web sitesi: ${b.site}`].join(
        "\n",
      ),
    );

  out.push("## Veri merkezi referansları");
  for (const r of references) {
    const d = referenceDetails[r.slug];
    out.push(
      [
        `### ${r.title} (${r.status})`,
        `Adres: ${absolute(referenceHref(r))}`,
        d?.lead ?? r.summary,
        ...(d?.summary.paragraphs ?? []),
        ...(d?.works ?? r.works).map((w) => `- ${w.title}${"text" in w ? `: ${w.text}` : ""}`),
      ].join("\n"),
    );
  }

  out.push("## Projeler");
  for (const p of visibleProjects) {
    out.push(
      [
        `### ${p.title} (${p.client})`,
        `Adres: ${absolute(`/projeler/${p.slug}`)}`,
        p.location ? `Yer: ${p.location}` : "",
        `Teknoloji: ${p.technology}`,
        `Nedir: ${p.what}`,
        `Nasıl çalışır: ${p.does}`,
        ...p.steps.map((s, i) => `${i + 1}. ${s}`),
        `Faydası: ${p.benefit}`,
      ]
        .filter(Boolean)
        .join("\n"),
    );
  }

  out.push("## Teknik içgörüler");
  for (const i of insights) {
    out.push(
      [
        `### ${i.title}`,
        `Adres: ${absolute(`/teknik-icgoruler/${i.slug}`)}`,
        `Tarih: ${i.date}`,
        i.lead,
        ...i.sections.flatMap((s) => [`#### ${s.title}`, ...s.paragraphs, ...s.items.map((x) => `- ${x}`)]),
      ].join("\n"),
    );
  }

  return out.join("\n\n") + "\n";
}
