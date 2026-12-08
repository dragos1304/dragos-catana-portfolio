import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { pageMeta } from "@/lib/meta";
import { Button, CtaBand, Eyebrow, FAQ, H2, Section } from "@/components/ui";
import { Guides } from "@/components/Guides";
import { Cards, linkCls, ServiceHead, ui } from "@/components/pages/ServicePages";
import { site } from "@/lib/site-config";
import { href, type Lang } from "@/lib/site-map";
import { formatEur as eur, PRICES } from "@/lib/pricing";

/**
 * The GEO optimisation page: owns the commercial query „optimizare GEO” (KEYWORD_PLAN.md §2).
 * The SEO service page keeps „optimizare SEO”; the GEO article keeps the informational „ce este GEO”.
 */

const GEO_ARTICLE = "/articole/ce-este-geo-optimizare-pentru-motoare-ai/";

const geo = {
  ro: {
    meta: {
      title: "Optimizare GEO: apari în ChatGPT, Gemini și AI Overviews",
      description: "Optimizare GEO pentru afaceri locale din România: conținut citabil, date structurate, profil Google și test lunar în ChatGPT. Audit gratuit.",
    },
    schemaName: "Optimizare GEO (generative engine optimization)",
    schemaDescription: "Optimizare pentru motoarele AI: audit al întrebărilor reale, date structurate, conținut citabil, acces pentru roboții AI, profil Google și monitorizare lunară în ChatGPT, Gemini, Perplexity și răspunsurile AI din Google.",
    eyebrow: "Optimizare GEO",
    h1: <>Optimizare GEO: fă-ți afacerea ușor de recomandat de <em className="font-accent font-normal tracking-normal text-orange-ink">AI</em>.</> as ReactNode,
    lead: "Clienții tăi întreabă tot mai des ChatGPT, Gemini sau Perplexity „pe cine să aleg?”. Optimizarea GEO (generative engine optimization) pregătește site-ul și prezența ta online ca asistenții AI să te înțeleagă, să te poată verifica și să te citeze. O fac personal, din Cluj-Napoca, pentru clinici, cabinete de avocatură și afaceri locale din toată România.",
    whatH2: "Ce este optimizarea GEO",
    what: <>GEO înseamnă optimizarea pentru motoarele generative: ChatGPT, Gemini, Claude, Perplexity și răspunsurile AI din Google (AI Overviews și AI Mode). Nu înlocuiește SEO-ul, ci îl continuă: asistenții AI folosesc în mare parte aceleași surse ca Google, dar preferă informații clare, consecvente și ușor de citat. Dacă vrei explicația pe larg, citește <Link className={linkCls} href={GEO_ARTICLE}>ce este GEO și cum diferă de SEO</Link>.</> as ReactNode,
    doH2: "Ce include optimizarea GEO",
    do: [
      ["Audit al întrebărilor reale", "Testez întrebările pe care le pun clienții tăi în ChatGPT, Gemini, Perplexity și în răspunsurile AI din Google. Notez dacă apari, pe ce loc, cum ești descris și ce concurenți sunt recomandați în locul tău."],
      ["Aceleași date despre firmă peste tot", "Nume, adresă, telefon, servicii și descriere identice pe site, pe profilul Google, pe LinkedIn și în cataloagele online. Asistenții AI au mai multă încredere în informații care se confirmă din mai multe surse."],
      ["Conținut pe care AI-ul îl poate cita", "Pagini care răspund direct, în primele rânduri, la întrebările clienților, plus întrebări frecvente formulate cum le scriu oamenii, inclusiv cele reale de pe forumuri și Reddit."],
      ["Date structurate", "Date structurate (JSON-LD) pentru firmă, servicii, persoane, articole și întrebări frecvente, ca motoarele să știe exact cine ești, ce faci și unde."],
      ["Acces pentru roboții AI", "robots.txt care permite roboții asistenților AI, semnale de conținut (Content Signals), fișierul llms.txt și o versiune Markdown a fiecărei pagini. Le folosesc pe propriul site, care trece toate verificările de bază din testul Cloudflare Agent Readiness."],
      ["Profil Google și recenzii", "Profilul de companie Google complet, categoriile potrivite și un proces simplu și corect de cerut recenzii reale. Recenziile și profilul sunt printre sursele pe care asistenții AI le citesc pentru recomandări locale."],
      ["Mențiuni în surse de încredere", "Cataloage de firme, profiluri profesionale și articole relevante. Fără linkuri cumpărate și fără recenzii false: acestea încalcă regulile Google și legea."],
      ["Monitorizare lunară", "Retestez aceleași întrebări în fiecare lună și îți trimit un raport scurt, în limbaj simplu: ce s-a schimbat, ce am făcut și ce urmează."],
    ] as [string, string][],
    stepsH2: "Cum lucrăm",
    steps: [
      ["1. Audit gratuit", `Manual, în maximum ${site.reply.ro}. Afli unde ești acum în Google și în asistenții AI.`],
      ["2. Plan", "Îți spun ce contează cel mai mult pentru afacerea ta, în ordinea impactului, și ce poți face singur."],
      ["3. Implementare", "Fac modificările pe site, date structurate, profilul Google și profilurile online, sau doar o parte din ele."],
      ["4. Măsurare", "Test lunar al acelorași întrebări, ca să vezi progresul cu date, nu cu promisiuni."],
    ] as [string, string][],
    vsH2: "Optimizare GEO sau SEO?",
    vs: <>Ai nevoie de amândouă, iar munca se suprapune în mare parte. SEO-ul te aduce în rezultatele Google; GEO te ajută să fii ales și numit în răspunsurile AI. Dacă ai nevoie de tot pachetul (SEO tehnic, SEO local, conținut și GEO), vezi serviciul de <Link className={linkCls} href={href("seo", "ro")}>optimizare SEO și vizibilitate în AI</Link>.</> as ReactNode,
    realH2: "Așteptări realiste",
    real: "Răspunsurile AI diferă de la un om la altul și se schimbă în timp, iar modelele se actualizează în ritmul lor. Nimeni nu poate garanta că ChatGPT te va recomanda. Ce promit: măsurăm de unde pornești, schimbăm ce influențează recomandările și îți arăt progresul lunar.",
    forH2: "Pentru cine este",
    for: ["Clinici medicale și stomatologice", "Cabinete de avocatură și avocați", "Afaceri locale care trăiesc din recomandări", "Firme care au deja site, dar nu apar în răspunsurile AI"],
    guidesTitle: "Ghiduri despre GEO și căutarea cu AI",
    guides: ["ce-este-geo-optimizare-pentru-motoare-ai", "cum-verifici-daca-ai-iti-mentioneaza-afacerea", "google-ai-mode-ai-overviews", "schema-markup-pentru-clinici-si-cabinete"] as string[] | null,
    faq: [
      { q: "Ce include optimizarea GEO?", a: "Un audit al întrebărilor reale în ChatGPT, Gemini, Perplexity și Google, date despre firmă identice peste tot, conținut care răspunde direct, date structurate, acces corect pentru roboții AI, profilul Google și recenzii reale, plus un test lunar al acelorași întrebări." },
      { q: "Cine face optimizare GEO în România?", a: `Dragoș Catană, web designer și specialist SEO din ${site.city}, face optimizare GEO pentru clinici, cabinete de avocatură și afaceri locale din toată România, cu audit gratuit livrat manual în maximum ${site.reply.ro}.` },
      { q: "În cât timp apar în ChatGPT după optimizarea GEO?", a: "De obicei în săptămâni sau luni. Corecturile tehnice și datele structurate se văd mai repede; încrederea (recenzii, mențiuni, conținut) se construiește în timp. Asistenții care caută pe web reacționează mai repede decât cei care se bazează doar pe ce au învățat." },
      { q: "Poți garanta că ChatGPT îmi va recomanda afacerea?", a: "Nu, și nimeni serios nu poate. Răspunsurile AI variază de la un om la altul. Pot măsura unde ești, schimba ce influențează recomandările și arăta lunar ce s-a schimbat." },
      { q: "Am nevoie de optimizare GEO dacă fac deja SEO?", a: "O bună parte se suprapune. Ce adaugă GEO: răspunsuri clare la întrebările clienților, aceleași date despre firmă în toate sursele, acces pentru roboții AI și testarea periodică a răspunsurilor AI, pe care un SEO clasic de obicei nu o face." },
      { q: "Funcționează și pentru AI Overviews și AI Mode din Google?", a: "Da. Google spune că pentru răspunsurile AI din căutare se aplică aceleași bune practici SEO: pagini indexabile, conținut util și date corecte. Pe lângă asta, urmăresc dacă paginile tale apar printre sursele citate." },
      { q: "Cât costă optimizarea GEO?", a: `Implementarea, o singură dată, costă între ${eur(PRICES.geo.from, "ro")} și ${eur(PRICES.geo.to, "ro")}, fără TVA, după cât de pregătit este site-ul și câte surse trebuie corectate. Lucrul lunar (SEO și vizibilitate în AI) pornește de la ${eur(PRICES.monthly.seo.local, "ro")} pe lună. Începi cu auditul gratuit.` },
    ],
  },
  en: {
    meta: {
      title: "GEO optimization in Romania: get cited by ChatGPT",
      description: "Generative engine optimization for local businesses in Romania: citable content, structured data, Google profile and a monthly ChatGPT check. Free audit.",
    },
    schemaName: "GEO optimization (generative engine optimization)",
    schemaDescription: "Optimisation for AI engines: real-question audit, structured data, citable content, access for AI crawlers, Google profile and monthly monitoring in ChatGPT, Gemini, Perplexity and Google's AI answers.",
    eyebrow: "GEO optimization",
    h1: <>GEO optimization: make your business easy for <em className="font-accent font-normal tracking-normal text-orange-ink">AI</em> to recommend.</> as ReactNode,
    lead: "More and more clients ask ChatGPT, Gemini or Perplexity “who should I choose?”. Generative engine optimization (GEO) prepares your site and your online presence so AI assistants can understand you, verify you and cite you. I do it personally, from Cluj-Napoca, for clinics, law firms and local businesses across Romania.",
    whatH2: "What GEO optimization is",
    what: "GEO means optimising for generative engines: ChatGPT, Gemini, Claude, Perplexity and Google's AI answers (AI Overviews and AI Mode). It doesn't replace SEO, it continues it: AI assistants largely use the same sources as Google, but prefer information that is clear, consistent and easy to quote." as ReactNode,
    doH2: "What GEO optimization includes",
    do: [
      ["Real-question audit", "I test the questions your clients ask in ChatGPT, Gemini, Perplexity and Google's AI answers, and note whether you appear, where, how you're described and which competitors are recommended instead."],
      ["The same business details everywhere", "Name, address, phone, services and description identical on your site, Google profile, LinkedIn and online directories. AI assistants trust facts that several sources confirm."],
      ["Content AI can quote", "Pages that answer clients' questions in the first lines, plus FAQs phrased the way people actually ask, including real questions from forums and Reddit."],
      ["Structured data", "JSON-LD for your business, services, people, articles and FAQs, so engines know exactly who you are, what you do and where."],
      ["Access for AI crawlers", "A robots.txt that welcomes AI assistants' crawlers, Content Signals, an llms.txt file and a Markdown version of every page. I use them on my own site, which passes every basic check in Cloudflare's Agent Readiness test."],
      ["Google profile and reviews", "A complete Google Business Profile, the right categories and a simple, fair way to ask for real reviews. Reviews and the profile are among the sources AI assistants read for local recommendations."],
      ["Mentions in trusted sources", "Business directories, professional profiles and relevant articles. No bought links and no fake reviews: they break Google's rules and the law."],
      ["Monthly monitoring", "I retest the same questions every month and send a short report in plain words: what changed, what I did and what's next."],
    ] as [string, string][],
    stepsH2: "How we work",
    steps: [
      ["1. Free audit", `By hand, within ${site.reply.en}. You learn where you stand on Google and in AI assistants.`],
      ["2. Plan", "I tell you what matters most for your business, in order of impact, and what you can do yourself."],
      ["3. Implementation", "I make the changes to the site, structured data, Google profile and online profiles, or just some of them."],
      ["4. Measurement", "A monthly test of the same questions, so you see progress with data, not promises."],
    ] as [string, string][],
    vsH2: "GEO or SEO?",
    vs: <>You need both, and most of the work overlaps. SEO gets you into Google's results; GEO helps you get chosen and named in AI answers. For the full package (technical SEO, local SEO, content and GEO), see <Link className={linkCls} href={href("seo", "en")}>SEO and AI visibility</Link>.</> as ReactNode,
    realH2: "Realistic expectations",
    real: "AI answers differ from person to person and change over time, and models update on their own schedule. Nobody can guarantee that ChatGPT will recommend you. What I promise: we measure where you start, change what influences recommendations and show you the progress every month.",
    forH2: "Who it's for",
    for: ["Medical and dental clinics", "Law firms and lawyers", "Local businesses that live on referrals", "Businesses that already have a site but don't appear in AI answers"],
    guidesTitle: "",
    guides: null as string[] | null,
    faq: [
      { q: "What does GEO optimization include?", a: "An audit of real questions in ChatGPT, Gemini, Perplexity and Google, the same business details everywhere, content that answers directly, structured data, proper access for AI crawlers, your Google profile and real reviews, plus a monthly test of the same questions." },
      { q: "Who does GEO optimization in Romania?", a: `Dragoș Catană, a web designer and SEO specialist in ${site.city}, does GEO optimization for clinics, law firms and local businesses across Romania, with a free audit done by hand within ${site.reply.en}.` },
      { q: "How long until I appear in ChatGPT?", a: "Usually weeks or months. Technical fixes and structured data show sooner; trust (reviews, mentions, content) builds over time. Assistants that search the web react faster than those relying only on what they learned." },
      { q: "Can you guarantee ChatGPT will recommend my business?", a: "No, and nobody serious can. AI answers vary from person to person. I can measure where you are, change what influences recommendations and show each month what changed." },
      { q: "Do I need GEO if I already do SEO?", a: "Much of it overlaps. What GEO adds: clear answers to clients' questions, the same business details in every source, access for AI crawlers and regular testing of AI answers, which classic SEO usually doesn't do." },
      { q: "Does it work for Google's AI Overviews and AI Mode?", a: "Yes. Google says the same SEO best practices apply to its AI search features: indexable pages, helpful content and accurate information. On top of that, I check whether your pages appear among the cited sources." },
      { q: "How much does GEO optimization cost?", a: `A one-off implementation costs ${eur(PRICES.geo.from, "en")} to ${eur(PRICES.geo.to, "en")} excluding VAT, depending on how ready your site is and how many sources need fixing. Monthly work (SEO and AI visibility) starts at ${eur(PRICES.monthly.seo.local, "en")} a month. You start with the free audit.` },
    ],
  },
};

