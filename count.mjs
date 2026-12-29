// Opens the front page of each site in a new, empty browser, clicks nothing and counts after 25 seconds.
//   node count.mjs apnews.com ikea.com     these sites
//   node count.mjs                         all sites in sites.json, one after the other (about 20 minutes)
// The browser is not disguised: a site can see that a program controls it, and some will refuse it.
import { readFileSync } from "node:fs";
import { chromium } from "playwright";
import { getDomain } from "tldts";

const WAIT = 25_000;
const PAUSE = 5_000;
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
const REFUSED = /access denied|are you a robot|verify you are human|confirm (that )?you('re| are) (a )?human|just a moment|press (&|and) hold|slide right to|verification required|unusual (traffic|activity)|pardon our interruption|request blocked|robot or human/i;

async function count(site) {
  const browser = await chromium.launch({ headless: false });
  try {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();
    const answered = [];
    context.on("response", (r) => answered.push(r.url()));
    page.on("websocket", (w) => answered.push(w.url()));

    let status = null, failure = null;
    const start = performance.now();
    page.goto(`https://${site}/`, { waitUntil: "commit", timeout: WAIT }).then((r) => { status = r?.status() ?? null; }, (e) => { failure = e.message.split("\n")[0]; });
    await sleep(WAIT);

    const seen = [...answered];
    const cookies = await context.cookies();
    const seconds = ((performance.now() - start) / 1000).toFixed(1);
    if (failure && status === null) return { site, result: `no answer: ${failure}` };

    const own = new Set([getDomain(site), getDomain(page.url())]);
    const ofSite = cookies.filter((c) => own.has(getDomain(c.domain.replace(/^\./, "")))).length;
    const outside = new Set(seen.map((url) => getDomain(url)).filter((d) => d && !own.has(d)));
    const text = `${await page.title()} ${await page.evaluate(() => document.body?.innerText.slice(0, 3000) ?? "").catch(() => "")}`;
    const result = status >= 400 ? `refused: HTTP ${status}` : REFUSED.test(text) ? "refused: asks for proof of a human" : "ok";
    return { site, result, cookies: cookies.length, cookies_of_the_site: ofSite, cookies_of_other_domains: cookies.length - ofSite, outside_domains_called: outside.size, counted_after_s: seconds };
  } catch (e) {
    return { site, result: `our program failed: ${e.message.split("\n")[0]}` };
  } finally {
    await browser.close();
  }
}

const sites = process.argv.length > 2 ? process.argv.slice(2) : Object.values(JSON.parse(readFileSync(new URL("sites.json", import.meta.url), "utf8"))).flat();
const rows = [];
for (const site of sites) {
  if (rows.length > 0) await sleep(PAUSE);
  rows.push(await count(site));
  console.log(JSON.stringify(rows.at(-1)));
}
console.table(rows);
