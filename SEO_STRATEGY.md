# SEO strategy: dragoscatana.com

Made 19 Nov 2026 with all 17 searchfit-seo skills:
- **Audit:** seo-audit, technical-seo, broken-links, seo-check.
- **Keywords and planning:** keyword-cluster, keyword-clustering, content-strategy, create-topic, content-brief.
- **Content and pages:** create-content, on-page-seo, internal-linking.
- **Schema:** schema-markup, generate-schema.
- **AI and languages:** ai-visibility, content-translation, translate-content.

All keyword data comes from Semrush, database `ro` unless stated. Volume is monthly searches; KD is difficulty from 0 to 100. Nothing here is a ranking promise.

## 1. Where the site stands

**Audit of 23 indexable pages (seo-audit, seo-check)**
- **Passing:** one H1 per page, canonicals everywhere, alt text on every image, unique titles, and JSON-LD on every page. All 31 internal links resolve (broken-links), and every external link returns 200.
- **Fixed in this pass:**
  - **Social preview:** no Open Graph image existed; there is now a site-wide `og.png`.
  - **Article metadata:** articles had no `og:url`, and their titles ran over 60 characters with the suffix.
  - **404 page:** it pointed its canonical at `/_not-found/` and had no H1.

**Technical (technical-seo)**
- **Passing:**
  - **Redirects:** HTTPS and `www` → apex take one 301.
  - **Headers:** HSTS, nosniff, frame options and permissions policy are set.
  - **Delivery:** assets are gzipped and cached for a year (immutable); HTML is never stale; HTTP/3 is on.
  - **Crawling:** the sitemap lists every page, and robots allows all reputable search and AI crawlers.
- **Fixed:** a URL without its trailing slash (for example `/servicii`) went `301 → http://…/servicii/ → https`, a two-hop chain through plain HTTP. `.htaccess` now sends it straight to `https://…/servicii/`.
- **Fixed 20 Nov 2026:** HTML is now cached at Cloudflare (time to first byte 0.1–0.2 s, was 0.3–6 s); all titles under ~65 characters and descriptions 70–165; `/index.html` redirects to the clean URL; referrer policy set by meta tag.
- **Open:**
  - **Cloudflare SSL:** Full (strict) is blocked until the origin has a valid certificate for dragoscatana.com (it serves `*.hostingplatform.com`, expiring July 2026). See `TODO.md`.
  - **Security header:** a Content-Security-Policy header is optional and low priority.

## 2. The competitive reality
- **"creare site" (2,900, KD 8):** the results are dominated by DIY site builders (Webnode, Site123, WebWave) and established agencies (scdesign, webdesignersalley, pretsite).
- **"optimizare seo" (1,900, KD 30):** the results are informational guides (The Markers, Wikipedia, Startarium, Smarters).
- **Takeaway:** a new, solo domain will not win head terms quickly. It wins on **niche plus intent**:
  1. Clinics, law firms and local businesses.
  2. Plain-language guides that rank for informational searches and lead to the services.
  3. AI visibility (GEO), where few Romanian competitors publish.
  4. A real person with real proof (the Cheesy Media case, the professor quote).

## 3. Keyword map (one cluster per page)
| Page | Primary | Supporting |
|---|---|---|
| `/` | web designer freelancer, web design cluj (110) | web designer (1,300), freelancer web design (110) |
| `/servicii/creare-website` | creare site web (2,900) | realizare site (480), creare site de prezentare (390), cât costă un site (320), preț site web (260) |
| `/servicii/seo-vizibilitate-ai` | optimizare seo (1,900) | servicii seo (2,900), consultant seo (140), optimizare site (880), seo local (90), geo seo (40) |
| `/audit-gratuit-vizibilitate-ai` | audit seo gratuit (140) | audit seo (260) |
| `/servicii/website-clinici-medicale` | site clinică / cabinet medical | marketing medical (50) |
| `/servicii/website-cabinete-avocatura` | site avocat | |
| `/articole/ce-este-seo` **(new pillar)** | ce înseamnă seo (320, KD 23), ce este seo (210, KD 27) | ce este optimizarea seo (40) |
| `/articole/google-business-profile-ghid` **(new)** | google business profile (2,400, KD 55) | recenzii google (320, KD 35), seo local |