export const geoMetadata = (lang: Lang): Metadata => pageMeta("geo", lang, geo[lang].meta);

export function GeoPage({ lang }: { lang: Lang }) {
  const c = geo[lang];
  return (
    <>
      <section className="border-b border-line bg-paper">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <ServiceHead k="geo" lang={lang} schemaName={c.schemaName} schemaDescription={c.schemaDescription} />
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h1 className="max-w-3xl font-serif text-[2.5rem] font-extrabold leading-[1] sm:text-6xl">{c.h1}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{c.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={href("audit", lang)}>{ui[lang].auditLong}</Button>
            <Button href={href("contact", lang)} variant="ghost">{ui[lang].quote}</Button>
          </div>
        </div>
      </section>

      <Section id="ce-este-optimizarea-geo">
        <H2>{c.whatH2}</H2>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">{c.what}</p>
      </Section>

      <Section id="ce-include" tint>
        <H2>{c.doH2}</H2>
        <Cards items={c.do} />
      </Section>

      <Section id="cum-lucram">
        <H2>{c.stepsH2}</H2>
        <Cards items={c.steps} cols="md:grid-cols-2 lg:grid-cols-4" />
      </Section>

      <Section id="geo-sau-seo" tint>
        <H2>{c.vsH2}</H2>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">{c.vs}</p>
      </Section>

      <Section id="pentru-cine">
        <H2>{c.forH2}</H2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {c.for.map((t) => <li key={t} className="flex gap-3 rounded-md border border-line bg-white p-4"><span aria-hidden className="text-orange-ink">✓</span>{t}</li>)}
        </ul>
      </Section>

      <Section id="asteptari-realiste" tint>
        <H2>{c.realH2}</H2>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">{c.real}</p>
      </Section>

      {c.guides && <Section id="ghiduri"><Guides title={c.guidesTitle} slugs={c.guides} /></Section>}

      <Section id="intrebari" tint>
        <FAQ items={c.faq} lang={lang} />
      </Section>
      <CtaBand lang={lang} />
    </>
  );
}
