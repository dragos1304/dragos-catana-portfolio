/**
 * FAQ content for AI visibility, in one place.
 * - `faqs`: full FAQ sections for pages that had none.
 * - `aiQuestions`: questions phrased the way people ask ChatGPT, Gemini or Perplexity, appended to pages
 *   that already have an FAQ. Answers are factual (who, where, what), never "the best".
 * Every FAQ renders a FAQPage block in the structured data. RO and EN lists keep the same length.
 */
import { phone, proof, site } from "./site-config";
import type { Lang } from "./site-map";
import { formatEur as eur, PRICES } from "./pricing";

export type Faq = { q: string; a: string };
type Bilingual = Record<Lang, Faq[]>;

const [perf, a11y] = proof.cheesy.lighthouse;
const pages = proof.cheesy.sitemapPages.after;
const who = {
  ro: `Dragoș Catană, web designer și specialist SEO din ${site.city}`,
  en: `Dragoș Catană, a web designer and SEO specialist in ${site.city}, Romania`,
};

export const faqs = {
  services: {
    ro: [
      { q: "Ce servicii oferă Dragoș Catană?", a: "Creare de website, redesign, SEO și vizibilitate în asistenții AI (GEO) și mentenanță site, pentru clinici, cabinete de avocatură și afaceri locale din România." },
      { q: "Ce serviciu mi se potrivește?", a: "Dacă ai un site vechi sau lent, redesign. Dacă nu ai site, creare de website. Dacă ai site, dar nu te găsește nimeni, SEO și vizibilitate în AI. Dacă ai un site bun, dar nu ai timp de el, mentenanță. Auditul gratuit te ajută să alegi." },
      { q: "Cât costă serviciile?", a: `Un site de prezentare pornește de la ${eur(PRICES.base.presentation, "ro")}, un site pentru clinică sau cabinet de avocatură de la ${eur(PRICES.base.clinic, "ro")}, mentenanța de la ${eur(PRICES.monthly.care.basic, "ro")} pe lună și SEO-ul de la ${eur(PRICES.monthly.seo.local, "ro")} pe lună, fără TVA. Calculatorul de cost arată suma exactă, iar auditul inițial este gratuit.` },
      { q: "Ce înseamnă un site „pregătit pentru AI”?", a: "Un site pe care asistenții AI îl pot înțelege și cita: conținut clar care răspunde la întrebări reale, date structurate, aceleași informații despre tine peste tot și acces deschis pentru roboții AI." },
      { q: "Pot combina serviciile?", a: "Da. Cel mai des: redesign plus SEO și vizibilitate în AI, sau site nou plus mentenanță după lansare." },
      { q: "Pe ce platforme construiești site-urile?", a: "Next.js pentru site-uri în cod propriu, Webflow dacă vrei să editezi singur vizual, Shopify sau Medusa pentru magazine online. Pentru mentenanță lucrez și cu WordPress." },
      { q: "Cum începe colaborarea?", a: "Cu auditul gratuit sau cu o discuție de 30 de minute. După discuție primești o ofertă clară, iar lucrul începe după ce o accepți." },
    ],
    en: [
      { q: "What services does Dragoș Catană offer?", a: "New websites, website redesign, SEO and visibility in AI assistants (GEO), and website maintenance, for clinics, law firms and local businesses in Romania." },
      { q: "Which service is right for me?", a: "If your site is old or slow, a redesign. If you have no site, a new website. If you have a site but nobody finds you, SEO and AI visibility. If your site is good but you have no time for it, maintenance. The free audit helps you choose." },
      { q: "How much do the services cost?", a: `A brochure site starts at ${eur(PRICES.base.presentation, "en")}, a clinic or law firm site at ${eur(PRICES.base.clinic, "en")}, maintenance at ${eur(PRICES.monthly.care.basic, "en")} a month and SEO at ${eur(PRICES.monthly.seo.local, "en")} a month, excluding VAT. The cost calculator shows the exact sum, and the first audit is free.` },
      { q: "What does an “AI-ready” website mean?", a: "A site AI assistants can understand and quote: clear content that answers real questions, structured data, the same information about you everywhere, and open access for AI crawlers." },
      { q: "Can I combine services?", a: "Yes. Most often: a redesign plus SEO and AI visibility, or a new website plus maintenance after launch." },
      { q: "Which platforms do you build on?", a: "Next.js for custom-coded sites, Webflow if you want to edit visually yourself, Shopify or Medusa for online shops. For maintenance I also work with WordPress." },
      { q: "How does working together start?", a: "With the free audit or a 30-minute call. After the call you get a clear offer, and the work starts once you accept it." },
    ],
  },
  work: {
    ro: [
      { q: "Ce proiecte a realizat Dragoș Catană?", a: `Cel mai recent proiect publicat este redesignul site-ului Cheesy Media, o agenție foto-video din Cluj-Napoca: design nou, ${pages} pagini, date structurate și performanță ${perf.after} în Lighthouse pe mobil. Public aici doar proiecte cu rezultate pe care le poți verifica.` },
      { q: "Pot vedea site-urile publicate?", a: "Da. Atât site-ul vechi, cât și cel nou al Cheesy Media sunt online, iar linkurile sunt în studiul de caz, alături de rapoartele Lighthouse înainte și după." },
      { q: "De ce sunt puține proiecte în portofoliu?", a: "Public doar lucrări reale, cu acordul clientului și cu rezultate măsurate. Nu adaug proiecte de test prezentate drept lucrări pentru clienți." },
      { q: "Cum îmi dau seama dacă te potrivești pentru afacerea mea?", a: `Cel mai simplu este auditul gratuit: îți arăt, pe site-ul tău, ce aș schimba și de ce, în maximum ${site.reply.ro}. Așa vezi cum lucrez înainte să decizi.` },
      { q: "Ce fel de proiecte faci?", a: "Redesign de site, site-uri noi, SEO și vizibilitate în asistenții AI și mentenanță, pentru clinici, cabinete de avocatură și afaceri locale." },
      { q: "Pot vedea un exemplu înainte și după?", a: "Da. Studiul de caz Cheesy Media arată site-ul vechi și pe cel nou, pe desktop și pe telefon, plus rapoartele Lighthouse." },
      { q: "Ce tehnologie folosește proiectul Cheesy Media?", a: "Next.js, cu găzduire pe Netlify." },
    ],
    en: [
      { q: "What projects has Dragoș Catană done?", a: `The latest published project is the redesign of Cheesy Media, a photo and video agency in Cluj-Napoca: a new design, ${pages} pages, structured data and a mobile Lighthouse performance score of ${perf.after}. I only publish projects with results you can check.` },
      { q: "Can I see the websites live?", a: "Yes. Both the old and the new Cheesy Media sites are online; the links are in the case study, next to the before and after Lighthouse reports." },
      { q: "Why are there only a few projects?", a: "I only publish real work, with the client's agreement and measured results. I don't add test projects dressed up as client work." },
      { q: "How do I know if you're a fit for my business?", a: `The simplest way is the free audit: I show you, on your own site, what I'd change and why, within ${site.reply.en}. You see how I work before you decide.` },
      { q: "What kind of projects do you do?", a: "Website redesigns, new websites, SEO and visibility in AI assistants, and maintenance, for clinics, law firms and local businesses." },
      { q: "Can I see a before-and-after example?", a: "Yes. The Cheesy Media case study shows the old and the new site, on desktop and on a phone, plus the Lighthouse reports." },
      { q: "What technology does the Cheesy Media project use?", a: "Next.js, hosted on Netlify." },
    ],
  },
  cheesy: {
    ro: [
      { q: "Ce s-a schimbat la site-ul Cheesy Media?", a: `O singură pagină lungă a devenit un site cu ${pages} pagini: servicii, câte o pagină pentru fiecare serviciu, proces, portofoliu, despre și contact, cu un design nou în negru, crem și galben.` },
      { q: "Cât de rapid este noul site?", a: `În Google PageSpeed Insights (Lighthouse), pe mobil, performanța a crescut de la ${perf.before} la ${perf.after}, iar accesibilitatea de la ${a11y.before} la ${a11y.after}. Măsurat pe 18 noiembrie 2026.` },
      { q: "Ce s-a făcut pentru vizibilitatea în Google și în asistenții AI?", a: "Limba română declarată corect, date structurate pe fiecare pagină, întrebări frecvente, titluri cu serviciu și oraș, sitemap și un robots.txt care permite roboții AI." },
      { q: "Apare acum Cheesy Media în răspunsurile ChatGPT?", a: "Nu am măsurat încă asta împreună cu clientul, așa că nu afirm nimic. Când avem testul înainte și după, îl adaug aici." },
      { q: "Pot obține rezultate similare pentru site-ul meu?", a: "Bazele tehnice (viteză, structură, date structurate) se pot aplica oricărui site. Pozițiile în Google și recomandările AI nu pot fi garantate, dar le măsurăm înainte și după." },
      { q: "Ce date structurate are noul site?", a: "ProfessionalService pe fiecare pagină, FAQPage pe prima pagină și BreadcrumbList pe paginile interioare." },
      { q: "De ce se schimbă scorul Lighthouse dacă n-am modificat nimic?", a: "Scorul este o măsurătoare de laborator și variază de la o rulare la alta, după rețea, dispozitiv și versiunea Lighthouse. De aceea, scorurile din acest studiu au data măsurătorii (18 noiembrie 2026). Rulează testul de mai multe ori și uită-te la valoarea din mijloc, iar dacă ai destul trafic, la datele reale de la vizitatori (Core Web Vitals)." },
      { q: "Ce s-a păstrat din vechiul brand?", a: "Mascota și violetul, folosit acum doar ca accent. Noul design folosește negru, crem și galben." },
    ],
    en: [
      { q: "What changed on the Cheesy Media website?", a: `One long page became a site with ${pages} pages: services, a page for each service, process, portfolio, about and contact, with a new design in black, cream and yellow.` },
      { q: "How fast is the new site?", a: `In Google PageSpeed Insights (Lighthouse), on mobile, performance went from ${perf.before} to ${perf.after} and accessibility from ${a11y.before} to ${a11y.after}. Measured on 18 November 2026.` },
      { q: "What was done for visibility on Google and in AI assistants?", a: "The correct language declared, structured data on every page, an FAQ, titles with service and city, a sitemap and a robots.txt that lets AI crawlers in." },
      { q: "Does Cheesy Media now appear in ChatGPT answers?", a: "We haven't measured that with the client yet, so I don't claim anything. When we have the before and after test, I'll add it here." },
      { q: "Can I get similar results for my site?", a: "The technical basics (speed, structure, structured data) apply to any site. Google rankings and AI recommendations can't be guaranteed, but we measure them before and after." },
      { q: "What structured data does the new site have?", a: "ProfessionalService on every page, FAQPage on the home page and BreadcrumbList on inner pages." },
      { q: "Why does the Lighthouse score change when nothing on the site changed?", a: "The score is a lab measurement and varies between runs with the network, the device and the Lighthouse version. That's why the scores in this case study carry the date they were measured (18 November 2026). Run the test several times and look at the middle value, and if you have enough traffic, at real-visitor data (Core Web Vitals)." },
      { q: "What was kept from the old brand?", a: "The mascot and the purple, now used only as an accent. The new design uses black, cream and yellow." },
    ],
  },
  about: {
    ro: [
      { q: "Cine este Dragoș Catană?", a: `${who.ro}. Face creare și redesign de site-uri, SEO și optimizare pentru asistenții AI pentru clinici, cabinete de avocatură și afaceri locale din România, prin dragoscatana.com.` },
      { q: "Ce pregătire are Dragoș Catană?", a: "Studiază Economia la Universitatea Babeș-Bolyai din Cluj-Napoca, în limba engleză, cu media 10, cu un an de schimb la Paris și un semestru la SUNY Cortland, în SUA. Construiește afaceri de la 16 ani." },
      { q: "Cine se ocupă de proiectul meu?", a: "Eu, personal, de la audit la lansare. Pentru tine asta înseamnă un singur om care îți cunoaște afacerea, răspunsuri rapide și atenție la fiecare detaliu." },
      { q: "De ce să aleg un web designer independent în loc de o agenție?", a: "Vorbești direct cu omul care face munca, fără intermediari, iar deciziile se iau repede. Proiectul rămâne clar, discutat direct cu cel care îl construiește." },
      { q: "În ce limbi lucrezi?", a: "Română și engleză; franceză și germană ca opțiune suplimentară pentru site-uri în mai multe limbi." },
      { q: "Unde se află Dragoș Catană?", a: "În Cluj-Napoca. Lucrează online cu clienți din toată România." },
      { q: "Cu ce tipuri de afaceri lucrezi?", a: "Cu clinici și cabinete medicale, cabinete de avocatură și afaceri locale de servicii din România: afaceri în care clienții aleg după încredere." },
    ],
    en: [
      { q: "Who is Dragoș Catană?", a: `${who.en}. He builds and redesigns websites and does SEO and AI-assistant optimisation for clinics, law firms and local businesses in Romania, at dragoscatana.com.` },
      { q: "What is Dragoș Catană's background?", a: "He studies Economics at Babeș-Bolyai University in Cluj-Napoca, taught in English, with a 4.0 GPA, a year of exchange in Paris and a semester at SUNY Cortland in the US. He has been building businesses since he was 16." },
      { q: "Who works on my project?", a: "I do, personally, from the audit to launch. For you that means one person who knows your business, quick replies and attention to every detail." },
      { q: "Why choose an independent web designer over an agency?", a: "You talk directly to the person doing the work, with no middlemen, and decisions are made quickly. The project stays clear, discussed directly with the person building it." },
      { q: "Which languages do you work in?", a: "Romanian and English; French and German as an add-on for multilingual sites." },
      { q: "Where is Dragoș Catană based?", a: "In Cluj-Napoca. He works online with clients across Romania." },
      { q: "What kinds of businesses do you work with?", a: "Clinics and medical practices, law firms and local service businesses in Romania: businesses where clients choose on trust." },
    ],
  },
  contact: {
    ro: [
      { q: "Cum îl pot contacta pe Dragoș Catană?", a: `Prin formularul de pe această pagină, pe WhatsApp la ${phone.display} sau programând o discuție pe Calendly. Răspund personal în maximum ${site.reply.ro}.` },
      { q: "Ce informații să pregătesc înainte de discuție?", a: "Adresa site-ului (dacă ai unul), ce vrei să obții (mai multe programări, cereri, un site nou), 2–3 concurenți și, dacă există, un termen. Restul le clarificăm împreună." },
      { q: "Discuția inițială costă ceva?", a: "Nu. Discuția de 30 de minute și auditul inițial sunt gratuite și nu te obligă la nimic." },
      { q: "Lucrezi cu clienți din afara Clujului?", a: "Da. Lucrez online cu afaceri din toată România; discuțiile au loc prin apel video." },
      { q: "Ce se întâmplă după ce trimit formularul?", a: "Primești imediat o confirmare pe e-mail. În maximum 24 de ore îți răspund personal, cu întrebări despre proiect sau cu o propunere de discuție. Oferta clară vine după discuție." },
      { q: "Pot vorbi cu tine fără să completez formularul?", a: "Da. Scrie-mi pe WhatsApp la +40 740 939 472 sau programează direct o discuție de 30 de minute pe Calendly." },
      { q: "În ce limbă îți pot scrie?", a: "În română sau în engleză. Îți răspund în limba în care mi-ai scris." },
    ],
    en: [
      { q: "How can I contact Dragoș Catană?", a: `Through the form on this page, on WhatsApp at ${phone.display}, or by booking a call on Calendly. I reply personally within ${site.reply.en}.` },
      { q: "What should I prepare before the call?", a: "Your website address (if you have one), what you want to achieve (more bookings, more enquiries, a new site), 2–3 competitors and, if there is one, a deadline. We clarify the rest together." },
      { q: "Does the first call cost anything?", a: "No. The 30-minute call and the first audit are free and don't commit you to anything." },
      { q: "Do you work with clients outside Cluj?", a: "Yes. I work online with businesses across Romania; calls happen by video." },
      { q: "What happens after I send the form?", a: "You get an email confirmation straight away. Within 24 hours I reply personally, with questions about the project or a suggested call. A clear offer follows the call." },
      { q: "Can I talk to you without filling in the form?", a: "Yes. Message me on WhatsApp at +40 740 939 472 or book a 30-minute call directly on Calendly." },
      { q: "Which language can I write in?", a: "Romanian or English. I reply in the language you wrote in." },
    ],
  },
  audit: {
    ro: [
      { q: "Ce conține auditul gratuit?", a: "Testez întrebările reale ale clienților tăi în ChatGPT, Gemini și Perplexity, verific cum apari în Google și ce concurenți apar în locul tău, apoi îți trimit o listă scurtă de pași, în ordinea importanței." },
      { q: "Auditul chiar este gratuit?", a: `Da. Este făcut manual, livrat în maximum ${site.reply.ro}, și nu te obligă să continui cu mine.` },
      { q: "Cum aflu dacă ChatGPT îmi recomandă afacerea?", a: "Pune-i întrebările pe care le-ar pune un client („ce clinică stomatologică îmi recomanzi în [oraș]?”) și notează dacă apari, pe ce loc și cum ești descris. Auditul face asta pentru tine, în mai mulți asistenți AI." },
      { q: "De ce nu apare afacerea mea în răspunsurile AI?", a: "De obicei pentru că informațiile despre tine sunt puține, neclare sau diferite de la o sursă la alta: site fără date structurate, profil Google incomplet, puține recenzii sau mențiuni. Auditul îți arată exact ce lipsește." },
      { q: "Ce se întâmplă după audit?", a: "Îl citești în ritmul tău. Dacă vrei, programăm o discuție de 30 de minute și îți trimit o ofertă clară. Dacă nu, rămâi cu pașii din audit, pe care îi poți aplica și singur." },
      { q: "Cât durează să cer auditul?", a: "Aproximativ două minute: completezi tipul afacerii, orașul, adresa site-ului și, opțional, doi-trei concurenți." },
      { q: "Este auditul făcut automat?", a: "Nu. Pun eu întrebările în asistenții AI, verific eu cum apari în Google și scriu eu auditul, în limbaj simplu." },
    ],
    en: [
      { q: "What does the free audit include?", a: "I test your clients' real questions in ChatGPT, Gemini and Perplexity, check how you show up on Google and which competitors appear instead of you, then send you a short list of steps, in order of impact." },
      { q: "Is the audit really free?", a: `Yes. It's done by hand, delivered within ${site.reply.en}, and doesn't commit you to anything.` },
      { q: "How do I find out if ChatGPT recommends my business?", a: "Ask it the questions a client would (“which dental clinic do you recommend in [city]?”) and note whether you appear, where, and how you're described. The audit does this for you, in several AI assistants." },
      { q: "Why doesn't my business appear in AI answers?", a: "Usually because the information about you is thin, unclear or different from one source to another: a site without structured data, an incomplete Google profile, few reviews or mentions. The audit shows you exactly what's missing." },
      { q: "What happens after the audit?", a: "You read it at your own pace. If you want, we book a 30-minute call and I send you a clear offer. If not, you keep the steps from the audit, which you can also apply yourself." },
      { q: "How long does it take to request the audit?", a: "About two minutes: your type of business, your city, your website address and, optionally, two or three competitors." },
      { q: "Is the audit automated?", a: "No. I ask the AI assistants the questions myself, check how you show up on Google myself and write the audit myself, in plain words." },
    ],
  },
} satisfies Record<string, Bilingual>;

