"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import {
  careLevels, estimate, features, formatEur, includedFeatures, INCLUDED_PAGES, localSeoParts, localSeoQuote, pageTypes, PRICES, seoLevels, simpleEstimate, siteTypes,
  type Care, type Estimate, type Feature, type LineKey, type LocalSeoPart, type PageType, type Seo, type SiteType,
} from "@/lib/pricing";
import { href, type Lang } from "@/lib/site-map";

import { pricingText } from "@/lib/pricing-text";

type T = (typeof pricingText)["ro"] | (typeof pricingText)["en"];

function lineLabel(key: LineKey, t: T, type: SiteType) {
  const [kind, sub] = key.split(".") as [string, string | undefined];
  if (kind === "base") return t.lines.base(t.types[type]);
  if (kind === "page") return t.pageTypes[sub as PageType][0];
  if (kind === "feature") return t.features[sub as Feature];
  if (kind === "local") return t.local[sub as LocalSeoPart][0];
  if (kind === "care") return t.care[sub as Care];
  if (kind === "seo") return t.seo[sub as Seo];
  return t.lines[kind as "copy" | "languages" | "migration" | "migrationUrls" | "products" | "rush" | "localPackage"];
}

const box = "rounded-md border border-ink/20 bg-white";
const chip = (on: boolean) => `rounded-full border px-4 py-2 text-sm font-semibold transition ${on ? "border-ink bg-ink text-paper" : "border-ink/25 bg-white text-ink hover:border-ink"}`;

function Stepper({ value, onChange, min = 0, max = 200, label }: { value: number; onChange: (n: number) => void; min?: number; max?: number; label: string }) {
  const set = (n: number) => onChange(Math.min(max, Math.max(min, Number.isFinite(n) ? Math.round(n) : min)));
  return (
    <div className="flex items-center gap-1">
      <button type="button" aria-label={`− ${label}`} onClick={() => set(value - 1)} className="h-11 w-11 rounded-md border border-ink/25 bg-white text-lg font-bold">−</button>
      <input type="number" inputMode="numeric" min={min} max={max} value={value} aria-label={label} onChange={(e) => set(Number(e.target.value))}
        className="h-11 w-16 rounded-md border border-ink/25 bg-white text-center text-base font-semibold" />
      <button type="button" aria-label={`+ ${label}`} onClick={() => set(value + 1)} className="h-11 w-11 rounded-md border border-ink/25 bg-white text-lg font-bold">+</button>
    </div>
  );
}

