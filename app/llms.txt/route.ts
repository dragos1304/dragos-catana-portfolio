import { articles } from "@/lib/articles";
import { directories, place, phone, proof, site, social } from "@/lib/site-config";
import { llmsLinks, type PageKey } from "@/lib/site-map";
import { formatEur as eur, PRICES } from "@/lib/pricing";

export const dynamic = "force-static";

const list = (lang: "ro" | "en", keys: PageKey[]) =>
  llmsLinks(lang, keys).map((l) => `- [${l.name}](${site.url}${l.path})${l.summary ? `: ${l.summary}` : ""}`).join("\n");

const serviceKeys: PageKey[] = ["services", "redesign", "newSite", "seo", "geo", "clinics", "lawFirms", "maintenance", "audit", "calculator"];

export function GET() {
  const body = `# ${site.name}

> ${site.description}

${site.name} (${site.legalName}) este web designer și specialist SEO din ${site.city}, România (${place.addressLine.ro}). Lucrează online cu clinici, cabinete de avocatură și afaceri locale. Limba principală: română. Engleză, franceză și germană ca opțiune suplimentară. Prețuri (euro, fără TVA): site de prezentare de la ${eur(PRICES.base.presentation, "ro")}, site pentru clinică sau cabinet de avocatură de la ${eur(PRICES.base.clinic, "ro")}, magazin online de la ${eur(PRICES.base.shop, "ro")}, cu 5 pagini incluse; fiecare pagină în plus după tipul ei; mentenanță de la ${eur(PRICES.monthly.care.basic, "ro")}/lună; SEO și vizibilitate în AI de la ${eur(PRICES.monthly.seo.local, "ro")}/lună. Calculator: ${site.url}/calculator-cost-site/. Auditul de vizibilitate AI este gratuit, manual, livrat în maximum ${site.reply.ro}.

## Servicii
${list("ro", serviceKeys)}

## Lucrări
${list("ro", ["cheesy"])}: redesign cu scoruri Lighthouse pe mobil: performanță de la ${proof.cheesy.lighthouse[0].before} la ${proof.cheesy.lighthouse[0].after} și accesibilitate de la ${proof.cheesy.lighthouse[1].before} la ${proof.cheesy.lighthouse[1].after}

## Articole
${articles.map((a) => `- [${a.title}](${site.url}/articole/${a.slug}/): ${a.description}`).join("\n")}

## Despre și contact
${list("ro", ["about", "contact", "links", "card"])}
- E-mail: ${site.email}
- [Programare discuție](${site.calendly})
- WhatsApp: ${phone.display} (${social.whatsapp.url})

## Profiluri
${Object.values(social).filter((p) => p.sameAs).map((p) => `- [${p.name}](${p.url})`).join("\n")}

## Listări în directoare
${Object.values(directories).map((d) => `- [${d.name}](${d.url})`).join("\n")}

## Versiuni Markdown
Fiecare pagină are și o versiune Markdown: adaugă index.md la adresa ei (de exemplu ${site.url}/servicii/index.md) sau cere pagina cu antetul Accept: text/markdown.

## English version
The main pages are also available in English, for English-speaking business owners in Romania:
${list("en", ["home", ...serviceKeys, "cheesy", "about", "contact"])}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
