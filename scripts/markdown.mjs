// Markdown copy of every page, for AI agents (served when a request asks for Accept: text/markdown; see public/.htaccess).
// Runs after `next build` (npm "postbuild"): out/<path>/index.html → out/<path>/index.md.
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import TurndownService from "turndown";

const OUT = "out";
const td = new TurndownService({ headingStyle: "atx", bulletListMarker: "-", codeBlockStyle: "fenced" });
td.remove(["script", "style", "noscript", "svg", "template", "button", "form", "iframe"]);
// Images carry no useful text for an agent beyond their alt text.
td.addRule("img", { filter: "img", replacement: (_c, n) => (n.getAttribute("alt") ? `*${n.getAttribute("alt")}*` : "") });

const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

let n = 0;
for (const file of walk(OUT).filter((f) => f.endsWith("/index.html") || f === join(OUT, "index.html"))) {
  if (file.includes("/_next/") || file.startsWith(join(OUT, "404"))) continue;
  const html = readFileSync(file, "utf8");
  if (/<meta[^>]+name="robots"[^>]+noindex/i.test(html)) continue;
  const main = html.match(/<main[\s\S]*<\/main>/i)?.[0];
  if (!main) continue;
  const title = decode(html.match(/<title>([^<]*)<\/title>/i)?.[1] ?? "");
  const description = decode(html.match(/<meta name="description" content="([^"]*)"/i)?.[1] ?? "");
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/i)?.[1] ?? "";
  const body = td.turndown(main).replace(/\]\(\//g, "](https://dragoscatana.com/").replace(/\n{3,}/g, "\n\n").trim();
  writeFileSync(file.replace(/index\.html$/, "index.md"), `---\ntitle: ${JSON.stringify(title)}\ndescription: ${JSON.stringify(description)}\nurl: ${canonical}\n---\n\n${body}\n`);
  n++;
}
console.log(`markdown: ${n} pages`);
