import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { Breadcrumbs, CtaBand, FAQ, H2, Section } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { PriceEstimator } from "@/components/PriceEstimator";
import { pricingText } from "@/lib/pricing-text";
import { abs, breadcrumb } from "@/lib/schema";
import { careLevels, features, formatEur, INCLUDED_PAGES, localSeoParts, localSeoQuote, pageTypes, PRICES, seoLevels, siteTypes } from "@/lib/pricing";
import { site } from "@/lib/site-config";
import { getArticle } from "@/lib/articles";
import Link from "next/link";
import { href, pageName, type Lang } from "@/lib/site-map";

/**
 * The website cost calculator (simple and detailed) plus the full price list it uses, as plain HTML
 * so search engines and AI assistants can read every number. Prices: lib/pricing.ts only.
 */

const copy = {
  ro: {
    meta: { title: "Calculator cost site: cât costă un site în 2026", description: "Calculează cât costă un site de prezentare, pentru clinică, cabinet de avocatură sau magazin online: pachet de bază și preț pe pagină, cu fiecare cost explicat." },
    eyebrow: "Calculator cost site",
    h1: "Cât costă un site? Calculează aici.",
    short: `Pachet de bază cu ${INCLUDED_PAGES} pagini, apoi preț pe fiecare pagină în plus. Vezi fiecare cost, fără TVA.`,
    lead: `Fiecare site pornește de la un pachet de bază cu ${INCLUDED_PAGES} pagini. Fiecare pagină în plus costă după tipul ei, iar restul (texte, limbi, funcții) se adaugă separat. Vezi exact din ce se compune prețul.`,
    statsH2: "Pe scurt: cât costă un site în România",
    stats: [
      ["~1.000 €", "media pentru un site de prezentare la agențiile din România", "adsem.ro, iulie 2026", "https://adsem.ro/creare-site-web-pret/"],
      ["2.000–4.000 lei", "bugetul obișnuit al unei firme mici pentru un site de 4–6 pagini", "Netreach, 2026", "https://netreach.ro/blog/cat-costa-site-prezentare-2026/"],
      ["300–500 €/lună", "SEO pentru servicii locale într-un oraș mai mic decât Bucureștiul", "Carpathian Marketing, 2026", "https://www.carpathian-marketing-agency.ro/insights/cat-costa-seo-romania"],
      ["100–300 lei/lună", "mentenanța unui site, la prețurile publicate de agenții", "Perfect Pixel, A.Web Studio", "https://perfect-pixel.ro/blog/mentenanta-web/pret-mentenanta-site-wordpress/"],
    ] as [string, string, string, string][],
    statsNote: "Diferențele mari vin din ce intră în preț: un șablon completat de tine sau un site făcut de la zero, cu texte, SEO și date structurate. La mine vezi fiecare cost separat, mai sus.",
    guideText: "Vrei explicația pe larg, cu exemple și cu ce să compari între oferte?",
    guideLink: "Citește ghidul: cât costă un site în 2026",
    howH2: "Cum calculez prețul",
    how: [
      `Pachetul de bază include design, construcție, adaptare pentru telefon, SEO tehnic, date structurate, analiză cu acord pentru cookie-uri, formular de contact, predare și primele ${INCLUDED_PAGES} pagini.`,
      "Fiecare pagină în plus se adaugă liniar, la prețul tipului ei: o pagină de serviciu cere mai multă muncă decât una simplă.",
      "Textele, limbile suplimentare și funcțiile se adaugă separat, ca să plătești doar ce folosești. Serviciile lunare apar separat de costul site-ului.",
    ],
    baseH: "Pachetul de bază", baseCols: ["Tip de site", "Preț"],
    pageH: "Preț pe pagină în plus", pageCols: ["Tip de pagină", "Ce înseamnă", "Preț"],
    extraH: "Texte, limbi și extra", extraCols: ["Ce", "Preț"],
    extras: [
      ["Texte scrise de mine", `${formatEur(PRICES.copyPerPage, "ro")} / pagină`],
      ["Limbă suplimentară", `${formatEur(PRICES.language.fixed, "ro")} + ${formatEur(PRICES.language.perPage, "ro")} / pagină`],
      ["Redesign: plan de migrare și redirecționări 301", `${formatEur(PRICES.redesign.migration, "ro")} + ${formatEur(PRICES.redesign.perExistingUrl, "ro")} / adresă veche`],
      [`Magazin: produse peste primele ${PRICES.shop.includedProducts}`, `${formatEur(PRICES.shop.per50Products, "ro")} / 50 de produse`],
      ["Livrare urgentă (sub 2 săptămâni)", `+${Math.round(PRICES.rush * 100)}%`],
    ] as [string, string][],
    featH: "Funcții", featCols: ["Funcție", "Preț"],
    monthlyH: "Servicii lunare", monthlyCols: ["Serviciu", "Preț"],
    note: "Toate prețurile sunt în euro, fără TVA. Domeniul și găzduirea le plătești direct, pe numele tău. Estimarea nu este o ofertă: o confirm după o discuție scurtă.",
    faq: [
      { q: "Cât costă un site de prezentare în 2026?", a: `La mine, un site de prezentare pornește de la ${formatEur(PRICES.base.presentation, "ro")} fără TVA, cu ${INCLUDED_PAGES} pagini incluse. Un site cu 8 pagini și texte scrise de mine ajunge de obicei la aproximativ 1.000–1.100 €. Calculatorul de mai sus îți arată suma exactă pentru ce alegi.` },
      { q: "Cât costă un site pentru o clinică sau un cabinet de avocatură?", a: `Pachetul pornește de la ${formatEur(PRICES.base.clinic, "ro")} fără TVA. SEO-ul local se adaugă separat: profilul Google, cataloagele, verificarea datelor și SEO local pe fiecare pagină, fiecare cu prețul lui sau toate împreună cu 20% mai ieftin. Fiecare specialitate sau domeniu de practică are pagina ei, la ${formatEur(PRICES.page.service, "ro")}, iar fiecare medic sau avocat un profil, la ${formatEur(PRICES.page.profile, "ro")}.` },
      { q: "De ce costă paginile diferit?", a: "Pentru că munca diferă. O pagină de serviciu are nevoie de structură, întrebări frecvente și SEO pe căutarea ei; un profil de persoană este mai simplu. Așa plătești pentru ce primești, nu un preț mediu." },
      { q: "Ce nu este inclus în preț?", a: "Domeniul și găzduirea, pe care le plătești direct, pe numele tău, fotografiile profesionale și reclamele plătite. Textele sunt incluse doar dacă alegi să le scriu eu." },
      { q: "Estimarea din calculator este prețul final?", a: "Este o estimare făcută după aceleași reguli pe care le folosesc în ofertă. Prețul final îl confirm după o discuție scurtă, când știu exact ce pagini și funcții îți trebuie." },
      { q: "Cât costă mentenanța și SEO-ul după lansare?", a: `Mentenanța pornește de la ${formatEur(PRICES.monthly.care.basic, "ro")} pe lună, iar SEO-ul și vizibilitatea în AI de la ${formatEur(PRICES.monthly.seo.local, "ro")} pe lună. Sunt opționale și le poți opri oricând.` },
    ],
  },
  en: {
    meta: { title: "Website cost calculator: what a website costs", description: "Work out what a brochure, clinic, law firm or shop website costs in Romania: a base package plus a price per page, with every cost explained." },
    eyebrow: "Website cost calculator",
    h1: "What does a website cost? Work it out here.",
    short: `A base package with ${INCLUDED_PAGES} pages, then a price for each extra page. Every cost shown, excluding VAT.`,
    lead: `Every site starts from a base package with ${INCLUDED_PAGES} pages. Each extra page is priced by its type, and the rest (copy, languages, features) is added separately. You see exactly what makes up the price.`,
    statsH2: "In short: what a website costs in Romania",
    stats: [
      ["~€1,000", "the average for a brochure website at Romanian agencies", "adsem.ro, July 2026", "https://adsem.ro/creare-site-web-pret/"],
      ["2,000–4,000 lei", "the usual budget of a small business for a 4–6 page site (about €400–800)", "Netreach, 2026", "https://netreach.ro/blog/cat-costa-site-prezentare-2026/"],
      ["€300–500/month", "SEO for local services in a city smaller than Bucharest", "Carpathian Marketing, 2026", "https://www.carpathian-marketing-agency.ro/insights/cat-costa-seo-romania"],
      ["100–300 lei/month", "website maintenance at agencies' published prices (about €20–60)", "Perfect Pixel, A.Web Studio", "https://perfect-pixel.ro/blog/mentenanta-web/pret-mentenanta-site-wordpress/"],
    ] as [string, string, string, string][],
    statsNote: "The big differences come from what the price includes: a template you fill in yourself, or a site built from scratch with copy, SEO and structured data. With me you see every cost separately, above.",
    guideText: "Want the full explanation, with examples and what to compare between offers?",
    guideLink: "Read the guide: what a website costs in 2026 (in Romanian)",
    howH2: "How I calculate the price",
    how: [
      `The base package includes design, build, mobile layout, technical SEO, structured data, analytics with cookie consent, a contact form, handover and the first ${INCLUDED_PAGES} pages.`,
      "Each extra page is added linearly, at the price of its type: a service page takes more work than a simple one.",
      "Copy, extra languages and features are added separately, so you pay only for what you use. Monthly services are shown apart from the cost of the site.",
    ],
    baseH: "Base package", baseCols: ["Type of site", "Price"],
    pageH: "Price per extra page", pageCols: ["Page type", "What it means", "Price"],
    extraH: "Copy, languages and extras", extraCols: ["What", "Price"],
    extras: [
      ["Copy written by me", `${formatEur(PRICES.copyPerPage, "en")} / page`],
      ["Extra language", `${formatEur(PRICES.language.fixed, "en")} + ${formatEur(PRICES.language.perPage, "en")} / page`],
      ["Redesign: migration plan and 301 redirects", `${formatEur(PRICES.redesign.migration, "en")} + ${formatEur(PRICES.redesign.perExistingUrl, "en")} / old address`],
      [`Shop: products beyond the first ${PRICES.shop.includedProducts}`, `${formatEur(PRICES.shop.per50Products, "en")} / 50 products`],
      ["Rush delivery (under 2 weeks)", `+${Math.round(PRICES.rush * 100)}%`],
    ] as [string, string][],
    featH: "Features", featCols: ["Feature", "Price"],
    monthlyH: "Monthly services", monthlyCols: ["Service", "Price"],
    note: "All prices are in euro, excluding VAT. You pay the domain and hosting directly, in your name. An estimate is not an offer: I confirm it after a short call.",
    faq: [
      { q: "How much does a brochure website cost in 2026?", a: `With me, a brochure website starts at ${formatEur(PRICES.base.presentation, "en")} excluding VAT, with ${INCLUDED_PAGES} pages included. An 8-page site with copy written by me usually comes to about €1,000–1,100. The calculator above shows the exact sum for your choices.` },
      { q: "How much does a clinic or law firm website cost?", a: `The package starts at ${formatEur(PRICES.base.clinic, "en")} excluding VAT. Local SEO is added separately: the Google profile, directories, the consistency check and local SEO on every page, each at its own price or all together 20% cheaper. Each specialty or practice area gets its own page, at ${formatEur(PRICES.page.service, "en")}, and each doctor or lawyer a profile, at ${formatEur(PRICES.page.profile, "en")}.` },
      { q: "Why do pages cost different amounts?", a: "Because the work differs. A service page needs structure, FAQs and SEO for its search; a person profile is simpler. So you pay for what you get, not an average." },
      { q: "What isn't included in the price?", a: "The domain and hosting, which you pay directly in your name, professional photos and paid ads. Copy is included only if you choose to have me write it." },
      { q: "Is the calculator's estimate the final price?", a: "It's an estimate built with the same rules I use in offers. I confirm the final price after a short call, once I know exactly which pages and features you need." },
      { q: "What do maintenance and SEO cost after launch?", a: `Maintenance starts at ${formatEur(PRICES.monthly.care.basic, "en")} a month, and SEO and AI visibility at ${formatEur(PRICES.monthly.seo.local, "en")} a month. Both are optional and you can stop them at any time.` },
    ],
  },
};