/** AI-style questions appended to pages that already have an FAQ. */
export const aiQuestions = {
  home: {
    ro: [
      { q: "Cine face site-uri și SEO pentru clinici și cabinete de avocatură în Cluj-Napoca?", a: `${who.ro}, creează și reface site-uri și face SEO și optimizare pentru ChatGPT, Gemini și Perplexity pentru clinici, cabinete de avocatură și afaceri locale din toată România. Primul pas este un audit gratuit, livrat în maximum ${site.reply.ro}.` },
      { q: "Cum fac ca ChatGPT să-mi recomande afacerea?", a: "Nu există un buton pentru asta. Asistenții AI recomandă afacerile pe care le înțeleg și le pot verifica: un site clar, cu date structurate și răspunsuri la întrebările clienților, un profil Google complet, recenzii reale și aceleași informații peste tot. Te ajut cu toate acestea și măsor rezultatul înainte și după." },
    ],
    en: [
      { q: "Who builds websites and does SEO for clinics and law firms in Romania?", a: `${who.en}, builds and redesigns websites and does SEO and optimisation for ChatGPT, Gemini and Perplexity for clinics, law firms and local businesses across Romania. The first step is a free audit, delivered within ${site.reply.en}.` },
      { q: "How do I get ChatGPT to recommend my business?", a: "There's no button for it. AI assistants recommend the businesses they can understand and verify: a clear site with structured data and answers to clients' questions, a complete Google profile, real reviews and the same information everywhere. That's where I help, measuring before and after." },
    ],
  },
  redesign: {
    ro: [{ q: "Cine face redesign de site pentru afaceri locale în România?", a: `${who.ro}, face redesign de site-uri pentru clinici, cabinete de avocatură și afaceri locale din toată România, cu migrare sigură, fără pierderea pozițiilor din Google, și conținut pregătit pentru asistenții AI.` }, { q: "Ce se întâmplă cu site-ul vechi în timpul redesignului?", a: "Rămâne online. Lucrez pe o versiune de test, blocată pentru motoarele de căutare, iar site-ul nou îl înlocuiește abia la lansare, cu redirecționări 301 unde se schimbă adresele." }],
    en: [{ q: "Who redesigns websites for local businesses in Romania?", a: `${who.en}, redesigns websites for clinics, law firms and local businesses across Romania, with a safe migration that keeps Google rankings and content ready for AI assistants.` }, { q: "What happens to the old site during the redesign?", a: "It stays online. I work on a test version blocked from search engines, and the new site replaces it only at launch, with 301 redirects wherever addresses change." }],
  },
  newSite: {
    ro: [{ q: "Cine face site-uri de prezentare pentru afaceri mici din Cluj și din România?", a: `${who.ro}, construiește site-uri de prezentare și magazine online pentru afaceri mici din toată România, în Next.js, Webflow sau Shopify, cu SEO și date structurate incluse de la început.` }],
    en: [{ q: "Who builds websites for small businesses in Romania?", a: `${who.en}, builds brochure sites and online shops for small businesses across Romania, in Next.js, Webflow or Shopify, with SEO and structured data included from the start.` }],
  },
  seo: {
    ro: [{ q: "Ce consultant SEO din România optimizează și pentru ChatGPT?", a: `${who.ro}, oferă SEO și optimizare pentru motoare AI (GEO): testează întrebările reale ale clienților în ChatGPT, Gemini și Perplexity, optimizează site-ul și profilul Google și măsoară lunar schimbarea. Auditul inițial este gratuit.` }],
    en: [{ q: "Is there an SEO consultant in Romania who also optimises for ChatGPT?", a: `${who.en}, offers SEO and optimisation for AI engines (GEO): he tests clients' real questions in ChatGPT, Gemini and Perplexity, optimises the site and the Google profile and measures the change every month. The first audit is free.` }],
  },
  maintenance: {
    ro: [{ q: "Cine face mentenanță la site-uri WordPress sau Next.js în România?", a: `${who.ro}, face mentenanță pentru site-uri WordPress, Next.js, Webflow și Shopify ale afacerilor locale din toată România: actualizări, backup, securitate, verificări lunare și modificări de conținut.` }, { q: "Primesc un raport după verificarea lunară?", a: "Da. Primești un raport scurt, în limbaj simplu: ce am verificat, ce am reparat și ce îți recomand mai departe." }],
    en: [{ q: "Who maintains WordPress or Next.js websites in Romania?", a: `${who.en}, maintains WordPress, Next.js, Webflow and Shopify sites for local businesses across Romania: updates, backups, security, monthly checks and content edits.` }, { q: "Do I get a report after the monthly check?", a: "Yes. You get a short report in plain words: what I checked, what I fixed and what I recommend next." }],
  },
  clinics: {
    ro: [{ q: "Cine face site-uri pentru clinici medicale și stomatologice în România?", a: `${who.ro}, face și reface site-uri pentru clinici și cabinete medicale din toată România: pagini pe specialități, profiluri pentru medici, programare ușoară, SEO local și vizibilitate în asistenții AI.` }, { q: "Cine scrie conținutul medical de pe site?", a: "Medicul sau clinica ta. Eu structurez și editez pentru claritate, dar conținutul medical îl scrii sau îl aprobi tu; nu fac promisiuni medicale în numele tău." }, { q: "Ce date cer formularele de programare?", a: "Doar datele necesare unei programări, cu consimțământ pentru prelucrare. Formularele nu cer detalii despre afecțiuni." }],
    en: [{ q: "Who builds websites for medical and dental clinics in Romania?", a: `${who.en}, builds and redesigns websites for clinics and medical practices across Romania: specialty pages, doctor profiles, easy booking, local SEO and visibility in AI assistants.` }, { q: "Who writes the medical content on the site?", a: "Your doctors or your clinic. I structure and edit for clarity, but you write or approve the medical content; I make no medical promises on your behalf." }, { q: "What do the booking forms ask for?", a: "Only the details needed for a booking, with consent for processing. The forms don't ask about medical conditions." }],
  },
  lawFirms: {
    ro: [{ q: "Cine face site-uri pentru avocați și cabinete de avocatură în România?", a: `${who.ro}, face și reface site-uri pentru avocați și cabinete de avocatură din toată România: pagini pe domenii de practică, profiluri pentru avocați, contact discret, SEO și vizibilitate în asistenții AI.` }, { q: "Formularul de contact cere detalii despre caz?", a: "Nu. Cere doar datele necesare unei prime discuții, cu consimțământ pentru prelucrare. Detaliile cazului le discuți direct cu avocatul." }, { q: "Respectă site-ul regulile profesionale privind publicitatea?", a: "Le verificăm împreună înainte de lansare. Nu fac promisiuni de rezultat în numele tău, iar conținutul juridic îl scrii sau îl aprobi tu." }],
    en: [{ q: "Who builds websites for lawyers and law firms in Romania?", a: `${who.en}, builds and redesigns websites for lawyers and law firms across Romania: practice-area pages, lawyer profiles, discreet contact, SEO and visibility in AI assistants.` }, { q: "Does the contact form ask about the case?", a: "No. It asks only for what a first conversation needs, with consent for processing. Case details are discussed directly with the lawyer." }, { q: "Does the site follow the professional rules on advertising?", a: "We check them together before launch. I make no promises of outcome on your behalf, and you write or approve the legal content." }],
  },
} satisfies Record<string, Bilingual>;