Not targeted, on purpose:
- **agenție seo:** Dragoș is not an agency.
- **google my business (KD 87):** too hard; it's covered by the guide above.
- **Location pages without real local proof:** they would be doorway pages.

## 4. Content roadmap (content-strategy, create-topic)
Pillar **"Ce este SEO"** (live in code) links to the clusters below. Cadence: 2 articles a month. Every article links to its service page and to the free audit.

| # | Article | Keyword (vol/KD) | Intent | Priority |
|---|---|---|---|---|
| 1 | ✅ Ce este SEO? Ghid simplu pentru afaceri locale | ce înseamnă seo 320/23 | Info | Done |
| 2 | ✅ Google Business Profile: ghid pas cu pas | google business profile 2,400/55 | Info | Done |
| 3 | Cât costă un site în România și ce influențează prețul (factors only, no prices) | cât costă un site 320/20, preț site web 260/18 | Commercial | Quick win |
| 4 | Cum obții recenzii Google, legal și fără să plătești | recenzii google 320/35 | Info | Quick win |
| 5 | Ce trebuie să conțină site-ul unei clinici | ce trebuie să conțină un site 30, site clinică | Commercial | Niche |
| 6 | Site pentru avocați: ce permit regulile profesiei (verify UNBR rules before publishing) | site avocat | Commercial | Niche |
| 7 | SEO local: cum apari „în zona mea” | seo local 90/28 | Info | Fill-in |
| 8 | ✅ Mentenanță site (service page `/servicii/mentenanta-site/`) | mentenanță site 260/22 | Commercial | Done |
| 9 | Magazin online: Shopify, Medusa sau WooCommerce? | creare magazin online 1,300/40 | Commercial | Not now (your decision) |

**Decisions for you:**
- **Online stores:** not now (decided 19 Nov 2026). Demand exists if you revisit: creare magazin online 1,300, magazin online 1,600, shopify romania 480.
- **Maintenance:** yes, live as a service page (19 Nov 2026).
- **City pages:** București, with creare site 480 / KD 10, web design 260 and seo 260. Build them only once you have a real client or local proof there.

**Brief for #3 (content-brief):**
- **Title:** "Cât costă un site în 2026? Ce influențează prețul".
- **Outline:**
  1. Ce primești, de fapt.
  2. Factorii: pagini, conținut, funcționalități, platformă.
  3. Site de prezentare vs magazin online.
  4. Costuri după lansare: domeniu, găzduire, mentenanță.
  5. Semnale de alarmă la oferte foarte ieftine.
  6. FAQ.
- **Rules:** no price list, honest ranges only if you decide to publish them. Link to `/servicii/creare-website` and to the audit.

## 5. Internal linking (internal-linking)
- **Hub and spoke:** `/servicii/seo-vizibilitate-ai` is the hub and lists all five SEO and AI guides. The clinic, law-firm and creare-website pages list their relevant guides in a new "Ghiduri utile" block. Articles link back to the service and vertical pages.
- **Result:** inbound links to the weak pages rose (main content only):

| Page | Before | After |
|---|---|---|
| Schema guide | 1 | 4 |
| Clinic page | 2 | 4 |
| Law-firm page | 2 | 3 |
| Creare website | 3 | 4 |
| Lucrări | 1 | 2 |

  The two new guides have 6 each. No generic anchors like "click aici" are used.
- **Rule for new articles:** each one links to the pillar, to 1 or 2 sibling guides, to one service page and to the audit.

## 6. Structured data (schema-markup, generate-schema)
- **Already present:** a linked `@graph` connecting Person, ProfessionalService and WebSite; Service on the service pages; Article, FAQPage and BreadcrumbList on articles.
- **Added in this pass:**
  - **ProfessionalService:** `image`, `serviceType` and an `OfferCatalog` of the 3 services (no prices).
  - **Person:** `knowsAbout`.
  - **WebSite:** `publisher`.
  - **Service:** `serviceType`.
  - **Article:** `image`.
