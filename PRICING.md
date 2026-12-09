# Pricing: draft for Dragoș to refine (7 Dec 2026)

**Status: APPROVED 8 Dec 2026** (Dragoș: "upload the calculator", with professional photos added). The live prices are the ones in `lib/pricing.ts` (§4); euro, excluding VAT. §2 keeps the ranges they were calibrated against. Open: VAT and invoicing once the business is registered.

## 1. What competitors publish (checked 7 Dec 2026)
Prices as each site shows them; "de la" = starting price. Most prices exclude VAT.

| Who | What | Price | Source |
|---|---|---|---|
| Flade Creative (Cluj) | Site de prezentare / magazin online | 650 € / 1.290 € | fladecreative.com/creare-site-cluj |
| 4Us Consulting (Cluj) | Site de prezentare | de la 199 € | 4usconsulting.ro/creare-site-cluj |
| HomeRun (marketplace, Cluj) | Creare site | 1.200–5.000 lei | homerun.ro/cluj-napoca-creare-site-web |
| adsem.ro (cited by ChatGPT and AI Overviews) | Site de prezentare, agenții din România | 500–2.500 €, media ~1.000 €; magazin de la ~1.000 € | adsem.ro/creare-site-web-pret |
| Netreach | Site de prezentare | 1.500–8.000 lei, frecvent 2.000–4.000 lei | netreach.ro |
| Alex Design | Site de prezentare | 990 / 1.990 / 2.990 lei | alex-design.ro |
| necesit.ro (marketplace) | Site web | 1.500–2.900 lei; 6–20 pagini ~4.500 lei | necesit.ro |
| webage.ro | Landing / prezentare / magazin | de la 149 € / 249 € / 649 € | webage.ro |
| **Dianys** (cited by AI Mode and AI Overviews) | **Site avocat** | **de la 590 €**, 15–20 zile | dianysmedia.info/realizare-site-avocat |
| **LansareSite** (cited by AI Mode and AI Overviews) | **Site avocat** | **de la 250 €**; pagini pe domenii și blog: ofertă; multilingv: personalizat | lansaresite.ro/creare-site-avocati |
| Servicii SEO București | Abonament SEO | 289–1.389 €/lună; SEO local de la 289 € | serviciiseobucuresti.ro |
| Carpathian Marketing | SEO servicii locale | 300–500 €/lună (oraș mic), 600–1.500 € (București) | carpathian-marketing-agency.ro |
| NEUROWEB / seopic / Nexo | Abonament SEO | de la 600 lei / 2.000 lei / ~1.200 lei pe lună | their price pages |
| Perfect Pixel / A.Web Studio | Mentenanță | 100–200 lei/lună / 199–299 lei/lună | their price pages |

**Reading:** the market splits into template sites (150–600 €) and custom agency work (1.000–3.000 €). AI assistants cite pages that publish a number. Dragoș sells custom work with SEO, structured data and AI readiness included. Decided 7 Dec 2026: position in the **lower-middle** band, above template sites and below agencies, to win the first clients and reviews while the site builds authority.

## 2. Proposed ranges (lower-middle, Dragoș to confirm)
Euro, excluding VAT, one-off unless "/lună". Revised 7 Dec 2026 to the lower-middle of the market.

| Service | Range | Where it sits | Your number |
|---|---|---|---|
| Site de prezentare (5–8 pagini) | 600–1.200 € | Below the ~1.000 € agency average at the low end; above template sites (150–600 €) | |
| Site pentru clinică sau cabinet de avocatură | 800–1.600 € | Above Dianys (from 590 €) and LansareSite (from 250 €), which start with basic packages; includes pages per specialty or practice area and local SEO | |
| Redesign cu migrare sigură (redirecționări 301) | 600–1.300 € | Like a new site, plus the URL inventory and redirect plan | |
| Magazin online (Shopify) | 1.000–2.200 € | Around the market start (Flade 1.290 €, adsem ~1.000 €) | |
| Optimizare GEO (implementarea auditului, o dată) | 250–600 € | No clear market yet; priced like a short project | |
| SEO și vizibilitate în AI (lunar) | 200–450 €/lună | Below the 300–500 € local-services band; the 100–300 € packages competitors warn about sit under it | |
| Mentenanță site | 20–60 €/lună | Market 100–300 lei/lună (≈ 20–60 €) | |
| Limbă suplimentară | +200–400 € / limbă | Own copy and SEO per language | |
| Audit de vizibilitate AI | gratuit | Unchanged | gratuit |

## 3. Decide before publishing
- [ ] **VAT and invoicing.** There is no registered business yet, so you can't issue invoices. Prices for consumers must be shown with VAT if you charge it. Choose: show "fără TVA" (most clients are businesses) or final prices.
- [ ] **Euro or lei.** Competitors mix both; lei reads closer for local clients, euro is steadier. Pick one and use it everywhere.
- [ ] **"De la" or a range.** A range (900–1.800 €) is more honest and is what AI assistants quote.
- [ ] **What is always included and what is extra** (copywriting, photos, hosting, domain), so the calculator and the articles say the same thing.
- [ ] **Then:** update `content-state/BRAND.md` (it bans „preț”, „lei”, „euro”), `KEYWORD_PLAN.md` rule 4 and the article rules, unblock articles #18 and #19, and add the ranges to the service pages and FAQs.

