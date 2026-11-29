import { site } from "@/lib/site-config";

export const dynamic = "force-static";

// Policy: allow all reputable search and AI crawlers. Keep in sync with PORTFOLIO_STRUCTURE.md §7.
// A route instead of app/robots.ts because Next's robots type has no field for Content-Signal.
const aiBots = [
  "OAI-SearchBot", "GPTBot", "ChatGPT-User",
  "ClaudeBot", "Claude-User", "Claude-SearchBot",
  "Google-Extended", "PerplexityBot", "Perplexity-User",
  "Applebot", "Applebot-Extended", "DuckDuckBot", "Bingbot", "Googlebot",
];

/**
 * Content Signals (contentsignals.org): how the content may be used once it is crawled.
 * All "yes": the site wants to be found, quoted in AI answers and known to AI models.
 */
const contentSignal = "search=yes, ai-input=yes, ai-train=yes";

export function GET() {
  const groups = [...aiBots, "*"].map((ua) => `User-Agent: ${ua}\nContent-Signal: ${contentSignal}\nAllow: /`);
  const body = `# Content signals: search = search results and snippets; ai-input = use in AI answers (RAG, grounding);
# ai-train = training AI models. Details: https://contentsignals.org/

${groups.join("\n\n")}

Sitemap: ${site.url}/sitemap.xml
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
