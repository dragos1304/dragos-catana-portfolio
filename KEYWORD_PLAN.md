# Keyword targeting plan: dragoscatana.com

Made 21 Nov 2026 with `searchfit-seo:keyword-clustering` (clusters, one page per cluster) and `searchfit-seo:content-strategy` (intent, prioritisation, calendar). This file is the **decision engine** for the scheduled article task: the task always picks the highest-scoring open item below, then re-checks its data.

**Data:** DataForSEO (Google Ads volumes), Romania, Romanian, average of Nov 2025–Oct 2026, pulled 21 Nov 2026; KD where noted comes from Semrush (18–19 Nov 2026). Volumes are estimates, not traffic promises. "Trend" compares Oct 2026 with Nov 2025.

## 1. Why these keywords
Dragoș is a solo web designer in Cluj selling websites, redesign, SEO and AI visibility to clinics, law firms and local businesses. A new domain cannot win head terms like „creare site” (2,400, dominated by site builders and agencies) quickly, so the plan targets:
1. **Problems the buyer googles before hiring someone** (Google Business Profile, reviews, AI search): informational searches with real volume whose readers are the target client.
2. **Fast-rising AI-search topics** where few Romanian pages exist yet („google ai mode” went from 720 to 5,400 a month in a year).
3. **Niche, high-intent pages** (clinics, law firms) with tiny volume but direct buyers: worth having for conversions and for AI assistants answering „cine face site-uri pentru clinici”.
Navigational searches (people looking for a tool's login, such as „google search console” 27,100 or „pagespeed insights” 2,400) are counted at a fraction of their volume.

## 2. Existing pages: who owns which keywords (do not create competing pages)
| Page | Owns these keywords (vol, trend) | Action |
|---|---|---|
| `/` | web designer (260), web design cluj (90), seo cluj (70), creare site cluj (50), web designer freelancer (50) | keep |
| `/servicii/creare-website` | creare site / creare site web (2,400), creare site de prezentare (390), realizare site (320), site de prezentare (210), cat costa un site (210), pret site web (170), conversational price queries: creare site web preturi (720), pret realizare site web (720), pret creare site web (590), cat costa un site de prezentare (50), cat costa sa faci un site (50) | owns "cost" intent (factors only, never prices): **no separate cost article** |
| `/servicii/seo-vizibilitate-ai` | servicii seo (2,900), optimizare seo (1,900), optimizare site (720), consultant seo (140), ai seo (140), servicii optimizare seo (590), promovare seo (170) | keep |
| `/servicii/optimizare-geo` (+ `/en/services/geo-optimization`) | **optimizare geo (20 avg, rising: 0 until Apr 2026 → 70 Oct 2026)**, generative engine optimization (70), geo optimization (30): commercial intent | created 2026-12-05 after a Search Console spike (44 impressions in 7 days, position ~60, split between the SEO page and the GEO article) |
| `/servicii/mentenanta-site` | mentenanta site (260) | keep |
| `/audit-gratuit-vizibilitate-ai` | audit seo (260), audit seo gratuit (110), seo checker / check seo (590, tool intent) | keep; mention „verificare SEO” in copy |
| `/articole/google-business-profile-ghid` | **google business profile (6,600, ↑ from 4,400)**, google my business (4,400, KD 87), **compania mea pe google (590), google compania mea (320), compania mea google (140), compania mea pe google maps (40)**: the old Romanian name owners still type | refreshed 2026-11-21: old name in title tag, intro, new H2 and FAQ |
| `/articole/ce-este-seo` | ce inseamna seo (260), ce este seo (170) | keep, refresh yearly |
| `/articole/google-ai-mode-ai-overviews` | ai mode (33,100, navigational, SERP owned by Google), google ai mode, ai overviews, google ai overview (Google-specific AI search, informational) | published 2026-11-21; refresh when Google changes AI Mode, the Search Console AI report or the opt-out control |
| `/articole/google-search-console` | google search console (27,100, navigational, SERP owned by Google), search console (8,100), core update google (10): owner how-to intent | published 2026-11-23; refresh after each core update or new Search Console report |
| `/articole/ce-este-geo-optimizare-pentru-motoare-ai` | geo seo (70), ce este geo (0), ai seo (shared, informational side): definition intent | keep; links to `/servicii/optimizare-geo` with the anchor „optimizare GEO” |
| `/articole/schema-markup-pentru-clinici-si-cabinete` | schema markup (90), date structurate (10) | keep |
| `/articole/checklist-geo-afaceri-locale` | checklist geo (0), cum să apar în ChatGPT / cum apare firma mea în ChatGPT (0, conversational): DIY how-to intent; spoke of the GEO article; links `/servicii/optimizare-geo` | published 2026-12-05; refresh when Google, OpenAI (Business Hub) or Bing change their AI reports or crawler docs |
| `/articole/recenzii-google` | **recenzii google / recenzie google (320, stable)**, recenzie pozitiva (70), conversational (0): cum obțin recenzii Google, cum răspund la o recenzie negativă, cum șterg o recenzie Google | published 2026-12-07; the GBP guide keeps profile setup and a short reviews step. Refresh when Google changes the review policy, the Reviews Management Tool or the profile restrictions |
| `/articole/avocat-chatgpt-google-ai` | avocat chatgpt (10, visibility intent; the SERP is news about lawyers using ChatGPT), cum apar in chatgpt cand caut avocat (0, supereo prompt), publicitate avocati online (informational side; /servicii/website-cabinete-avocatura keeps creare site avocat 40) | published 2026-12-08; spoke of the GEO checklist; refresh when UNBR changes the publicity rules (Statute art. 243, Annex XXXIV) or OpenAI/Google change local business features |
| `/articole/cat-costa-un-site` | **cat costa un site / cat costa un site web (210)**, creare site web preturi / pret realizare site web / pret creare site web (590), pret site web (170), cat costa un site de prezentare (50), pret site prezentare (30): informational cost intent | published 2026-12-08; the guide behind `/calculator-cost-site/` (prices from `lib/pricing.ts`). `/servicii/creare-website` keeps the commercial „creare site” intent. Refresh when the prices in `lib/pricing.ts` change, when VAT changes, and every 3 months re-check the competitor prices in its table |
| `/articole/cum-alegi-agentie-seo` | agentie seo (1,900, choosing intent only), firma seo (260), consultant seo (shared with the SEO service page, informational side) | published 2026-12-03; refresh after spam-policy changes |
| `/articole/cum-verifici-daca-ai-iti-mentioneaza-afacerea`, `/articole/10-semne…`, `/articole/redesign…` | long tail; redesign site (20) | keep |

## 3. Scoring formula
`Score = 3×Business + 2×Volume + Trend + 2×Gap + Ease + News` (max 50), each factor 0–5:
- **Business:** how likely the reader is a buyer (5 = clinic/law firm/local business owner with a problem Dragoș solves).
- **Volume:** 0 <30 · 1 30–89 · 2 90–259 · 3 260–899 · 4 900–2,999 · 5 ≥3,000 (navigational keywords count one level lower).
- **Trend:** 0 falling … 5 more than doubled in 12 months.
- **Gap:** 5 no page covers it · 3 an existing page covers it briefly · 0 already covered (→ update that page instead).
- **Ease:** 5 weak results (forums, thin pages) · 0 dominated by Google/big brands.
- **News:** 5 a policy or product change in the last 3 months · 0 nothing new.

## 4. Ranked queue (clusters → articles)
| Rank | Cluster → working title | Primary · supporting keywords (vol) | B V T G E N | Score | Duplicate guard |
|---|---|---|---|---|---|
| 1 | **AI Mode și AI Overviews în română: ce înseamnă pentru afacerea ta** | ai mode (33,100 avg; 5,400 Nov 2025 → 60,500 Oct 2026, mostly navigational) · google ai mode, ai overviews, google ai overview (Google Ads now groups them under „ai mode”, no separate volume) · chatgpt search (110) | 4 4 5 5 3 4 | 42 | **published 2026-11-21 /articole/google-ai-mode-ai-overviews** (rescored 21 Nov: news = Search Console AI report and opt-out control, rolled out worldwide 31 Aug 2026) |
| 2 | **Promovare online pentru afaceri locale: Google, SEO sau reclame?** | promovare online (210 avg, falling 260 → 90; unchanged 3 and 5 Dec) · promovare seo (170) · promovare google ads (140) · promovare site (90) · promovare pe google (20) | 5 2 0 5 2 2 | 33 | Reddit Q7, Q12: answer „SEO sau reclame cu buget mic?” and „cum găsesc clienți online?” in H2s and FAQs. No page covers channel choice; link the SEO service page and GBP guide; no prices. Rescored 23 Nov: volume level dropped to 2 (avg 210); news = Local Services Ads folded into Google Ads and LSA missed-call billing (Oct 2026), both US-only, so news 2. Rechecked 7 Dec: 210 avg (Oct 2026: 90, still falling), score 33. Rechecked 8 Dec: unchanged (210; promovare seo 170, google ads 140, site 90), news = LSA moving to Performance Max (US-only), score 33. Rechecked again 8 Dec (second run): same volumes, score 33 |
| 3 | **Recenzii Google: cum le obții corect (regulile din 2026)** | recenzii google (320, stable) · recenzie google (320, same Google Ads group) · recenzie pozitiva (70) | 5 3 2 3 3 1 | 33 | Reddit Q10, Q11: cover replying to negative reviews and why bought reviews break Google policy and EU law. GBP guide has a short reviews step: go deeper (asking flow, replies, fake reviews, clinics/lawyers); cross-link. Rescored 23 Nov: no Google review-policy change in Aug–Nov 2026 (latest: April 2026), news 1. Rechecked 3 Dec and 5 Dec: volume 320 stable, still no policy change, score 33. **published 2026-12-07 /articole/recenzii-google** (rescored 7 Dec: 320 stable, no review-policy change since April 2026, score 33, tied with #2 and chosen for its stable volume vs #2's falling one). Spoke of the GBP guide |
| 4 | **Google Search Console pe înțeles: ce urmărești lunar** | google search console (27,100 avg; 18,100 → 33,100, navigational) · search console (8,100; 5,400 → 9,900) · core update google (10) | 3 4 4 5 2 5 | 38 | **published 2026-11-23 /articole/google-search-console** (rescored 23 Nov: news = November 2026 core update from 10 Nov, AI report worldwide 31 Aug, multimodal filter 24 Sep, multi-country filters). Covers core updates, so no separate core-update article |
| 5 | **SEO local: cum apari pe hartă când clientul caută „lângă mine”** | seo local (140; rechecked 7 Dec and 8 Dec, 70 → 140 in 12 months) | 5 2 3 2 4 2 | 32 | Only if it adds new ground beyond ce-este-seo §SEO local and the GBP guide; otherwise merge into them |
| 6 | **Ce trebuie să conțină site-ul unei clinici** | marketing medical (70) · site cabinet medical (10) · site cabinet stomatologic (10) | 5 1 2 3 5 1 | 31 | supereo (7 Dec): „optimizare SEO pentru cabinet medical Cluj-Napoca” is not found on 4 AIs; ChatGPT cites seo.org.ro, spartanseo.ro, kseo.ro guides on local SEO for medical practices, so cover local SEO and the Google profile for clinics too.Reddit Q19 (dentist asking what to expect). Clinic service page sells; article is the checklist. Verify medical advertising rules (CMR/CMSR) first |
| 7 | **Site lent? Cum citești PageSpeed Insights și ce repari** | pagespeed insights (2,400, navigational) · viteza site (90) | 3 3 2 4 3 2 | 30 | Reddit Q17: why the score changes when nothing changed. „10 semne” mentions speed in one line only |
| 8 | **Domeniu și găzduire: ce alegi pentru site-ul firmei** | domeniu site (390) · hosting site (210) | 3 3 2 5 2 1 | 30 | Market prices for domain and hosting only with sources; links to creare-website |
| 9 | **Site gratuit sau site făcut de un specialist? Ce primești de fapt** | creare site web gratuit (480) · creare site gratuit pe google (140) | 3 3 2 5 2 1 | 30 | Reddit Q14: „mai are rost să plătesc, când există AI?”. Honest comparison, no prices; links /servicii/creare-website, which owns the paid intent |
| 10 | **Accesibilitatea site-ului: ce cere Legea 232/2022** | legea 232/2022 (40) · european accessibility act (30) | 3 1 1 5 4 3 | 29 | „10 semne” mentions accessibility in one line only. Verify on legislatie.just.ro |
| 11 | **llms.txt: ce este și ce face (și ce nu face)** | llms.txt (140) | 2 2 2 4 4 4 | 28 | GEO article mentions it in one paragraph |
| 12 | **Site pentru avocați: ce permit regulile profesiei** | site avocat (20) · publicitate avocati (10) | 5 0 1 3 5 1 | 28 | Law-firm service page sells; verify the UNBR statute first |
| 13 | **Agenție SEO sau consultant: ce să ceri și ce să eviți** (Reddit Q6, Q15) | agentie seo (1,900; volatile 720–3,600, Oct 2026 1,900) · firma seo (260) · consultant seo (140) · agentie seo cluj (90) | 5 4 0 5 2 3 | 38 | **published 2026-12-03 /articole/cum-alegi-agentie-seo** (rescored 3 Dec: news = Google site reputation change for the EEA, 28 Aug 2026, and the Aug/Sep 2026 spam updates). SERP for „agentie seo” = agency home pages + Top-lists (head term unwinnable); „cum alegi o agentie seo” = agency blog posts (winnable), so the article targets the choosing intent; /servicii/seo-vizibilitate-ai keeps the commercial intent |
| 14 | **Cum alegi un web designer: oferte, contract, cine deține site-ul** (Reddit Q1, Q3, Q4) | cum aleg un web designer (0) · contract realizare site (10) · cat costa un site (210, owned by /servicii/creare-website) | 5 0 2 5 4 0 | 31 | Added 29 Nov 2026 from Reddit: the most common Romanian thread topic (12 threads across cost, price gaps and being burned). No prices: explain what drives the cost, how to compare offers line by line, staged payments, domain and hosting in the client's name. Link /servicii/creare-website, which keeps „cât costă” |
| 15 | **Ce platformă alegi pentru un magazin online mic** (Reddit Q2, Q13) | platforma magazin online (50) · gomag (4,400, navigational) · merchantpro (3,600, navigational) · woocommerce (1,300, navigational) · shopify sau woocommerce (0) | 2 3 1 5 2 1 | 26 | Added 29 Nov 2026 from Reddit: 8 threads, the steadiest demand (4 in 2026), but shop owners are a secondary audience. Neutral comparison by needs (couriers, invoicing, export, maintenance), no affiliate tone, no prices. Verify each platform's current features on its official site |
| 16 | **Checklist GEO pentru clinici, cabinete și afaceri locale: 10 pași** | how-to intent: checklist geo (0) · cum faci optimizare geo (0) · optimizare pentru chatgpt (0) · cum să apar în ChatGPT (0); supports optimizare geo (no data in the 5 Dec pull; was 20 avg), which the service page owns; geo seo (70) | 5 0 3 3 3 5 | 32 | **published 2026-12-05 /articole/checklist-geo-afaceri-locale** (run as Dragoș's priority; rescored 5 Dec: news = Google Search Central posts of 1 Dec 2026 (AI clicks/CTR, query groups, impression share), AI optimization guide updated 2 Dec, gen-AI controls doc 24 Nov). Original note: PRIORITY: Dragoș asked for it on 5 Dec 2026, run it next regardless of score. A practical do-it-yourself checklist with steps a non-technical owner can follow, each step sourced (Google AI features docs, schema.org, the AI companies' crawler docs). Must not repeat the definition (link `/articole/ce-este-geo-optimizare-pentru-motoare-ai`) and must not target „optimizare GEO” as its title keyword: link `/servicii/optimizare-geo` with that anchor for the done-for-you option. No guarantees, no claims that llms.txt is proven to help |
| 17 | **Cum apare un cabinet de avocatură în ChatGPT (și în răspunsurile AI din Google)** (supereo topic) | avocat chatgpt (10) · cum apar in chatgpt cand caut avocat (0) · site avocat (20) | 5 0 3 5 4 2 | 34 | **published 2026-12-08 /articole/avocat-chatgpt-google-ai** (rescored 8 Dec: avocat chatgpt 10, site avocat 20, creare site avocat 40, all flat; news = Businesses in ChatGPT, Nov 2026; UNBR rules verified on unbr.ro: Statute art. 243–243³, Council decision 195/2021 with Annexes XXXIII–XXXIV, interpretive decision 125/2024 asked for by Baroul Cluj on domains and search ads; score 34 vs #2 33, #5 32). Added 7 Dec 2026 from the supereo audit: no page of ours for it on any of 4 AIs. Law-firm angle of the GEO checklist (#16): link it and `/servicii/website-cabinete-avocatura`, `/servicii/optimizare-geo`. Verify the UNBR advertising rules before any claim about what lawyers may publish (see #12) |
| 18 | **Ce include un abonament SEO lunar și cum compari ofertele** (supereo topic) | pret seo (170 avg; 260 Nov 2025 → 70 Oct 2026) · abonament seo (20; 40 Oct 2026) · cat costa seo (10) · prețuri servicii seo lunare (0) | 5 2 0 5 2 1 | 32 | Rescored 8 Dec: „pret seo” falling, trend 0. Link `/articole/cat-costa-un-site` (it covers yearly SEO costs in one line only). Prices approved 8 Dec 2026: use `lib/pricing.ts` and link `/calculator-cost-site/`.Added 7 Dec 2026 from the supereo audit: no page of ours on 4 AIs. Use the approved prices (monthly SEO 200/320/450 € from `lib/pricing.ts`), and explain what a monthly package should include, what drives the cost and red flags. Links `/servicii/seo-vizibilitate-ai`, `/articole/cum-alegi-agentie-seo` |
| 19 | **Cât costă un site pentru un cabinet de avocatură: ce influențează prețul** (supereo move 1) | creare site avocat (40) · site avocat (20) · cat costa un site pentru cabinet de avocatura (0) | 5 1 2 5 3 1 | 33 | Prices approved 8 Dec 2026: use `lib/pricing.ts` and link `/calculator-cost-site/`.Added 7 Dec 2026, supereo move 1: ChatGPT cites nordweb.ro, AI Overviews cite adsem.ro, dianysmedia.info, lansaresite.ro, which publish prices. Use the approved prices (law-firm base 700 €, pages by type, local SEO group priced per page with a 20% package discount, all from `lib/pricing.ts`): factors, yearly costs, what a law-firm site needs, how to compare offers. Different intent from `/servicii/creare-website` (general cost) and #12 (rules): link both |
| 20 | **Cât costă un site în 2026: prețuri reale și ce influențează costul** | cat costa un site (210; 170 Nov 2025 → 140 Oct 2026) · creare site web preturi / pret realizare site web / pret creare site web (590, one Google Ads group, falling from a 1,600 peak in Feb 2026) · pret site web (170) · cat costa un site de prezentare (50) · pret site prezentare (30) | 5 3 1 5 3 1 | 36 | **published 2026-12-08 /articole/cat-costa-un-site** (rescored 8 Dec: volumes slightly down, no market or policy news in the last 3 months, score 36 vs #2 33 and #18 32; run as Dragoș's priority). Original note: **PRIORITY: Dragoș asked for it on 8 Dec 2026, run it next regardless of score. Slug must be `cat-costa-un-site`** (the calculator page links it by that slug). The pricing guide behind `/calculator-cost-site/`: market ranges with sources and dates (PRICING.md §1), how Dragoș's price is built (base package + price per page by type, copy, languages, features, photos; lib/pricing.ts), worked examples, what is not included (domain, hosting), yearly costs, how to compare offers line by line, red flags. Link the calculator near the top and again at the end, plus `/servicii/creare-website`, `/servicii/website-clinici-medicale`, `/servicii/website-cabinete-avocatura`. `/servicii/creare-website` keeps the commercial „creare site” intent; this article owns „cât costă un site” |
| – | ~~Core updates~~ | core update google (10) | — | — | **Merged into #4** |

**Refresh queue** (run when a refresh is due or before a new article if its owner page lost ground): ~~1) GBP guide~~ done 2026-11-21 („Compania mea pe Google” added), 1) ce-este-seo, 2) GEO article (AI Mode facts; add Reddit Q8 „trebuie să fac GEO separat?”), 3) schema guide, 4) GBP guide (add Reddit Q9: verification by video and what to do after a rejection, from Google's help pages), 5) Search Console article (add Reddit Q16 as an FAQ: what to do before and after a core update).

## 5. How the scheduled task uses this file
1. Re-pull volumes for the top 3 open items (DataForSEO through Firecrawl/Alexandria `dataforseo` `keywords/search-volume`, Romania, Romanian) and check the news for each; recompute their scores.
2. Pick the highest score. Run the duplicate guard against `lib/articles.ts` and the service pages; if an existing page owns the cluster, update that page and mark the item merged.
3. After publishing, update the row (status, date, slug) here and in `ARTICLE_PLAN.md`, and add the new page to section 2.
4. Every 3 months (or when fewer than 3 open items remain): re-run the keyword pull for all of section 2 and 4, add up to 5 new candidates with scores, and note what moved.

## 6. Tags (articles page filters)
Each article has 1–3 tags from this fixed list; the first tag is the main one: `Căutare AI`, `SEO`, `SEO local`, `SEO tehnic`, `Google Business Profile`, `Recenzii`, `Date structurate`, `Redesign`, `Clinici și cabinete`, `Legislație`. Add a new tag only when at least two articles would use it.

## 7. How we measure
Search Console (clicks, impressions, position) per primary keyword monthly; the Generative AI report for AI Overviews/AI Mode; the 5-prompt AI log in `SEO_STRATEGY.md` §7. Rankings worth checking first: google business profile, recenzii google, google ai mode, ce inseamna seo, optimizare seo.

## 8. Conversational queries (natural language, added 21 Nov 2026)
Made with `searchfit-seo:keyword-clustering`. 100 queries written the way owners type them (mostly without diacritics), measured with DataForSEO Google Ads volumes, then widened with DataForSEO long-tail suggestions (Google Labs data) for the seeds „pe google”, „google maps”, „recenzie”, „chatgpt”, „ai overview”, „compania mea”, „google business”, „promovare”, „seo”, „site web”.

**Finding:** the long AI phrasings („cum sa apar in raspunsuri ai”, „vreau sa apar in ai”, „cum fac sa ma mentioneze ai”, „cum sa apar in chatgpt”, „cum sa fiu recomandat de chatgpt”) have **no measurable Google volume in Romania yet** (Google Ads reports nothing under 10 a month). 82 of the 100 long phrases came back empty. Romanians still search short terms („ai mode”, „chatgpt romana”) rather than full questions. These phrasings still matter, because people type them as prompts into ChatGPT and Gemini, so they go into articles as **H2 and FAQ wording**, not as primary keywords.

**Conversational queries with real volume (chosen, highest first)**
| Query | Volume | Intent | Owner page / queue item |
|---|---|---|---|
| creare site web preturi · pret realizare site web | 720 each | commercial | article #20 `/articole/cat-costa-un-site` + `/calculator-cost-site` |
| compania mea pe google (+ google compania mea 320, compania mea google 140) | 590 | navigational | GBP guide (refresh: add the old name) |
| servicii optimizare seo | 590 | commercial | `/servicii/seo-vizibilitate-ai` |
| seo checker · check seo | 590 | tool | `/audit-gratuit-vizibilitate-ai` |
| creare site web gratuit (+ creare site gratuit pe google 140) | 480 | informational | queue #9 (new) |
| promovare online (+ promovare site 90, promovare pe google 70) | 210 | commercial | queue #2 (new) |
| cat costa un site · cat costa un site web | 210 | commercial | `/servicii/creare-website` |
| promovare seo | 170 | commercial | `/servicii/seo-vizibilitate-ai` |
| promovare google ads | 140 | commercial | queue #2 |
| google ai overview | 90 | informational | queue #1 |
| recenzie pozitiva · recenzie google | 70 · 40 | informational | queue #3 (reviews) |
| cat costa un site de prezentare · cat costa sa faci un site | 50 each | commercial | `/servicii/creare-website` |
| compania mea pe google maps | 40 | navigational | GBP guide |
| ce este geo · ce este aeo · google ai mode romania | 20 · 10 · 10 | informational | GEO article / queue #1 |

**Zero-volume phrasings to use as H2/FAQ wording** (people type them into AI assistants): cum sa apar in raspunsuri ai · vreau sa apar in ai · cum fac sa ma mentioneze ai · cum sa apar in chatgpt · cum sa fiu recomandat de chatgpt · cum apare firma mea in chatgpt · cum sa apar in ai overview · cum sa apar pe google maps · cum adaug firma pe google maps · de ce nu apare site ul meu pe google · cum obtin recenzii google · cum sterg o recenzie negativa google · cum raspund la recenzii negative · cum atrag pacienti noi · cum promovez afacerea pe google · cum aleg un web designer · site ul meu e vechi · de ce se incarca greu site ul.

**Current rankings (rechecked 21 Nov 2026):** DataForSEO's ranked-keywords index has **0 keywords** for dragoscatana.com in Google Romania. That is expected three days after launch; rankings will show in Search Console first. Re-check monthly.

## 9. Real questions from Reddit (added 29 Nov 2026)
Source: `seo/reddit/QUESTIONS.md` (20 question groups from Romanian Reddit threads, with sources, variants and FAQ drafts) and `seo/reddit/REPLIES.md` (reply drafts Dragoș posts himself). The threads were found through search and not opened, so engagement is unknown; evidence is thin (1–3 threads) for GEO, Maps and reviews. Volumes re-checked 29 Nov 2026 (DataForSEO, Romania): almost every Reddit phrasing has no measurable Google volume. Like §8, they are **wording for H2s and FAQs**, because people type the same questions into ChatGPT and Gemini. The exceptions are the brand and head terms in queue rows 13–15.

**How the article task uses it:** for the chosen topic, open QUESTIONS.md and use the matching questions in the reader's own phrasing (with diacritics) as H2s or FAQ questions. Rewrite the draft answers with sources; never copy them unchecked.

**FAQ sections (`lib/faqs.ts` and the service pages):** add these as a batch, after Dragoș approves the wording. Each answer: 2–4 sentences, names Dragoș Catană, Cluj-Napoca or Romania where it fits, no prices, no guarantees.

| Page | Add or improve (Reddit #) | Before publishing |
|---|---|---|
| /servicii/creare-website | Improve „Cât costă un site web?” with what drives the cost and the yearly costs (1); new: „De ce diferă atât de mult ofertele?” (3); „Cum aleg un web designer ca să nu iau țeapă?” (4); „Contează platforma ca să apar în Google?” (5); „Mai are rost să plătesc, când există AI?” (14); improve „Ce platformă să aleg?” for shops (2) | Nothing to verify; keep „no fixed prices” |
| /servicii/seo-vizibilitate-ai | „Agenție SEO sau freelancer?” (6); „SEO sau reclame, cu buget mic?” (7); „Trebuie să mă ocup și de GEO?” (8); „Cum găsesc clienți online?” (12); „Merită să cumpăr articole pe site-uri mari?” (15) | Q15: Google's spam policies on link schemes |
| /servicii/mentenanta-site | „Cine îmi face modificări la WooCommerce dacă nu știu cod?” (18) | Nothing |
| /servicii/website-clinici-medicale | „Site pentru cabinet stomatologic: la ce să mă aștept?” (19) | The CMSR/CMR advertising rules |
| /servicii/redesign-website | „Am magazin online, dar nu vin comenzi. Ce fac greșit?” (13) | Nothing |
| /articole/google-business-profile-ghid | „Cum îmi verific firma pe Google Maps?” (9); „Cum răspund la o recenzie negativă?” (10); „Merită să cumpăr recenzii?” (11) | Google's verification help page; Google's review policy; the EU and Romanian law on fake reviews (Directive 2019/2161 and its Romanian transposition) |
| /articole/google-search-console | „Ce fac înainte și după un core update?” (16) | Google's core update guidance |
| /lucrari/cheesy-media | „De ce s-a schimbat scorul Lighthouse dacă n-am modificat nimic?” (17) | Google's Lighthouse score variability doc |
| — | Hold: „Reclame în ChatGPT în România” (20) | Only from OpenAI's official announcement; not yet |

No Romanian Reddit threads were found about law-firm websites, so the law-firm page keeps its current FAQs.

## 10. AI-search topics from supereo (added 7 Dec 2026)
Source: the supereo.app audit of 7 Dec 2026 (20 buyer prompts written from the site, asked once on ChatGPT, Gemini, Google AI Mode and AI Overviews; 19 topics after merging). ChatGPT recommended Dragoș in 7 of 20 answers; Gemini, AI Mode and AI Overviews in 0. One run per prompt, so treat each result as a single answer, not a rate.

| Topic (prompt) | Status | Our page | Action / owner |
|---|---|---|---|
| cât costă un site pentru cabinet de avocatură în Cluj | no page | — | Article #19 |
| cum apar în ChatGPT când caut avocat în Cluj | no page | — | Article #17 |
| prețuri servicii SEO lunare / abonament SEO | no page | — | Article #18 |
| optimizare SEO pentru cabinet medical Cluj-Napoca | not found | GEO article | Article #6 (clinic SEO), then link from the clinics page |
| cum fac site-ul meu să apară în răspunsurile AI | not found | 10 semne article | Already answered by `/articole/checklist-geo…` (#16, 5 Dec): link it from the 10-semne article |
| site pentru afacere locală Cluj-Napoca | found 2nd, not cited | /servicii/creare-website | Page rewrite: reported to Dragoș |
| specialist SEO clinici medicale Cluj | found 9th, not cited | home | Page rewrite: reported to Dragoș |
| web design Cluj-Napoca agenție, site-uri afaceri locale | found 7th, not cited | /servicii/creare-website | Page rewrite: reported to Dragoș |
| mentenanță site web Cluj-Napoca | not found | /servicii/mentenanta-site | Indexing (Bing/IndexNow) and Cluj wording: reported |
| freelance web designer Cluj-Napoca portfolio | no page | — | New page or home rewrite: reported |
| agenții SEO Cluj-Napoca recomandări | no page | — | Covered in part by `/articole/cum-alegi-agentie-seo`; a Cluj page: reported |
| creare site rapid pentru firma mea în Cluj | no page | — | Service-page wording: reported |
| 7 topics where ChatGPT already recommends us (clinics, dental, redesign, lawyers, SEO freelancer, free audit, medical sites with booking) | recommended | home, service pages, /en/about | Keep; don't rewrite those pages without a reason |

**More queries:** this audit, Search Console (long and question queries, `npm run seo:gsc`), the Reddit list (§9), DataForSEO `keywords/suggestions` and `keywords/ideas` for Romanian seeds (filter out unrelated matches such as Korean names for "seo"), Bing Webmaster Tools AI performance, and the questions ChatGPT and Perplexity show as follow-ups.