function Result({ e, t, lang, type }: { e: Estimate; t: T; lang: Lang; type: SiteType }) {
  const [copied, setCopied] = useState(false);
  const oneOffLines = e.lines.filter((l) => !l.monthly);
  const monthlyLines = e.lines.filter((l) => l.monthly);
  const summary = [
    `${t.result}: ${t.types[type]}, ${e.pages} ${lang === "ro" ? "pagini" : "pages"}`,
    ...oneOffLines.map((l) => `- ${lineLabel(l.key, t, type)}: ${l.qty > 1 ? `${l.qty} ${t.unit} ${formatEur(l.unit, lang)} = ` : ""}${formatEur(l.total, lang)}`),
    `${t.oneOff}: ${formatEur(e.oneOff, lang)}`,
    ...(e.monthly ? [...monthlyLines.map((l) => `- ${lineLabel(l.key, t, type)}: ${formatEur(l.total, lang)}${t.perMonth}`), `${t.monthly}: ${formatEur(e.monthly, lang)}${t.perMonth}`] : []),
  ].join("\n");
  return (
    <div id="estimare" className={`${box} scroll-mt-24 p-5 lg:sticky lg:top-24`} aria-live="polite">
      <p className="text-sm font-semibold uppercase tracking-[0.12em] text-muted">{t.result}</p>
      <p className="mt-2 font-serif text-5xl font-extrabold leading-none">{formatEur(e.oneOff, lang)}</p>
      <p className="mt-1 text-sm text-muted">{t.oneOff}</p>
      {e.monthly > 0 && <p className="mt-3 font-serif text-2xl font-extrabold">+ {formatEur(e.monthly, lang)}<span className="text-base font-semibold">{t.perMonth}</span></p>}
      <p className="mt-4 text-sm font-semibold">{t.breakdown}</p>
      <table className="mt-2 w-full text-sm">
        <tbody className="divide-y divide-line">
          {e.lines.map((l) => (
            <tr key={l.key}>
              <td className="py-2 pr-3 text-muted">{lineLabel(l.key, t, type)}{l.qty > 1 && <span className="whitespace-nowrap"> ({l.qty} {t.unit} {formatEur(l.unit, lang)})</span>}</td>
              <td className="whitespace-nowrap py-2 text-right font-semibold">{formatEur(l.total, lang)}{l.monthly ? t.perMonth : ""}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-4 text-xs leading-relaxed text-muted">{t.noVat}</p>
      <div className="mt-4 flex flex-col gap-2">
        <Link href={href("contact", lang)} className="inline-flex min-h-11 items-center justify-center rounded-full bg-orange px-5 font-bold text-ink">{t.cta}</Link>
        <Link href={href("audit", lang)} className="inline-flex min-h-11 items-center justify-center rounded-full border-2 border-ink px-5 font-bold">{t.audit}</Link>
        <button type="button" onClick={() => { navigator.clipboard?.writeText(summary).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); }).catch(() => {}); }}
          className="min-h-11 text-sm font-semibold text-orange-ink underline underline-offset-4">{copied ? t.copied : t.copyEstimate}</button>
      </div>
    </div>
  );
}

