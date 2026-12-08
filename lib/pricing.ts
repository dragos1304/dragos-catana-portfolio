/**
 * The price model, in one place: the calculator, the price tables and (once approved) the service pages
 * and articles read from here. DRAFT until Dragoș approves it in PRICING.md §3.
 *
 * How a price is built: a base package per type of site (5 pages included), plus each extra page at the
 * price of its page type (linear), plus copywriting per page, extra languages, features, and the type's own
 * extras (redesign migration, shop products). Monthly services are a separate total. Euro, excluding VAT.
 */

export const CURRENCY = "EUR";
export const INCLUDED_PAGES = 5;

export const siteTypes = ["presentation", "clinic", "lawFirm", "shop", "redesign"] as const;
export type SiteType = (typeof siteTypes)[number];

export const pageTypes = ["standard", "service", "profile", "article", "case", "landing"] as const;
export type PageType = (typeof pageTypes)[number];

export const features = ["booking", "advancedForm", "blog", "localSeo", "gallery", "newsletter", "whatsapp", "legal", "photos"] as const;
export type Feature = (typeof features)[number];

export const careLevels = ["none", "basic", "standard", "plus"] as const;
export type Care = (typeof careLevels)[number];
export const seoLevels = ["none", "local", "standard", "extended"] as const;
export type Seo = (typeof seoLevels)[number];

export const PRICES = {
  /** One-off base package per type: design, build, responsive, technical SEO, structured data, analytics with consent, contact form, handover; 5 pages included. */
  base: { presentation: 600, clinic: 800, lawFirm: 800, shop: 1000, redesign: 450 } satisfies Record<SiteType, number>,
  /** Each page beyond the 5 included, by type (linear). */
  page: { standard: 40, service: 70, profile: 30, article: 50, case: 60, landing: 120 } satisfies Record<PageType, number>,
  /** Copywriting by Dragoș, per page (all pages, included ones too). */
  copyPerPage: 30,
  /** Each extra language: a fixed setup plus a price per page. */
  language: { fixed: 150, perPage: 25 },
  /** Redesign: URL inventory and 301 plan, plus each existing URL mapped and redirected. */
  redesign: { migration: 150, perExistingUrl: 3 },
  /** Shop: products imported and set up; the base covers the first 50. */
  shop: { includedProducts: 50, per50Products: 40 },
  /** photos: a half-day professional photo session at the client's premises, with edited photos for the site. */
  feature: { booking: 120, advancedForm: 80, blog: 150, localSeo: 100, gallery: 80, newsletter: 60, whatsapp: 30, legal: 60, photos: 250 } satisfies Record<Feature, number>,
  /** GEO optimisation of an existing site (implementing the audit), one-off range. */
  geo: { from: 250, to: 600 },
  /** Delivery in under two weeks: a share of the one-off total. */
  rush: 0.2,
  monthly: {
    care: { none: 0, basic: 20, standard: 40, plus: 60 } satisfies Record<Care, number>,
    seo: { none: 0, local: 200, standard: 320, extended: 450 } satisfies Record<Seo, number>,
  },
} as const;

/** Features the base package of a type already contains (so they cost nothing extra there). */
export const includedFeatures: Record<SiteType, readonly Feature[]> = {
  presentation: [],
  clinic: ["localSeo"],
  lawFirm: ["localSeo"],
  shop: ["legal"],
  redesign: [],
};

export type EstimateInput = {
  type: SiteType;
  /** Extra pages beyond the 5 included, by type. */
  pages: Partial<Record<PageType, number>>;
  copy: boolean;
  /** Total languages, 1 = Romanian only. */
  languages: number;
  features: Feature[];
  /** Redesign only: URLs on the current site to map and redirect. */
  existingUrls?: number;
  /** Shop only: products to import. */
  products?: number;
  rush?: boolean;
  care?: Care;
  seo?: Seo;
};

export type LineKey =
  | `base.${SiteType}` | `page.${PageType}` | "copy" | "languages" | "migration" | "migrationUrls" | "products"
  | `feature.${Feature}` | "rush" | `care.${Care}` | `seo.${Seo}`;
export type Line = { key: LineKey; qty: number; unit: number; total: number; monthly?: boolean };
export type Estimate = { lines: Line[]; oneOff: number; monthly: number; pages: number };

const clampInt = (n: number | undefined, min: number, max: number) => Math.min(max, Math.max(min, Math.round(Number.isFinite(n) ? (n as number) : min)));

export function estimate(input: EstimateInput): Estimate {
  const lines: Line[] = [];
  const add = (key: LineKey, qty: number, unit: number, monthly = false) => {
    if (qty > 0 && unit > 0) lines.push({ key, qty, unit, total: Math.round(qty * unit), monthly });
  };

  add(`base.${input.type}`, 1, PRICES.base[input.type]);
  let extra = 0;
  for (const t of pageTypes) {
    const n = clampInt(input.pages[t], 0, 500);
    extra += n;
    add(`page.${t}`, n, PRICES.page[t]);
  }
  const pages = INCLUDED_PAGES + extra;
  if (input.copy) add("copy", pages, PRICES.copyPerPage);

  const langs = clampInt(input.languages, 1, 6) - 1;
  if (langs > 0) add("languages", langs, PRICES.language.fixed + pages * PRICES.language.perPage);

  if (input.type === "redesign") {
    add("migration", 1, PRICES.redesign.migration);
    add("migrationUrls", clampInt(input.existingUrls, 0, 5000), PRICES.redesign.perExistingUrl);
  }
  if (input.type === "shop") {
    const over = clampInt(input.products, 0, 100000) - PRICES.shop.includedProducts;
    add("products", over > 0 ? Math.ceil(over / 50) : 0, PRICES.shop.per50Products);
  }
  for (const f of new Set(input.features)) {
    if (!includedFeatures[input.type].includes(f)) add(`feature.${f}`, 1, PRICES.feature[f]);
  }

  let oneOff = lines.reduce((s, l) => s + l.total, 0);
  if (input.rush) {
    const r = Math.round(oneOff * PRICES.rush);
    lines.push({ key: "rush", qty: 1, unit: r, total: r });
    oneOff += r;
  }

  const care = input.care ?? "none";
  const seo = input.seo ?? "none";
  add(`care.${care}`, 1, PRICES.monthly.care[care], true);
  add(`seo.${seo}`, 1, PRICES.monthly.seo[seo], true);
  const monthly = lines.filter((l) => l.monthly).reduce((s, l) => s + l.total, 0);

  return { lines, oneOff, monthly, pages };
}

/** The simple estimator: type, total pages, copy, languages. Extra pages count as service pages, the most common kind. */
export function simpleEstimate(type: SiteType, totalPages: number, copy: boolean, languages: number): Estimate {
  const extra = Math.max(0, clampInt(totalPages, INCLUDED_PAGES, 200) - INCLUDED_PAGES);
  return estimate({
    type, pages: { service: extra }, copy, languages,
    features: type === "shop" ? [] : ["legal"],
    existingUrls: type === "redesign" ? clampInt(totalPages, INCLUDED_PAGES, 200) : 0,
    products: type === "shop" ? 50 : 0,
  });
}

/** Euro amount as Romanian or English text, e.g. "1.250 €" / "€1,250". */
export function formatEur(n: number, lang: "ro" | "en") {
  const s = new Intl.NumberFormat(lang === "ro" ? "ro-RO" : "en-GB", { maximumFractionDigits: 0 }).format(n);
  return lang === "ro" ? `${s} €` : `€${s}`;
}