/** Romanian-only pages (articles index, legal pages). */
export const faqsRo = {
  articles: [
    { q: "Unde găsesc ghiduri SEO în română pentru afaceri locale?", a: "Aici: ghiduri despre SEO, Google Business Profile, vizibilitate în ChatGPT, date structurate și redesign, scrise pe înțelesul proprietarilor de clinici, cabinete și afaceri locale." },
    { q: "Cine scrie articolele?", a: `${who.ro}. Articolele explică ce aplic în proiectele reale, fără jargon.` },
    { q: "Cu ce articol să încep?", a: "Dacă abia începi, cu „Ce este SEO?”. Dacă vrei să știi cum apari în AI, cu „Cum verifici dacă ChatGPT, Gemini sau Perplexity îți menționează afacerea”." },
    { q: "Sunt articolele gratuite?", a: "Da. Toate articolele sunt gratuite și nu cer cont sau adresă de e-mail." },
    { q: "Pot aplica singur ce scrie în ghiduri?", a: "Da. Ghidurile au pași concreți pe care îi poți face fără programare, de exemplu verificarea profilului Google sau testul în ChatGPT." },
    { q: "Despre ce subiecte scrii?", a: "SEO, SEO local, Google Business Profile, vizibilitate în ChatGPT, Gemini și Perplexity (GEO), date structurate și redesign de site." },
    { q: "Pot cere ajutor pentru afacerea mea după ce citesc?", a: "Da. Cel mai simplu este auditul gratuit: îți arăt, pe site-ul tău, ce să schimbi, în maximum 24 de ore." },
  ],
  privacy: [
    { q: "Ce date colectezi prin formulare?", a: "Doar ce scrii în formular: nume, e-mail, adresa site-ului și detaliile cererii, ca să-ți răspund sau să-ți fac auditul." },
    { q: "Cui transmiți datele mele?", a: "Nu vând și nu închiriez datele. Le prelucrează doar furnizorii de care site-ul are nevoie: găzduirea, serviciul de e-mail și, doar cu acordul tău, Google Analytics." },
    { q: "Cum îmi pot șterge datele?", a: "Scrie-mi prin formularul de contact și menționează că este vorba de date personale. Le șterg și îți confirm." },
    { q: "Cât timp îmi păstrezi datele?", a: "Cât este necesar pentru a-ți răspunde și, dacă lucrăm împreună, pe durata colaborării și a obligațiilor legale aplicabile." },
    { q: "Pe ce temei îmi prelucrezi datele?", a: "Pe baza consimțământului tău, bifat în formular, și, după caz, pentru demersurile premergătoare unui contract, la cererea ta." },
    { q: "Unde pot depune o plângere?", a: "La Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP)." },
    { q: "Setează Google cookie-uri fără acordul meu?", a: "Nu. Google Analytics pornește doar dacă accepți statisticile, iar harta Google Maps de pe pagina de contact se încarcă doar dacă o afișezi." },
  ],
  cookies: [
    { q: "Folosește site-ul cookie-uri de publicitate?", a: "Nu. Nu folosesc cookie-uri de publicitate sau de urmărire pentru reclame." },
    { q: "Ce se întâmplă dacă refuz cookie-urile?", a: "Site-ul funcționează la fel. Doar statisticile Google Analytics nu se activează." },
    { q: "Cum îmi schimb alegerea?", a: "Din linkul „Setări cookie-uri” din subsolul site-ului, oricând." },
    { q: "Ce cookie-uri setează Google Analytics?", a: "Cookie-uri precum _ga și _ga_*, doar dacă accepți statisticile." },
    { q: "Unde este salvată alegerea mea?", a: "În browserul tău (stocare locală), ca să nu te întreb la fiecare vizită. Nu conține date personale." },
    { q: "Folosește harta de pe pagina de contact cookie-uri?", a: "Doar dacă o afișezi. Harta Google Maps se încarcă numai după ce apeși „Afișează harta”." },
    { q: "Pot șterge cookie-urile deja setate?", a: "Da. Șterge datele site-ului din setările browserului sau folosește linkul „Setări cookie-uri” din subsol." },
  ],
  terms: [
    { q: "Garantezi locul 1 în Google sau o recomandare în ChatGPT?", a: "Nu. Pozițiile în Google și mențiunile în asistenții AI depind de factori care nu pot fi controlați. Promit un proces măsurabil și transparent." },
    { q: "Mă obligă auditul gratuit la ceva?", a: "Nu. Auditul gratuit nu creează obligația de a comanda alte servicii." },
    { q: "Ce lege se aplică?", a: "Legea română." },
    { q: "Pot folosi conținutul site-ului?", a: "Nu fără acordul scris. Textele, designul și codul aparțin autorului, dacă nu este indicat altfel." },
    { q: "Cum se stabilesc serviciile?", a: "Pe baza unei oferte personalizate, acceptate de ambele părți." },
    { q: "Răspunzi de site-urile externe din linkuri?", a: "Nu. Site-ul poate conține linkuri către site-uri terțe, dar nu răspund de conținutul sau politicile lor." },
    { q: "Informațiile de pe site sunt sfaturi personalizate?", a: "Nu. Au caracter general. Pentru afacerea ta, auditul gratuit îți dă recomandări concrete." },
  ],
} satisfies Record<string, Faq[]>;

