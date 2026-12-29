# Cookies before you click

How many cookies does a website set before you click anything? On December 29, 2026 we opened the front pages of 31 well-known websites in a clean browser, clicked nothing and counted after 25 seconds.

- Every one of the 31 had set cookies. The site in the middle had 59.
- AP News had 515, while its notice was still asking whether to accept or reject them.
- On 28 of the 31, some of the cookies belonged to other domains than the site itself.

The same table with more words: [nevue.io/research/cookies-before-you-click](https://nevue.io/research/cookies-before-you-click)

We counted [33 well-known websites in Brazil](brasil.md) on the same day. That page is in Portuguese. The site in the middle had 116.

![Bar chart of the cookies set by 31 front pages in 25 seconds, with no clicks, on December 29, 2026. AP News had 515, the site in the middle 59, Notion and IKEA 2.](chart.png)

## The table

The smaller count of two visits, about an hour apart.

| Site | Group | Cookies | Outside domains | Cookie notice |
| --- | --- | ---: | ---: | --- |
| AP News | News | 515 | 244 | accept or reject |
| CBS News | News | 473 | 195 | none seen |
| USA Today | News | 457 | 187 | none seen |
| Fox News | News | 298 | 139 | none seen |
| The Washington Post | News | 240 | 114 | none seen |
| NBC News | News | 222 | 108 | none seen |
| Sephora | Stores | 126 | 50 | none seen |
| Mailchimp | Software | 111 | 66 | shown |
| Zoom | Software | 103 | 49 | shown |
| Asana | Software | 82 | 54 | none seen |
| Amazon | Stores | 72 | 41 | none seen |
| Salesforce | Software | 68 | 33 | none seen |
| Nike | Stores | 65 | 30 | none seen |
| BBC | News | 60 | 45 | none seen |
| HubSpot | Software | 60 | 41 | accept or reject |
| Home Depot | Stores | 59 | 28 | none seen |
| Dropbox | Software | 54 | 33 | accept or reject |
| Slack | Software | 52 | 28 | none seen |
| Best Buy | Stores | 49 | 25 | none seen |
| eBay | Stores | 49 | 20 | none seen |
| Target | Stores | 47 | 23 | none seen |
| Stripe | Software | 39 | 27 | none seen |
| Costco | Stores | 39 | 11 | none seen |
| Walmart | Stores | 35 | 5 | none seen |
| Shopify | Software | 25 | 11 | none seen |
| Canva | Software | 24 | 14 | none seen |
| CNN | News | 16 | 13 | covers the page |
| Figma | Software | 9 | 6 | shown |
| The Guardian | News | 8 | 2 | covers the page |
| Notion | Software | 2 | 3 | accept or reject |
| IKEA | Stores | 2 | 2 | accept or reject |

We counted [nevue.io](https://nevue.io) in the same way: 0 cookies, 0 outside domains. That is our own site. We make web analytics that works without cookies, which is why we were curious.

## Files

| File | What is in it |
| --- | --- |
| [`data/2026-12-29.csv`](data/2026-12-29.csv) | One line for each site, with both visits, and the five sites that we could not count |
| [`data/2026-12-29-outside-domains.csv`](data/2026-12-29-outside-domains.csv) | The outside domains that answered on each page |
| [`data/2026-12-29-brazil.csv`](data/2026-12-29-brazil.csv) | The websites in Brazil, with both visits, and the three that we could not count |
| [`data/2026-12-29-brazil-outside-domains.csv`](data/2026-12-29-brazil-outside-domains.csv) | The outside domains that answered on those pages |
| [`count.mjs`](count.mjs) | A short program to count again |
| [`sites.json`](sites.json) | The list, made before the first count |

## Count again

You need [Node.js](https://nodejs.org) 20 or newer. A browser window opens for each site.

```sh
npm install
npx playwright install chromium
node count.mjs apnews.com ikea.com
```

Without names it takes every site in `sites.json`, in about 20 minutes. Our own numbers came from a longer program that also took a picture of every page, so that we could look at the notices ourselves. This one counts by the same rule.

You will not get exactly our numbers. Pages change, and ads change with every visit.

To watch your own pages, there is a [GitHub Action](https://github.com/nevueweb/cookie-check-action) that counts the cookies on every change to your code.

## How we counted

- 12 news sites, 12 software sites and 12 stores that most people in the United States know. We left out companies that sell analytics like ours, and changed nothing in the list after we saw the numbers.
- A new, empty Chrome for Testing 159 for each visit, without extensions, on a computer in the United States. It says that a program controls it. We hid nothing.
- The front page only. No click, no scrolling, no answer to a notice.
- We counted 25 seconds after opening the address, whether the page had finished loading or not.
- A domain is "outside" when it is not the site's own registered domain.
- Five sites are not in the table. The New York Times, Forbes, Reuters and Etsy refused our browser, and we did not try to get around that. Macy's stayed blank on one visit, and on the other our own program failed.

## What these numbers do not say

- They do not say what a cookie is for, or whether a site does anything wrong. Some cookies keep a basket or stop fraud.
- They are one day in one country. Elsewhere the same sites may behave in another way.
- An outside domain is not always another company. Some companies use several domains.
- A notice changes a lot. In a trial run that morning, with other timing, The Guardian showed us none and had set 219 cookies after 15 seconds. The BBC had 201 in that run, and 60 on both visits that count. There we saw no notice, and we do not know the reason.
- The front page of ikea.com is not the shop. It is one page for the whole world, with a button to go shopping. We did not press it, so the 2 cookies are from before the shop.
- Only cookies are counted, not other ways to keep something in a browser.

Is one of the sites yours, and the number looks wrong? [Open an issue](https://github.com/nevueweb/cookies-before-you-click/issues) and we will count again.

## Licence

The data is [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): use it as you like, with a link to [the study](https://nevue.io/research/cookies-before-you-click). The code is [MIT](LICENSE).

To cite it:

> Nevue. (2026). *Cookies before you click: cookies set by the front pages of 31 well-known websites, December 29, 2026* (Version 1.0.0) [Dataset]. Zenodo. https://doi.org/10.5281/zenodo.25765635
