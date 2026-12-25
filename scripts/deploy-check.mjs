// Compares every page in the sitemap with the local build: status 200, same <title>, same Next.js build id.
import { readFileSync } from "node:fs";

const { DOMAIN, UA } = process.env;
const title = (h) => h.match(/<title>(.*?)<\/title>/s)?.[1];
const buildId = (h) => h.match(/\\"b\\":\\"([\w-]+)\\"/)?.[1];
const urls = [...readFileSync("out/sitemap.xml", "utf8").matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
if (!urls.length) throw new Error("no pages in out/sitemap.xml");

async function check(url) {
  const path = new URL(url).pathname;
  const local = readFileSync(`out${path}index.html`, "utf8");
  if (!title(local) || !buildId(local)) return `${path}: no title or build id in the local build`;
  const res = await fetch(`https://${DOMAIN}${path}`, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(30000) });
  if (res.status !== 200) return `${path}: status ${res.status}`;
  const live = await res.text();
  if (title(live) !== title(local)) return `${path}: title is "${title(live)}"`;
  if (buildId(live) !== buildId(local)) return `${path}: an older version is served`;
}

const attempt = async (url) => { try { return await check(url); } catch (e) { return `${url}: ${e.message}`; } };
let todo = urls, problems = [];
for (let round = 0; round < 3 && todo.length; round++) {
  if (round) await new Promise((r) => setTimeout(r, 10000));
  const failed = [];
  problems = [];
  for (let i = 0; i < todo.length; i += 6) {
    const batch = todo.slice(i, i + 6);
    (await Promise.all(batch.map(attempt))).forEach((p, k) => { if (p) { failed.push(batch[k]); problems.push(p); } });
  }
  todo = failed;
}
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
console.log(`${urls.length} pages checked: all live and up to date`);