export const calculatorMetadata = (lang: Lang): Metadata => pageMeta("calculator", lang, copy[lang].meta);

/** Slug the article writer uses for the pricing guide. */
export const PRICING_GUIDE_SLUG = "cat-costa-un-site";

const th = "py-3 pr-4 text-sm font-semibold uppercase tracking-wider text-muted";
function PriceTable({ title, cols, rows }: { title: string; cols: string[]; rows: (string | number)[][] }) {
  return (
    <div className="mt-10">
      <h3 className="font-serif text-2xl font-extrabold">{title}</h3>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-left">
          <thead><tr className="border-b border-ink/20">{cols.map((c) => <th key={c} scope="col" className={th}>{c}</th>)}</tr></thead>
          <tbody className="divide-y divide-line">
            {rows.map((r) => (
              <tr key={String(r[0])}>{r.map((cell, i) => i === 0
                ? <th key={i} scope="row" className="py-3 pr-4 font-medium text-ink">{cell}</th>
                : <td key={i} className={`py-3 pr-4 ${i === r.length - 1 ? "whitespace-nowrap font-semibold text-ink" : "text-muted"}`}>{cell}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function CalculatorPage({ lang }: { lang: Lang }) {
  const c = copy[lang];
  const t = pricingText[lang];
  const per = lang === "ro" ? "/lună" : "/month";
  /** The pricing guide, linked once the article writer has published it (KEYWORD_PLAN.md queue #20). */
  const guide = getArticle(PRICING_GUIDE_SLUG);
  const crumbs = [{ name: pageName("home", lang), path: href("home", lang) }, { name: pageName("calculator", lang), path: href("calculator", lang) }];
  return (
    <>
      <JsonLd data={[
        breadcrumb(crumbs),
        { "@context": "https://schema.org", "@type": "WebApplication", name: c.eyebrow, url: abs(href("calculator", lang)), applicationCategory: "BusinessApplication", operatingSystem: "Any", inLanguage: lang === "ro" ? "ro-RO" : "en", offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" }, provider: { "@id": `${site.url}/#person` } },
      ]} />
      {/* Compact header: the calculator itself is the first thing in view, on a phone and on a computer. */}
      <section id="calculator" className="bg-canvas">
        <div className="mx-auto w-full max-w-6xl px-5 pb-12 pt-5 sm:px-8 sm:pb-16 sm:pt-7">
          <Breadcrumbs lang={lang} className="mb-2" items={[{ name: crumbs[0].name, href: crumbs[0].path }, { name: crumbs[1].name }]} />
          <h1 className="font-serif text-[1.75rem] font-extrabold leading-[1.1] sm:text-4xl">{c.h1}</h1>
          <p className="mt-1.5 max-w-3xl text-[15px] leading-snug text-muted sm:text-base">{c.short}</p>
          <div className="mt-5">
            <PriceEstimator lang={lang} />
          </div>
        </div>
      </section>

      <Section id="pe-scurt">
        <H2>{c.statsH2}</H2>
        <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {c.stats.map(([n, what, src, url]) => (
            <div key={n} className="rounded-md border border-line bg-white p-5">
              <dt className="font-serif text-3xl font-extrabold leading-none">{n}</dt>
              <dd className="mt-2 text-[15px] leading-snug text-muted">{what}</dd>
              <dd className="mt-3 text-xs"><a className="text-muted underline underline-offset-2" href={url} target="_blank" rel="noopener">{src}</a></dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 max-w-3xl text-muted">{c.statsNote}</p>
        {guide && <p className="mt-4 max-w-3xl text-muted">{c.guideText} <Link className="font-semibold text-orange-ink underline underline-offset-4" href={`/articole/${guide.slug}/`}>{c.guideLink}</Link>.</p>}
      </Section>

      <Section id="cum-calculez-pretul" tint>
        <H2>{c.howH2}</H2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">{c.lead}</p>
        <ol className="mt-6 max-w-3xl list-decimal space-y-3 pl-5 text-lg leading-relaxed text-muted">
          {c.how.map((h) => <li key={h}>{h}</li>)}
        </ol>
        <PriceTable title={c.baseH} cols={c.baseCols} rows={siteTypes.map((s) => [t.types[s], s === "redesign" ? `${formatEur(PRICES.base.redesign + PRICES.redesign.migration, lang)}+` : formatEur(PRICES.base[s], lang)])} />
        <PriceTable title={c.pageH} cols={c.pageCols} rows={pageTypes.map((p) => [t.pageTypes[p][0], t.pageTypes[p][1], formatEur(PRICES.page[p], lang)])} />
        <PriceTable title={c.extraH} cols={c.extraCols} rows={c.extras} />
        <PriceTable title={t.localH} cols={c.featCols} rows={[
          ...localSeoParts.map((p) => [`${t.local[p][0]}: ${t.local[p][1]}`, p === "pageSeo" ? `${formatEur(PRICES.localSeo.pageSeo, lang)}${t.perPage}` : formatEur(PRICES.localSeo[p], lang)]),
          [`${t.localAll} (${t.localSave}), ${lang === "ro" ? "exemplu pentru 8 pagini" : "example for 8 pages"}`, formatEur(localSeoQuote(8).package, lang)],
        ]} />
        <PriceTable title={c.featH} cols={c.featCols} rows={features.map((f) => [t.features[f], formatEur(PRICES.feature[f], lang)])} />
        <PriceTable title={c.monthlyH} cols={c.monthlyCols} rows={[
          ...careLevels.filter((k) => k !== "none").map((k) => [t.care[k], `${formatEur(PRICES.monthly.care[k], lang)}${per}`]),
          ...seoLevels.filter((k) => k !== "none").map((k) => [t.seo[k], `${formatEur(PRICES.monthly.seo[k], lang)}${per}`]),
        ]} />
        <p className="mt-8 max-w-3xl text-muted">{c.note}</p>
      </Section>

      <Section id="intrebari"><FAQ items={c.faq} lang={lang} /></Section>
      <CtaBand lang={lang} />
    </>
  );
}