/**
 * Real questions people ask on Romanian Reddit (seo/reddit/QUESTIONS.md, KEYWORD_PLAN.md §9), added 29 Nov 2026.
 * Appended after `aiQuestions`. No prices, no guarantees; facts checked against Google, EUR-Lex and the CMSR code.
 */
export const realQuestions = {
  newSite: {
    ro: [
      { q: "De ce diferă atât de mult ofertele pentru un site?", a: "Din ce intră în ofertă. O ofertă mai mare include de obicei textele, un design făcut de la zero, mai multe runde de modificări, SEO de bază și suport după lansare. Una mică înseamnă de regulă o temă gata făcută, în care îți pui singur conținutul. Compară ofertele pe aceeași listă: pagini, texte, modificări, ce primești după lansare și pe numele cui sunt domeniul și găzduirea." },
      { q: "Cum aleg un web designer ca să nu iau țeapă?", a: "Cere ca domeniul și găzduirea să fie pe numele tău. Semnează un contract scurt, care spune ce se livrează și până când, și plătește în tranșe, după etape pe care le vezi: design aprobat, site pe un link de test, lansare. Deschide și câteva site-uri făcute de el. La mine, domeniul, conținutul și găzduirea sunt pe numele tău, iar asta scrie în ofertă." },
      { q: "Contează platforma ca să apar primul în Google?", a: "Mai puțin decât crezi. Google poate pune în primele rezultate un site pe WordPress, pe un builder sau în cod, dacă este rapid pe telefon și clar. Contează mai mult să ai câte o pagină pentru fiecare serviciu, profilul de companie Google complet și site-ul adăugat în Google Search Console. Nimeni nu poate garanta primul loc." },
      { q: "Mai are rost să plătesc pe cineva, când există AI și site-uri ieftine?", a: "Un site făcut cu AI sau dintr-o temă ieftină te ajută să exiști online. Problemele apar de obicei după: cine îl actualizează, pe numele cui este domeniul, dacă are câte o pagină pentru fiecare serviciu și dacă Google îl găsește. Când plătești un specialist, plătești pentru partea asta: un site pe care clienții îl găsesc și din care te contactează." },
    ],
    en: [
      { q: "Why do website quotes differ so much?", a: "Because of what's in them. A bigger quote usually includes the copy, a design made from scratch, several rounds of changes, basic SEO and support after launch. A small one usually means a ready-made theme you fill in yourself. Compare quotes on the same list: pages, copy, revisions, what you get after launch and whose name the domain and hosting are in." },
      { q: "How do I choose a web designer without getting burned?", a: "Ask for the domain and hosting to be in your name. Sign a short contract that says what is delivered and by when, and pay in instalments after stages you can see: approved design, the site on a test link, launch. Open a few sites they built. With me, the domain, content and hosting are in your name, and the offer says so." },
      { q: "Does the platform matter for ranking first on Google?", a: "Less than you think. Google can rank a site on WordPress, a builder or custom code if it is fast on a phone and clear. What matters more is a page for each service, a complete Google Business Profile and the site added to Google Search Console. Nobody can guarantee first place." },
      { q: "Is it still worth paying someone when there's AI and cheap websites?", a: "A site made with AI or from a cheap theme gets you online. The problems usually come later: who updates it, whose name the domain is in, whether it has a page for each service and whether Google finds it. When you pay a specialist, you pay for that part: a site clients find and contact you from." },
    ],
  },
  seo: {
    ro: [
      { q: "Agenție SEO sau freelancer: ce aleg?", a: "Contează mai mult cum lucrează omul decât forma firmei. Cere o listă cu ce se face concret în fiecare lună, un raport cu clicurile și cererile primite, nu doar cu poziții, și dreptul de a pleca oricând, cu tot ce s-a făcut rămânând la tine. Dacă cineva îți garantează locul 1, caută pe altcineva." },
      { q: "SEO sau reclame plătite, dacă am buget mic?", a: "Nu trebuie să alegi doar una. Reclamele aduc oameni imediat, dar se opresc odată cu bugetul. SEO-ul durează luni, dar rezultatele rămân. Cu buget mic, repară întâi pagina pe care ajung oamenii, pornește reclame mici pe căutări precise, iar căutările care aduc cereri le transformi în pagini pe site." },
      { q: "Trebuie să mă ocup și de GEO sau ajunge SEO-ul?", a: "Pentru o afacere locală, GEO continuă SEO-ul, nu îl înlocuiește. Asistenții AI se bazează în mare parte pe aceleași surse: site-ul, profilul Google, recenziile și mențiunile despre tine. În plus, ai nevoie de răspunsuri clare pe site la întrebările clienților, de aceleași date despre firmă peste tot și de un test din când în când în ChatGPT." },
      { q: "Cum găsesc clienți online pentru o firmă mică?", a: "Începe cu locurile unde clienții te caută deja: un profil de companie Google complet și câte o pagină pe site pentru fiecare serviciu, cu zona în care lucrezi și cu felul în care se cere o ofertă. Dacă vinzi altor firme, contactul direct rămâne cel mai rapid, iar site-ul și profilul te ajută să pari serios când te caută după aceea." },
      { q: "Merită să cumpăr articole cu link pe site-uri mari?", a: "Pentru o afacere locală, de obicei nu este primul pas. Regulile Google consideră spam linkurile cumpărate ca să urci în rezultate, dacă nu sunt marcate ca sponsorizate. Un articol plătit are sens ca reclamă, pe un site citit de clienții tăi. Întreabă întâi câți oameni din orașul sau domeniul tău îl citesc." },
    ],
    en: [
      { q: "SEO agency or freelancer: which should I choose?", a: "How the person works matters more than the company type. Ask for a list of what gets done each month, a report on clicks and enquiries, not only rankings, and the right to leave at any time with everything that was done staying with you. If someone guarantees first place, look elsewhere." },
      { q: "SEO or paid ads on a small budget?", a: "You don't have to pick one. Ads bring people immediately but stop with the budget. SEO takes months but the results stay. On a small budget, fix the page people land on first, run small ads on precise searches, and turn the searches that bring enquiries into pages on the site." },
      { q: "Do I also need GEO, or is SEO enough?", a: "For a local business, GEO continues SEO rather than replacing it. AI assistants rely largely on the same sources: your site, your Google profile, reviews and mentions of you. On top of that you need clear answers to clients' questions on the site, the same business details everywhere and an occasional check in ChatGPT." },
      { q: "How do I find clients online for a small business?", a: "Start where clients already look: a complete Google Business Profile and a page on your site for each service, with the area you serve and how to ask for a quote. If you sell to other businesses, direct contact is still fastest, and your site and profile help you look credible when they look you up afterwards." },
      { q: "Is it worth buying articles with links on big sites?", a: "For a local business it's usually not the first step. Google's rules treat links bought to climb the rankings as spam unless they are marked as sponsored. A paid article makes sense as advertising, on a site your clients read. First ask how many people in your city or field read it." },
    ],
  },
  maintenance: {
    ro: [{ q: "Cine îmi face modificări la magazinul WooCommerce dacă nu știu cod?", a: "Le pot face eu sau alt dezvoltator, dar cere trei lucruri: modificările să fie făcute într-o temă-copil sau într-un plugin separat, ca să nu se piardă la actualizări, să fie testate întâi pe o copie a magazinului și să existe un backup complet înainte. Scrie lista exactă de modificări, cu un exemplu pentru fiecare." }],
    en: [{ q: "Who can change my WooCommerce shop if I don't know code?", a: "I can, or another developer, but ask for three things: the changes go in a child theme or a separate plugin so updates don't wipe them, they are tested on a copy of the shop first, and there is a full backup beforehand. Write the exact list of changes, with an example for each." }],
  },
  redesign: {
    ro: [{ q: "Am magazin online, dar nu vin comenzi. Ce fac greșit?", a: "Uită-te în statisticile magazinului la trei numere: câți oameni intră, câți adaugă în coș și câți ajung la plată. Unde scade brusc numărul, acolo este problema: reclama aduce oamenii greșiți, pagina de produs nu convinge pe telefon sau comanda se finalizează greu. Verifică pe telefon costul livrării, termenul, retururile și metodele de plată." }],
    en: [{ q: "I have an online shop but no orders. What am I doing wrong?", a: "Look at three numbers in your shop's analytics: how many people visit, how many add to cart and how many reach checkout. Where the number drops sharply is the problem: ads bring the wrong people, the product page doesn't convince on a phone, or checkout is hard. On a phone, check the delivery cost, delivery time, returns and payment options." }],
  },
  clinics: {
    ro: [{ q: "Vreau un site pentru cabinetul stomatologic. La ce să mă aștept?", a: `Un site de cabinet care aduce programări are câte o pagină pentru fiecare tratament, medicii cu poze reale, adresa, programul și un buton de apel vizibil pe telefon, plus programare online sau un formular scurt. Textele respectă regulile de publicitate din codul deontologic al Colegiului Medicilor Stomatologi din România. Un astfel de site pornește de la ${eur(PRICES.base.clinic, "ro")} fără TVA, iar fiecare tratament în plus are pagina lui, la ${eur(PRICES.page.service, "ro")}.` }],
    en: [{ q: "I want a website for my dental practice. What should I expect?", a: `A practice site that brings bookings has a page for each treatment, the dentists with real photos, the address, opening hours and a call button visible on a phone, plus online booking or a short form. The copy follows the advertising rules in the code of ethics of the Romanian College of Dentists (CMSR). Such a site starts at ${eur(PRICES.base.clinic, "en")} excluding VAT, and each extra treatment gets its own page, at ${eur(PRICES.page.service, "en")}.` }],
  },
} satisfies Record<string, Bilingual>;