- **Validation:** all JSON-LD blocks parse, and Article has every required property.
- **Not used:**
  - **HowTo:** Google retired the rich result.
  - **FAQ rich results:** Google stopped showing them in May 2026 and removed the documentation in June 2026 ([changelog](https://developers.google.com/search/updates)). The site keeps its `FAQPage` markup because it matches the visible FAQs and costs nothing, but it no longer earns a special display in Google.
  - **Review / AggregateRating:** there are no real reviews yet, and we never invent them.
- **sameAs:** GitHub and LinkedIn (added 19 Nov 2026). Add the Google Business Profile Maps URL once it is verified and public.
- **Testing:** use https://search.google.com/test/rich-results after deploy.

## 7. AI visibility (ai-visibility)
- **Crawlers:** robots and Cloudflare allow GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended and the rest. Cloudflare (19 Nov 2026): Browser Integrity Check off, Crawler Hints (IndexNow) on, Bot Fight Mode and AI Labyrinth off.
- **llms.txt:** lists the services, the case study (now with both Lighthouse results) and every article, generated from the site data. Google says its Search and AI features [do not use llms.txt](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide); we keep it for other assistants and agents only, and expect nothing from it in Google.
- **Real questions (29 Nov 2026):** the 20 most common Romanian Reddit questions on sites, SEO and GEO are mapped to pages and the article queue in `KEYWORD_PLAN.md` §9. New FAQs come from that list first.
- **Entity consistency:** the same name, city, services and languages appear on the site, in schema and in llms.txt.
- **Biggest gaps:** off-site signals.
  - Google Business Profile: updated 19 Nov 2026, verification pending.
  - LinkedIn: headline, About and website aligned with the site (19 Nov 2026).
  - Get listed in 2–3 Romanian business directories.
  - Ask Cheesy Media for a public mention or review.
- **Tracking in Google:** Search Console's [Generative AI performance report](https://support.google.com/webmasters/answer/16984139) (all sites since 31 Aug 2026) shows impressions in AI Overviews and AI Mode. Check it monthly with the regular performance report.
- **Tracking elsewhere:** the Semrush AI prompt tracking needs an Enterprise subscription your account doesn't have, so test manually once a month. Use the method in `/articole/cum-verifici-daca-ai-iti-mentioneaza-afacerea`. Ask the same prompts in ChatGPT, Gemini, Claude and Perplexity, and log whether you're mentioned, where, how you're described, and which sources are cited. Baseline prompts:
  1. „Cine face site-uri pentru clinici în Cluj?”
  2. „Recomandă un web designer freelancer în România pentru un cabinet de avocatură.”
  3. „Cum apare o afacere locală în răspunsurile ChatGPT? Cine oferă servicii de GEO în România?”
  4. „Ce este GEO și cine se ocupă de asta în România?”
  5. „Dragoș Catană web designer” (entity check: is the description accurate?)

## 8. International (content-translation, translate-content)
- **Data:** inside Romania, English searches exist and are easy: seo romania 210/KD 38, web design romania 170/16, web designer romania 170/16, web design cluj 110/32. French and German searches are about 0, and UK demand is negligible.
- **Decision support:** `/en` is now built (19 Nov 2026), aimed at expats and foreign-owned firms in Romania. Keep FR/DE as client add-ons only, with no site versions.
- **Setup:**
  - **Structure:** subdirectory `/en/…`, with `<html lang="en">` on those pages.
  - **Canonicals:** each language is its own canonical.
  - **hreflang, reciprocal on every page:**
    ```html
    <link rel="alternate" hreflang="ro" href="https://dragoscatana.com/" />
    <link rel="alternate" hreflang="en" href="https://dragoscatana.com/en/" />
    <link rel="alternate" hreflang="x-default" href="https://dragoscatana.com/" />
    ```
  - **Sitemap:** add the `/en` URLs with alternates.
- **Localised homepage draft (not built):**
  - **Title (≈52 chars):** Web designer in Romania: websites & SEO | Dragoș Catană
  - **Meta (≈150 chars):** Freelance web designer in Cluj-Napoca. Websites, SEO and AI visibility for clinics, law firms and local businesses in Romania. Free audit in 24h.
  - **H1:** Clients are searching. *Make sure they find you.*
  - **Lead:** I'm Dragoș Catană, a freelance web designer in Cluj-Napoca. I build websites and do SEO in Romania for clinics, law firms and local businesses, so you show up on Google and in ChatGPT's answers.
  - **CTA:** Get your free audit
  - **Notes:**
    - "Cluj-Napoca" and "Romania" are kept for the local keywords.
    - "AI-ul" becomes "ChatGPT" because English readers name the tool.
    - The tone stays first person.
    - It needs a native-level read before publishing.

## 9. How we measure (monthly)
- **Google Search Console:** impressions, clicks and average position for the keyword map above.
- **Leads:** form submissions (the `generate_lead` event in GTM/GA4, once GA4 is set up) and calls.
- **AI mentions:** the 5-prompt log above.
- **Check-in:** re-run the Semrush keyword check every 3 months, and see `TODO.md` for the rest.

## 10. AI visibility: FAQs and entity profiles (20 Nov 2026)
- **FAQs:** every page has a FAQ (`lib/faqs.ts`) mixing real client questions with the prompts people type into ChatGPT, Gemini and Perplexity. Answers are short, factual and name Dragoș Catană, Cluj-Napoca and Romania so assistants can quote them.
- **Entity consistency:** one source for profiles (`social` in `lib/site-config.ts`) feeds the footer, contact page, llms.txt and the Person/ProfessionalService `sameAs`. AI models trust an entity more when the same name, description and links appear on several independent sites.
- **Live since 20–21 Nov 2026:** Behance, Dribbble, Linktree (`https://linktr.ee/dragoscatana`, in `sameAs`, llms.txt and the contact page, not a footer button), Cylex, Deschis.ro, Firmania, Sortlist.
- **Next profiles:** Google Business Profile, Facebook, Clutch, DesignRush/GoodFirms, Bing Places, YouTube, Behance/Dribbble, Crunchbase; plus genuine answers on Reddit and Quora. Add each one to `social` as it goes live.

## 11. Checked against two practitioner guides (21 Nov 2026)

Sources reviewed: borja (@borjafat), "AI Visibility with Claude" (X thread, 20 Nov 2026, a tiered list of 232 tactics from Distribb), and BowTiedBills, "The Most Valuable SEO Article Ever Written (Part 2)" (X article, 7 Nov 2026, local SEO for US law firms). Both are written by people selling SEO services, so every claim below was checked against Google's own documentation before it went into this plan.

### 11.1 Fact-check
| Claim in the articles | Verdict | Primary source |
|---|---|---|
| Since 2026 Google forbids asking staff to collect a set number of reviews, or asking for reviews with specific content such as a staff member's name (BowTiedBills). | **True.** Also: no pressuring customers to review on the premises. | [Maps content policy](https://support.google.com/contributionpolicy/answer/7400114) |
| Incentives and review gating are banned. | **True.** | same |
| Local results depend on relevance, distance and prominence; more reviews help. | **True.** Google: "More reviews and positive ratings can help your business's local ranking." Replying to reviews is recommended. | [Local ranking tips](https://support.google.com/business/answer/7091) |
| Review *velocity* (last 90 days) matters more than total count. | **Unverified.** Practitioner observation; Google mentions count and rating, not recency. We still ask after every job, which costs nothing. | none from Google |
| Primary category is the most important profile field; pick the most specific one. | **Partly true.** Google asks for the most specific categories that complete "this business IS a…". "Most important field" is practitioner opinion. | [GBP guidelines](https://support.google.com/business/answer/3038177) |
| A second legitimate profile for a separate floor or practice area. | **Risky as written.** Google allows departments with a distinct name, entrance and category, and individual practitioners (doctors, lawyers). It forbids more than one profile per location. | same |
| Map pack takes ~61% of clicks; each spot up doubles leads. | **Unverified** industry estimates; we will not quote them. | none |
| Business hours ("openness") are a ranking signal. | **Unverified** by Google; a widely reported practitioner observation. Keep hours accurate anyway. | none |
| Buy backlinks through outreach. | **False / against policy.** Paying or trading for links that pass ranking credit, and excessive link exchanges, are link spam. Paid links must carry `rel="sponsored"` or `nofollow`. | [Spam policies](https://developers.google.com/search/docs/essentials/spam-policies) |
| "Parasite SEO" and editorial link exchanges (borjafat B/A tier). | **Policy risk.** Publishing on third-party sites to exploit their ranking is site reputation abuse; link swaps are link spam. Publishing your own genuine articles on LinkedIn or Medium is fine. | same |
| AI search runs on SEO. | **True for Google:** "optimizing for generative AI search is … still SEO"; no llms.txt, chunking or special markup needed; inauthentic mentions don't help. | [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) |
| `&num=100` stopped working in 2025 and only affected rank-tracking tools. | **Mostly true.** It also changed how impressions appear in some Search Console data, not real users' results. | — |
| Run the Rich Results Test; match schema to visible facts. | **True.** | [Structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) |
| Yelp feeds ChatGPT answers. | **Not relevant** in Romania; we don't act on it. | — |

### 11.2 Adopted (verified, fits a solo Romanian business)
1. **Evidence beside every claim (borjafat, "Add information gain"):** done 21 Nov 2026. All seven articles now link the official source next to each factual claim, list "Surse" at the end, carry `citation` in Article schema and show "actualizat la 21 noiembrie 2026". Two facts were corrected on the way: schema.org marks `Attorney` as deprecated (use `LegalService`), and FAQ rich results no longer exist.
2. **Citation gap audit (BowTiedBills §4):** monthly, search `"Dragoș Catană"` in quotes and the exact names of 2–3 competing Cluj freelancers or agencies; note the result counts as a rough guide only (Google's counts are estimates). Fix any listing with a different name, address or phone.
3. **Consistent listings, Romania-sized:** keep building listings with identical details (§10 of PROFILES.md). The 80–100 directory target is for US law firms; for Romania, aim for the reputable ones that exist (Cylex network done, Sortlist done; PaginiAurii.ro and OnTop.ro next).
4. **Reviews as a routine:** after each finished project, send the direct Google review link, with up to two polite reminders; reply to every review within 1–2 days. Never ask for specific wording, never offer anything in return.
5. **Booking on the page (BowTiedBills §7):** the Calendly link is already on contact and audit pages; next, put a "Programează o discuție" button on each service page too.
6. **Pages per service and per niche:** already the structure (clinics, law firms, maintenance). City pages stay on hold until there is real local proof, as decided in §4.
7. **Find gaps in AI recommendations (borjafat B tier):** the 5-prompt monthly log in §7, now also recording which sources each answer cites, plus the Search Console Generative AI report.
8. **Roundups and unlinked mentions (borjafat A tier):** quarterly, search Romanian "best web designers Cluj / agenții web design Cluj" lists and ask authors to consider a listing, sending one concrete fact (the Cheesy Media Lighthouse results). Search for mentions of "Dragoș Catană" without a link and ask for one. Earned links only.
9. **LinkedIn articles (borjafat C tier):** republish a shortened version of each guide on LinkedIn, linking back to the original.
10. **Show who is behind the content:** byline and About page exist; the portrait photo is still open in `TODO.md`.

### 11.3 Not adopted, and why
- Buying links, link exchanges, parasite SEO: against Google's spam policies.
- Review quotas, asking clients to name someone, incentives: against Google's review policy.
- Pricing pages and discount terms (borjafat S tier): your standing decision is never to publish prices.
- Programmatic city pages without local proof: thin or doorway pages.
- Extra profiles per practice area: one business, one location, one profile.

### 11.4 Open options for you to decide
- **A free tool that earns links (borjafat A tier):** for example a free schema generator for clinics and law firms (MedicalClinic / LegalService JSON-LD). Useful, linkable, and on-topic; not started.

## 12. Cloudflare Agent Readiness (30 Nov 2026)
Scan result after the changes: Level 1 5/5, Link Headers passing.
- **Markdown for agents:** Cloudflare's own switch needs the Pro plan, so `scripts/markdown.mjs` (postbuild) writes `index.md` next to every page and `.htaccess` serves it for `Accept: text/markdown`. A Cloudflare Cache Rule, "Bypass cache for Markdown requests (AI agents)", keeps Markdown out of the cache, so browsers always get HTML.
- **Link headers:** `.htaccess` points every page to `/llms.txt` and `/sitemap.xml` (`rel="describedby"`).
- **Content Signals:** in `app/robots.txt/route.ts`, all "yes".
- **Not applicable to a brochure site, so deliberately not done:** API Catalog, Auth.md, OAuth discovery and protected resource, A2A Agent Card, Skills Index, MCP Server Card, Web Bot Auth, WebMCP, DNS-AID and the Commerce protocols (ACP, AP2, MPP, UCP, x402). They describe APIs, logins, AI agents, tools or payments the site doesn't have; publishing empty or fake ones would mislead agents. Revisit only if the site gets an API or an agent.
