# Pricing: draft for Dragoș to refine (7 Dec 2026)

**Status: DRAFT. Nothing here is on the site.** Decided 7 Dec 2026: the site will show price ranges, based on the market but set by Dragoș. Until he approves the numbers in §2, articles and pages keep the old rule (no prices), and the cost articles (KEYWORD_PLAN.md #18, #19) wait.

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

## 4. Website cost calculator (to build after §2 is final)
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