export function PriceEstimator({ lang }: { lang: Lang }) {
  const t = pricingText[lang];
  const [mode, setMode] = useState<"simple" | "advanced">("simple");
  const [type, setType] = useState<SiteType>("presentation");
  const [total, setTotal] = useState(8);
  const [copy, setCopy] = useState(true);
  const [languages, setLanguages] = useState(1);
  const [pages, setPages] = useState<Record<PageType, number>>({ standard: 0, service: 3, profile: 0, article: 0, case: 0, landing: 0 });
  const [feats, setFeats] = useState<Feature[]>(["legal"]);
  const [existingUrls, setExistingUrls] = useState(15);
  const [products, setProducts] = useState(50);
  const [rush, setRush] = useState(false);
  const [care, setCare] = useState<Care>("none");
  const [seo, setSeo] = useState<Seo>("none");
  const [localParts, setLocalParts] = useState<LocalSeoPart[]>([]);
  const [simpleLocal, setSimpleLocal] = useState(false);

  const e = useMemo(
    () => mode === "simple"
      ? simpleEstimate(type, total, copy, languages, simpleLocal)
      : estimate({ type, pages, copy, languages, features: feats, localSeo: localParts, existingUrls, products, rush, care, seo }),
    [mode, type, total, copy, languages, pages, feats, localParts, simpleLocal, existingUrls, products, rush, care, seo],
  );

  const allLocal = localSeoParts.every((p) => localParts.includes(p));
  const toggleLocal = (p: LocalSeoPart) => setLocalParts((x) => (x.includes(p) ? x.filter((y) => y !== p) : [...x, p]));
  const quote = localSeoQuote(mode === "simple" ? Math.max(INCLUDED_PAGES, total) : e.pages);
  const toggle = (f: Feature) => setFeats((x) => (x.includes(f) ? x.filter((y) => y !== f) : [...x, f]));
  const legend = "text-base font-bold text-ink";

  return (
    <div>
      <div role="tablist" aria-label={t.result} className="mb-5 inline-flex rounded-full border border-ink/25 bg-white p-1">
        {(["simple", "advanced"] as const).map((m) => (
          <button key={m} type="button" role="tab" aria-selected={mode === m} onClick={() => setMode(m)}
            className={`min-h-11 rounded-full px-5 text-sm font-bold ${mode === m ? "bg-ink text-paper" : "text-ink"}`}>{t[m]}</button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">
        <form className="min-w-0 space-y-6" onSubmit={(ev) => ev.preventDefault()}>
          <fieldset>
            <legend className={legend}>{t.type}</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {siteTypes.map((s) => <button key={s} type="button" aria-pressed={type === s} onClick={() => setType(s)} className={chip(type === s)}>{t.types[s]}</button>)}
            </div>
          </fieldset>

          {mode === "simple" ? (
            <fieldset>
              <legend className={legend}>{t.totalPages}</legend>
              <div className="mt-3"><Stepper value={total} onChange={setTotal} min={INCLUDED_PAGES} max={200} label={t.totalPages} /></div>
            </fieldset>
          ) : (
            <fieldset>
              <legend className={legend}>{t.pagesQ}</legend>
              <ul className="mt-3 divide-y divide-line rounded-md border border-ink/15 bg-white">
                {pageTypes.map((p) => (
                  <li key={p} className="flex flex-wrap items-center justify-between gap-3 p-4">
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold">{t.pageTypes[p][0]} <span className="font-normal text-muted">· {formatEur(PRICES.page[p], lang)}</span></p>
                      <p className="text-sm text-muted">{t.pageTypes[p][1]}</p>
                    </div>
                    <Stepper value={pages[p]} onChange={(n) => setPages((x) => ({ ...x, [p]: n }))} label={t.pageTypes[p][0]} />
                  </li>
                ))}
              </ul>
            </fieldset>
          )}

          <fieldset>
            <legend className={legend}>{t.copyQ}</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" aria-pressed={copy} onClick={() => setCopy(true)} className={chip(copy)}>{t.copyMe}</button>
              <button type="button" aria-pressed={!copy} onClick={() => setCopy(false)} className={chip(!copy)}>{t.copyYou}</button>
            </div>
          </fieldset>

          <fieldset>
            <legend className={legend}>{t.languages}</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {[1, 2, 3].map((n) => <button key={n} type="button" aria-pressed={languages === n} onClick={() => setLanguages(n)} className={chip(languages === n)}>{t.languageN(n)}</button>)}
            </div>
          </fieldset>

          {mode === "simple" ? (
            <fieldset>
              <legend className={legend}>{t.localQ}</legend>
              <p className="mt-1 text-sm text-muted">{localSeoParts.map((p) => t.local[p][0]).join(" · ")}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" aria-pressed={simpleLocal} onClick={() => setSimpleLocal(true)} className={chip(simpleLocal)}>{t.localYes} · {formatEur(quote.package, lang)}</button>
                <button type="button" aria-pressed={!simpleLocal} onClick={() => setSimpleLocal(false)} className={chip(!simpleLocal)}>{t.localNo}</button>
              </div>
            </fieldset>
          ) : (
            <fieldset>
              <legend className={legend}>{t.localH}</legend>
              <div className="mt-3 rounded-md border border-ink/15 bg-white">
                <label className="flex min-h-11 cursor-pointer items-center gap-3 border-b border-ink/15 p-3">
                  <input type="checkbox" className="h-5 w-5 accent-[var(--color-ink)]" checked={allLocal} onChange={() => setLocalParts(allLocal ? [] : [...localSeoParts])} />
                  <span className="flex-1 text-sm font-bold">{t.localAll} <span className="font-normal text-orange-ink">· {t.localSave}</span></span>
                  <span className="whitespace-nowrap text-sm"><span className="text-muted line-through">{formatEur(quote.sum, lang)}</span> <strong>{formatEur(quote.package, lang)}</strong></span>
                </label>
                <ul className="divide-y divide-line">
                  {localSeoParts.map((p) => (
                    <li key={p}>
                      <label className="flex min-h-11 cursor-pointer items-start gap-3 p-3">
                        <input type="checkbox" className="mt-0.5 h-5 w-5 accent-[var(--color-ink)]" checked={localParts.includes(p)} onChange={() => toggleLocal(p)} />
                        <span className="flex-1 text-sm"><span className="font-semibold">{t.local[p][0]}</span><span className="block text-muted">{t.local[p][1]}</span></span>
                        <span className="whitespace-nowrap text-sm text-muted">{p === "pageSeo" ? `${formatEur(PRICES.localSeo.pageSeo, lang)}${t.perPage}` : formatEur(PRICES.localSeo[p], lang)}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            </fieldset>
          )}

          {mode === "advanced" && (
            <>
              {type === "redesign" && (
                <fieldset>
                  <legend className={legend}>{t.existingUrls}</legend>
                  <div className="mt-3"><Stepper value={existingUrls} onChange={setExistingUrls} max={5000} label={t.existingUrls} /></div>
                </fieldset>
              )}
              {type === "shop" && (
                <fieldset>
                  <legend className={legend}>{t.products}</legend>
                  <div className="mt-3"><Stepper value={products} onChange={setProducts} max={100000} label={t.products} /></div>
                </fieldset>
              )}
              <fieldset>
                <legend className={legend}>{t.featuresQ}</legend>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {features.map((f) => {
                    const inc = includedFeatures[type].includes(f);
                    return (
                      <li key={f}>
                        <label className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-md border border-ink/15 bg-white p-3 ${inc ? "opacity-70" : ""}`}>
                          <input type="checkbox" className="h-5 w-5 accent-[var(--color-ink)]" checked={inc || feats.includes(f)} disabled={inc} onChange={() => toggle(f)} />
                          <span className="flex-1 text-sm">{t.features[f]}</span>
                          <span className="text-sm text-muted">{inc ? t.included : formatEur(PRICES.feature[f], lang)}</span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
                <label className="mt-2 flex min-h-11 cursor-pointer items-center gap-3 rounded-md border border-ink/15 bg-white p-3">
                  <input type="checkbox" className="h-5 w-5 accent-[var(--color-ink)]" checked={rush} onChange={(ev) => setRush(ev.target.checked)} />
                  <span className="text-sm">{t.rush}</span>
                </label>
              </fieldset>
              <fieldset>
                <legend className={legend}>{t.afterQ}</legend>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <select aria-label={t.care.basic} value={care} onChange={(ev) => setCare(ev.target.value as Care)} className="min-h-11 w-full min-w-0 rounded-md border border-ink/25 bg-white px-3">
                    {careLevels.map((c) => <option key={c} value={c}>{t.care[c]}{PRICES.monthly.care[c] ? ` · ${formatEur(PRICES.monthly.care[c], lang)}${t.perMonth}` : ""}</option>)}
                  </select>
                  <select aria-label={t.seo.local} value={seo} onChange={(ev) => setSeo(ev.target.value as Seo)} className="min-h-11 w-full min-w-0 rounded-md border border-ink/25 bg-white px-3">
                    {seoLevels.map((s) => <option key={s} value={s}>{t.seo[s]}{PRICES.monthly.seo[s] ? ` · ${formatEur(PRICES.monthly.seo[s], lang)}${t.perMonth}` : ""}</option>)}
                  </select>
                </div>
              </fieldset>
            </>
          )}

          {mode === "simple" && (
            <button type="button" onClick={() => setMode("advanced")} className="text-left font-semibold text-orange-ink underline underline-offset-4">{t.toAdvanced}</button>
          )}
        </form>

        <Result e={e} t={t} lang={lang} type={type} />
      </div>

      {/* On a phone the result sits below the questions: keep the total in view while choosing. */}
      <a href="#estimare" className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between border-t border-ink/15 bg-paper/95 px-5 py-3 backdrop-blur lg:hidden">
        <span className="text-sm font-semibold text-muted">{t.result}</span>
        <span className="font-serif text-2xl font-extrabold">{formatEur(e.oneOff, lang)}{e.monthly > 0 && <span className="text-base"> + {formatEur(e.monthly, lang)}{lang === "ro" ? "/lună" : "/month"}</span>}</span>
      </a>
    </div>
  );
}