## 4. The price algorithm (built 7 Dec 2026, in `lib/pricing.ts`)
One file holds every number; the calculator, the price tables on `/calculator-cost-site/` and (once approved) the service pages and articles read from it. `tests/pricing.test.ts` checks that typical projects stay inside the ranges in §2.

**Price = base package + Σ (extra pages × their type's price) + copy + languages + features + type extras (+20% if rush).** Monthly services are a separate total. Euro, excluding VAT.

| Part | Rule | Draft number |
|---|---|---|
| Base package, 5 pages included | Prezentare / Clinică / Cabinet de avocatură / Magazin / Redesign | 600 / 700 / 700 / 1.000 / 450 + 150 migrare |
| Extra page, by type (linear) | Simplă / Serviciu sau specialitate / Profil persoană / Articol / Studiu de caz / Pagină de campanie | 40 / 70 / 30 / 50 / 60 / 120 € |
| Copywriting by Dragoș | per page, all pages | 30 € |
| Extra language | fixed + per page | 150 € + 25 €/pagină |
| Redesign | each old URL mapped and redirected | 3 € |
| Shop | each 50 products beyond the first 50 | 40 € |
| Features | Programări / Formular avansat / Blog / Galerie / Newsletter / WhatsApp / Pagini legale (incluse la magazin) / Fotografii profesionale (ședință de o jumătate de zi, fotografii editate) | 120 / 80 / 150 / 80 / 60 / 30 / 60 / 250 € |
| Optimizare SEO locală (8 Dec 2026: per page, no longer in the clinic/law base) | Profil Google / Cataloage relevante / Verificarea consecvenței NAP / SEO local pe fiecare pagină; toate patru = pachet −20% | 90 / 70 / 50 € / 15 €/pagină |
| Optimizare GEO (site existent, o dată) | range | 250–600 € |
| Rush (under 2 weeks) | on the one-off total | +20% |
| Maintenance | Bază / Standard / Plus | 20 / 40 / 60 €/lună |
| SEO and AI | Local / Standard / Extins | 200 / 320 / 450 €/lună |

Examples: an 8-page brochure site with copy and legal pages = 600 + 3×70 + 8×30 + 60 = **1.110 €**. A clinic with 3 specialties, 2 doctors, copy, legal pages and online booking = 700 + 210 + 60 + 300 + 60 + 120 = **1.450 €**; with the whole local SEO package for 10 pages (90 + 70 + 50 + 150 = 360 €, −20%) **+288 € = 1.738 €**.

## 5. Website cost calculator (built, not live)
`/calculator-cost-site/` and `/en/website-cost-calculator/` (components/PriceEstimator.tsx, components/pages/CalculatorPage.tsx). **Kept out of the build** until §3 is done: the route folders start with "_" and `UNPUBLISHED` in `lib/site-map.ts` keeps the page out of the sitemap and llms.txt, so the weekday article deploys can't publish draft prices. To publish: rename the two folders without "_", remove "calculator" from `UNPUBLISHED`, link it from the services pages, build, deploy.
- **Quick estimate:** type of site, total pages, who writes the copy, languages. Extra pages count as service pages.
- **Detailed estimate:** page counts per type, copy, languages, features, old URLs (redesign), products (shop), rush, monthly maintenance and SEO.
- **Result:** the total, every line that makes it up (quantity × unit price), the monthly total apart, "fără TVA", buttons to ask for the offer or the free audit, and "copy the estimate" for the message. On a phone the total stays pinned at the bottom.
- **For search and AI:** the full price list is plain HTML on the page, with a 6-question FAQ, WebApplication and breadcrumb structured data, and a Markdown copy.

## 6. Original plan for the calculator
A page `/calculator-cost-site/` (+ `/en/website-cost-calculator/`), static, no data sent anywhere, that returns a range, not a quote.

| Input | Options | Effect |
|---|---|---|
| Type | prezentare / clinică sau cabinet / magazin online / redesign | base range from §2 |
| Pages | 1–5, 6–10, 11–20, 20+ | multiplier |
| Who writes the copy | eu / clientul | adds a copy amount per page |
| Features | programări online, formular avansat, blog, profiluri echipă | fixed amount each |
| Languages | 1–3 | §2 per extra language |
| After launch | mentenanță, SEO + GEO lunar | monthly line, shown apart |

Output: "Estimare: X–Y € (fără TVA) + Z €/lună", what it includes, and two buttons: free audit and quote request (with the answers prefilled in the contact form). It also gets an FAQ, `WebApplication` structured data and a Markdown copy, so AI assistants can cite the ranges. Every number lives in one file (`lib/pricing.ts`), shared with the service pages and articles.
