import { describe, expect, it } from "vitest";
import { estimate, formatEur, INCLUDED_PAGES, localSeoQuote, PRICES, simpleEstimate } from "@/lib/pricing";

describe("price model", () => {
  it("charges the base package alone for the included pages", () => {
    const e = estimate({ type: "presentation", pages: {}, copy: false, languages: 1, features: [] });
    expect(e.oneOff).toBe(PRICES.base.presentation);
    expect(e.pages).toBe(INCLUDED_PAGES);
  });

  it("adds each extra page linearly, at its page type's price", () => {
    const one = estimate({ type: "presentation", pages: { service: 1 }, copy: false, languages: 1, features: [] }).oneOff;
    const four = estimate({ type: "presentation", pages: { service: 4 }, copy: false, languages: 1, features: [] }).oneOff;
    expect(four - one).toBe(3 * PRICES.page.service);
    const profiles = estimate({ type: "presentation", pages: { profile: 3 }, copy: false, languages: 1, features: [] }).oneOff;
    expect(profiles - PRICES.base.presentation).toBe(3 * PRICES.page.profile);
  });

  it("prices copy and extra languages on every page, included ones too", () => {
    const e = estimate({ type: "presentation", pages: { service: 3 }, copy: true, languages: 2, features: [] });
    const copy = e.lines.find((l) => l.key === "copy")!;
    expect(copy.qty).toBe(8);
    const lang = e.lines.find((l) => l.key === "languages")!;
    expect(lang.total).toBe(PRICES.language.fixed + 8 * PRICES.language.perPage);
  });

  it("does not charge features the type already includes", () => {
    const e = estimate({ type: "shop", pages: {}, copy: false, languages: 1, features: ["legal"] });
    expect(e.oneOff).toBe(PRICES.base.shop);
  });

  it("prices local SEO per part, the on-page part per page, and the full package 20% cheaper", () => {
    const L = PRICES.localSeo;
    const one = estimate({ type: "clinic", pages: { service: 3 }, copy: false, languages: 1, features: [], localSeo: ["googleProfile"] });
    expect(one.oneOff - PRICES.base.clinic - 3 * PRICES.page.service).toBe(L.googleProfile);
    const pageOnly = estimate({ type: "clinic", pages: { service: 3 }, copy: false, languages: 1, features: [], localSeo: ["pageSeo"] });
    expect(pageOnly.lines.find((l) => l.key === "local.pageSeo")).toMatchObject({ qty: 8, unit: L.pageSeo });
    const all = estimate({ type: "clinic", pages: { service: 3 }, copy: false, languages: 1, features: [], localSeo: ["googleProfile", "directories", "consistency", "pageSeo"] });
    const sum = L.googleProfile + L.directories + L.consistency + 8 * L.pageSeo;
    expect(all.oneOff - PRICES.base.clinic - 3 * PRICES.page.service).toBe(sum - Math.round(sum * 0.2));
    expect(localSeoQuote(8).package).toBe(sum - Math.round(sum * 0.2));
    const three = estimate({ type: "clinic", pages: {}, copy: false, languages: 1, features: [], localSeo: ["googleProfile", "directories", "consistency"] });
    expect(three.lines.some((l) => l.key === "localPackage")).toBe(false);
  });

  it("adds redesign migration, shop products and rush", () => {
    const r = estimate({ type: "redesign", pages: {}, copy: false, languages: 1, features: [], existingUrls: 20 });
    expect(r.oneOff).toBe(PRICES.base.redesign + PRICES.redesign.migration + 20 * PRICES.redesign.perExistingUrl);
    const s = estimate({ type: "shop", pages: {}, copy: false, languages: 1, features: [], products: 120 });
    expect(s.oneOff).toBe(PRICES.base.shop + 2 * PRICES.shop.per50Products);
    const rush = estimate({ type: "presentation", pages: {}, copy: false, languages: 1, features: [], rush: true });
    expect(rush.oneOff).toBe(Math.round(PRICES.base.presentation * (1 + PRICES.rush)));
  });

  it("keeps monthly services out of the one-off total", () => {
    const e = estimate({ type: "presentation", pages: {}, copy: false, languages: 1, features: [], care: "standard", seo: "local" });
    expect(e.oneOff).toBe(PRICES.base.presentation);
    expect(e.monthly).toBe(PRICES.monthly.care.standard + PRICES.monthly.seo.local);
  });

  it("puts typical projects inside the ranges in PRICING.md §2", () => {
    // Brochure site, 8 pages, copy by Dragoș: 600–1,200 €.
    expect(simpleEstimate("presentation", 8, true, 1).oneOff).toBeGreaterThanOrEqual(600);
    expect(simpleEstimate("presentation", 8, true, 1).oneOff).toBeLessThanOrEqual(1200);
    // Clinic, 4 specialties, 2 doctors, copy, online booking (local SEO priced apart since 8 Dec 2026): 700–1,600 €.
    const clinic = estimate({ type: "clinic", pages: { service: 4, profile: 2 }, copy: true, languages: 1, features: ["booking"] }).oneOff;
    expect(clinic).toBeGreaterThanOrEqual(700);
    expect(clinic).toBeLessThanOrEqual(1600);
    // Shop with 100 products: 1,000–2,200 €.
    const shop = estimate({ type: "shop", pages: { standard: 2 }, copy: false, languages: 1, features: [], products: 100 }).oneOff;
    expect(shop).toBeGreaterThanOrEqual(1000);
    expect(shop).toBeLessThanOrEqual(2200);
  });

  it("ignores nonsense input", () => {
    const e = estimate({ type: "presentation", pages: { service: -4 }, copy: false, languages: 0, features: [] });
    expect(e.oneOff).toBe(PRICES.base.presentation);
  });

  it("formats euro for each language", () => {
    expect(formatEur(1250, "en")).toBe("€1,250");
    expect(formatEur(1250, "ro").replace(/\s/g, " ")).toMatch(/^1\.250 €$/);
  });
});
