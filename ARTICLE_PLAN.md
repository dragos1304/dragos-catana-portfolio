# Article publishing plan: dragoscatana.com/articole

Run by the scheduled task `dragoscatana-articles` twice a week, Monday and Thursday at 06:00 (every other Monday until 30 Nov 2026). Each run picks the **highest-scoring open item in `KEYWORD_PLAN.md`** (the decision engine: keywords, volumes, scores, duplicate guards), or updates an existing page instead when that page already owns the keyword cluster. Each run writes the article with the **rankenstein** skill (`.claude/skills/rankenstein`, brand config `content-state/BRAND.md`, drafts in `content-state/drafts/`). Made 21 Nov 2026.

## One owner per job
Decided 21 Nov 2026 after checking where rankenstein overlapped the existing pipeline. The scheduled task follows this table.

| Job | Kept | Dropped | Why |
|---|---|---|---|
| Topic and keyword choice | `KEYWORD_PLAN.md` engine | rankenstein keyword discovery/choice | Our engine knows which page owns which keyword and weights business value; rankenstein would pick from generic SERP data and could pull toward high-volume terms with no buyers. |
| Keyword data | DataForSEO (current Romanian volumes) | rankenstein's provider probe / web estimates | Same data every run, measured rather than estimated. |
| Winnability | rankenstein SERP-ownership check | — | Nothing else did this; it sets a realistic word target and flags unwinnable SERPs. |
| Duplicates | `lib/articles.ts` + `KEYWORD_PLAN.md` §2 | rankenstein history CSV | One source of truth; a second tracker would drift out of sync. |
| Angle, outline critic, prose | rankenstein | `searchfit-seo:create-content` | Rankenstein adds a 4-lens angle panel and an outline critic that must pass before writing; create-content is a single pass. |
| Source checks | rankenstein citation gate + our two-source/primary rule | a separate manual pass | Its gate checks every link in parallel; our rule sets the bar for what counts as trustworthy. |
| Romanian | `romana` skill | — | Rankenstein doesn't know Romanian norms. |
| Schema and images | site template | rankenstein JSON-LD and image blocks | The template already generates Article, FAQPage and breadcrumb schema; the site shows no article images. |
| Refreshes and log | `KEYWORD_PLAN.md` + this file | rankenstein refresh queue/CSV | One queue, one log. |

## Rules every run follows
1. **No duplicates.** Before writing, compare the topic with every article in `lib/articles.ts` (slug, title, primary keyword, search intent) and with the service pages in `components/pages/`. If an existing page already answers the same intent, **update that page** with the new facts instead of creating a new one, and mark the queue item `→ merged into <slug>`.
2. **Current and sourced.** Research the news of the last 3 months on the topic. Every factual claim needs **at least two trustworthy sources, one of them primary** (Google Search Central / Google help centers / Search Status Dashboard, schema.org, W3C, EU and Romanian official sources such as eur-lex.europa.eu and legislatie.just.ro, professional bodies like UNBR or CMR, the AI companies' own docs, peer-reviewed research). Industry blogs (Search Engine Roundtable, Search Engine Land, Semrush) may confirm, never stand alone. Drop any claim that can't be confirmed. Never invent numbers, quotes, reviews or prices.
3. **Format.** Write with the rankenstein skill (its outline critic and citation gate are mandatory), then edit with the `romana` skill. Romanian, written with the `romana` skill: „este”, not „e”; „e-mail”; „tu”; first person as Dragoș. Inline `[cuvinte](url)` links beside each claim plus a `sources` list (the article template renders „Surse”). `seoTitle` must differ from the H1. Set 1–3 `tags` from `KEYWORD_PLAN.md` §6. Set `date` (new) or `updated` (refresh) to the run date. 7 FAQs. Link the pillar `/articole/ce-este-seo`, 1–2 sibling guides, one service page and `/audit-gratuit-vizibilitate-ai`.
4. **Real questions:** before outlining, check `KEYWORD_PLAN.md` §9 and `seo/reddit/QUESTIONS.md` for questions that match the topic and use them, in the reader's phrasing, as H2s or FAQ questions. Rewrite the answers with sources; don't paste the drafts.
5. **Never:** prices, guarantees of rankings, link buying, review tactics that break Google's policy.

## Queue
The ranked queue, scores and duplicate guards live in `KEYWORD_PLAN.md` §4. Statuses are kept there; this file keeps the rules and the run log.

## Refresh rotation
After publishing, each run re-checks the existing article with the oldest `updated` date for facts that changed (policies, product names, dates). If anything changed, update it with sources and bump `updated`. If nothing changed, leave it alone (do not bump the date).

## Run log
<!-- The task appends one line per run: date, item, action (published / updated / merged / skipped + reason), commit hash. -->
- 2026-11-21 (manual, outside the task): refresh queue #1, GBP guide updated with „Compania mea pe Google” (old Romanian name, ~1,090 searches/month across variants); sources: Google Ads Ajutor, business.google.com/ro, Google Business Profile Community.
- 2026-11-21 (Run now, Saturday, so the bi-weekly guard was skipped): queue #1 „AI Mode și AI Overviews”, score 42 (#2 promovare online 36, #3 recenzii google 34), published /articole/google-ai-mode-ai-overviews as a spoke of the GEO article. Rankenstein: SERP for „ai mode” owned by Google/Wikipedia (unwinnable head term), Romanian business-intent results winnable; outline critic revise → revise → pass (3 rounds); 13 sources, all checked; 1,831 words. Content commit 2b3f0eb. Refresh: none due (every article already updated 2026-11-21). Deployed via File Manager and Cloudflare purge; live check OK.
- 2026-11-23 (scheduled, ISO week 48): queue #4 „Google Search Console pe înțeles”, score 38 (#2 promovare online 33, #3 recenzii google 33 after rescoring), published /articole/google-search-console (spoke of ce-este-seo; linked from ce-este-seo and the redesign guide). Rankenstein: head term owned by Google/Wikipedia (unwinnable), owner how-to intent winnable over time; outline critic revise → revise → pass (3 rounds); 17 Google sources, all HTTP 200 and checked against page text; 1,901 words. Content commit fb799c1. Refresh: oldest `updated` is a tie (all 2026-11-21); checked the GEO article (oldest `date`): all 7 links 200, no facts changed, date not bumped. **Deploy not done: Claude in Chrome was not connected**; zip ready at ../site-deploy-20261123-gsc.zip.
- 2026-12-03 (scheduled, Thursday): queue #13 „Agenție SEO sau consultant”, score 38 after rescoring (#2 promovare online 33, #3 recenzii google 33; volumes unchanged, data to Oct 2026), published /articole/cum-alegi-agentie-seo (spoke of ce-este-seo; linked from ce-este-seo and the GEO article). Rankenstein: „agentie seo” SERP = agency home pages + Top-lists (head term unwinnable), choosing intent winnable over time; outline critic revise → revise → pass (3 rounds); 14 sources (13 Google, Semrush corroborating), all HTTP 200; ~1,670 words. Content commit 6c40677. Refresh: cum-verifici-daca-ai-iti-mentioneaza-afacerea (tie on oldest `updated`, GEO was checked last run): added Businesses in ChatGPT / Business Hub (OpenAI, 10 Nov 2026, blog + help center), `updated` 2026-12-03. **Deploy not done: Network Solutions redirected to its login page**; zip ready at ../site-deploy-20261203-agentie-seo.zip. Note: the 26 and 30 Nov runs left no log line.
