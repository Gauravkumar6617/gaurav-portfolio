// Usage: node scripts/check-site.mjs [baseUrl]  (run against `pnpm start`)
// Fails (exit 1) on: bad status, title > 60, description > 155, missing canonical/og/twitter,
// not exactly one <h1>, invalid JSON-LD, or any "[[TODO" in JSON-LD / llms files.
const base = process.argv[2] || "http://localhost:3000";
const errors = [];
const fail = (m) => errors.push(m);
const get = async (path) => {
  const r = await fetch(base + path, { redirect: "manual" });
  return { status: r.status, text: await r.text() };
};

const sitemap = (await get("/sitemap.xml")).text;
const pages = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
if (pages.length < 10) fail(`sitemap has only ${pages.length} URLs`);
if (!/<lastmod>2\d{3}-\d\d-\d\d/.test(sitemap)) fail("sitemap lastmod missing");

for (const path of pages) {
  const { status, text: html } = await get(path);
  const m = (re) => html.match(re)?.[1];
  const title = m(/<title>(.*?)<\/title>/)?.replace(/&amp;/g, "&");
  const desc = m(/<meta name="description" content="(.*?)"/)?.replace(/&amp;/g, "&");
  if (status !== 200) fail(`${path}: status ${status}`);
  if (!title || title.length > 60) fail(`${path}: title ${title?.length} "${title}"`);
  if (!desc || desc.length > 155) fail(`${path}: description ${desc?.length}`);
  if (!html.includes('rel="canonical"')) fail(`${path}: no canonical`);
  if (!html.includes('property="og:image"') || !html.includes('name="twitter:title"')) fail(`${path}: og/twitter incomplete`);
  if ((html.match(/<h1[\s>]/g) || []).length !== 1) fail(`${path}: h1 count ${(html.match(/<h1[\s>]/g) || []).length}`);
  if (!html.includes("Last updated")) fail(`${path}: no Last updated`);
  const ld = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map((x) => x[1]);
  if (!ld.length) fail(`${path}: no JSON-LD`);
  for (const j of ld) {
    try { JSON.parse(j); } catch { fail(`${path}: invalid JSON-LD`); }
    if (j.includes("[[TODO") || j.includes('""')) fail(`${path}: TODO/empty value in JSON-LD`);
  }
  if (html.includes("[[TODO")) fail(`${path}: visible TODO text`);
  console.log(`${status} ${path}  title=${title.length} desc=${desc?.length} ld=${ld.map((j) => JSON.parse(j)["@graph"].map((n) => n["@type"]).join("+")).join(",")}`);
}

const robots = (await get("/robots.txt")).text;
for (const bot of ["Googlebot", "Bingbot", "OAI-SearchBot", "GPTBot", "ChatGPT-User", "PerplexityBot", "ClaudeBot", "Claude-SearchBot", "Google-Extended", "Applebot"])
  if (!robots.includes(`User-Agent: ${bot}`)) fail(`robots.txt missing ${bot}`);
for (const f of ["/llms.txt", "/llms-full.txt"]) {
  const { status, text } = await get(f);
  if (status !== 200 || text.length < 500 || text.includes("[[TODO")) fail(`${f}: status ${status}, ${text.length} chars, TODO=${text.includes("[[TODO")}`);
}
const nf = await get("/this-page-does-not-exist");
if (nf.status !== 404) fail(`404 page returned ${nf.status}`);
if (!/noindex/.test(nf.text)) fail("404 page not noindex");

console.log(errors.length ? `\n✗ ${errors.length} problems:\n- ${errors.join("\n- ")}` : "\n✓ all checks passed");
process.exit(errors.length ? 1 : 0);
