# SEO Audit: alphaaheadllc.com (6 Dec 2026)

Tool: claude-seo v2.7.1 (seo-audit), plus Google Search Console data via OpenSEO.

## 1. Executive verdict: why results feel like "zero"

**The website is not broken. Google can read it, has indexed it and is already showing it. It ranks on pages 4 to 8 because the domain has no trusted authority yet. On top of that, Google only started showing it three weeks ago.**

- **SEO Health Score: 77 / 100.** The technical and on-page work is done. The low scores are in trust: off-site authority and proof.
- **Business type:** B2B services agency (virtual assistants, appointment setting, cold calling) for US and UAE clients.
- **Biggest lever:** clean off-site authority. That means a disavow file, directory profiles, real reviews and a few real links. More blog posts will not fix it.

### Top blockers (in order of impact)

1. **No authority.** About 2,200 sites link to the domain, and about 99% of them are spam (Semrush Authority Score 0–10, paid-link anchors). There are no clean links and no Clutch, GoodFirms, Google Business Profile or review profiles. Google's own inspection lists only a job board (bebee.com) and the sister site alphamediassist.com as outside sites linking in. So the commercial pages sit at **position 45–80**:
   - accountants page: 63.8
   - startups page: 51.7
   - Dubai page: 45.3

   Nobody clicks past page 1.
2. **The site is new in Google's eyes.** The first impression in Search Console is **16 Nov 2026**, with nothing before that in the last 3 months. New or relaunched sites usually need 3–6 months to reach page 1 for competitive terms, even when everything is done right.
3. **Too much content too fast, during two core updates.** 40 blog posts went out in 18 days (17 Nov to 4 Dec). Google's November 2026 core update started 10 Nov, and a December core update was pre-announced on 24 Nov. That burst spreads the little authority the site has across 62 URLs, and a batch of similar how-to posts can look like scaled content.
4. **The best-performing URL redirects away.** `/blog/is-real-estate-cold-calling-legal` had **198 impressions at position 12.8**, more than any other page. It now 301s to the Zingo Assist homepage, which does not answer the question, so that demand is lost.
5. **AI engines have nothing to cite.** ChatGPT, Perplexity and Copilot build answers from Bing results, directories (Clutch, G2), listicles and Reddit. Alpha Ahead is on none of them, and Bing Webmaster Tools is not set up.

### Results are not zero

These are real Search Console numbers from 6 Nov to 3 Dec:

| Metric | Value |
|---|---|
| Impressions (28 days) | 1,371 |
| Clicks (28 days) | 24 |
| Daily impressions, first week (16–22 Nov) | 3 to 31 |
| Daily impressions, last 3 days (1–3 Dec) | 150 to 190 (about 40x the first days) |
| Queries the site appeared for | 158 |
| Pages with impressions | 68 |
| US: impressions / clicks / avg position | 691 / 4 / 30.6 |
| Pakistan: impressions / clicks / avg position | 117 / 9 / 9.6 |
| UAE: impressions / clicks / avg position | 84 / 6 / 30.6 |

Almost every click so far is a brand search ("alpha ahead", 8 of 13 searches clicked). Non-brand terms are visible but sit too low to get clicks.

## 2. Coverage and data limitations

| Item | Status |
|---|---|
| Pages audited | 64 built HTML pages, the same files the deploy uploads (62 in the sitemap) |
| Search Console performance | Yes, 6 Nov to 3 Dec |
| Search Console URL Inspection | Yes, 20 key URLs |
| Live crawler access | Yes, from the GitHub Actions deploy logs (runs #58 to #64) |
| Live crawl from this session | No: the session's network proxy blocks the domain |
| Backlinks | Last data is the owner's Semrush export (Nov 2026); no refresh (paid credits exhausted, Common Crawl blocked) |
| Core Web Vitals (CrUX / PSI) | Not measured |
| GA4 | Not installed |
| AI assistant visibility test | Not run (needs paid credits or manual prompts) |

## 3. Weighted score breakdown

Performance (Core Web Vitals) could not be measured, so its 10% weight is spread across the six measured categories.

| Category | Weight | Score | Points | Takeaway |
|---|---|---|---|---|
| Technical SEO | 24.4 | 92 | 22.4 | All key pages indexed; Google's chosen URL matches ours; all crawlers get HTTP 200 |
| Content Quality | 25.6 | 58 | 14.8 | Good structure, but a 40-post burst and no first-hand proof |
| On-Page SEO | 22.2 | 86 | 19.1 | Titles, descriptions, H1s and canonicals clean on all 64 pages |
| Schema | 11.1 | 90 | 10.0 | Valid; Google reports PASS for rich results; profile links (`sameAs`) only cover social accounts |
| AI Search Readiness | 11.1 | 55 | 6.1 | robots.txt and llms.txt fine; no presence off the site |
| Images | 5.6 | 88 | 4.9 | Alt text and sizes set; real photos on recent posts |
| **Total** | 100 | | **77** | |

## 4. Keyword opportunities (from Search Console)

| Query | Avg position | Impressions | Page |
|---|---|---|---|
| accounting virtual assistant | 70.1 | 38 | /virtual-assistant-for-accountants |
| virtual assistant for startups | 50.0 | 23 | /virtual-assistant-for-startups |
| is cold calling illegal | 40.7 | 19 | /blog/is-cold-calling-illegal |
| virtual staff for accounting firms | 66.2 | 18 | /virtual-assistant-for-accountants |
| startup virtual assistant | 54.6 | 14 | /virtual-assistant-for-startups |
| virtual accounting assistant | 77.9 | 14 | /virtual-assistant-for-accountants |
| virtual assistant for accountants | 65.4 | 13 | /virtual-assistant-for-accountants |
| virtual assistant for solo lawyers | 38.1 | 12 | /blog/virtual-assistant-for-solo-lawyers |
| virtual assistant for entrepreneurs | 62.0 | 12 | /virtual-assistant-for-startups |
| virtual assistant | 38.4 | 11 | / |
| e-commerce appointment setter script | 19.4 | 8 | /blog/b2b-cold-calling-scripts |
| interview questions for virtual assistant | 61.9 | 8 | /blog/virtual-assistant-interview-questions |
| virtual assistant dubai | 63.5 | 6 | /virtual-assistant-dubai |
| cheap virtual startup assistant | 27.5 | 6 | /virtual-assistant-for-startups |
| executive assistant tasks list | 13.3 | 3 | /blog/executive-assistant-tasks |

Google already matches the right page to each query. The positions are low because of authority, not because of wrong targeting. The accountants and startups pages each have 100+ impressions, so they are the first pages that authority work will move.

## 5. AI search (GEO) readiness

| Check | Result |
|---|---|
| robots.txt for GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended | Allowed |
| Live HTTP status for those crawlers | 200 (deploy #64) |
| llms.txt / llms-full.txt | Live |
| Answer-first blocks and speakable schema | Yes |
| Bing index (feeds ChatGPT search and Copilot) | Unknown: Bing Webmaster Tools not set up |
| Third-party profiles (Clutch, G2, GoodFirms, Crunchbase, Google Business Profile, Trustpilot) | None |
| Listicles and "best agency" articles mentioning Alpha Ahead | None found |

AI engines repeat what other trusted sources say about a company. Until a few of those sources exist, AI visibility will stay near zero, however well the pages are written.

## 6. Category findings

### Technical (92)
- **Working:** all 20 inspected URLs are "Submitted and indexed" with fetch SUCCESSFUL. The homepage was last crawled 5 Dec. Legacy URLs 301, spam URLs return 410.
- **Low:** the host's "One moment, please..." bot challenge hit GitHub's servers in 1 of the last 23 deploys. Googlebot is unaffected. To be safe for AI crawlers, ask the host to allowlist verified bots.

### Content (58)
- **High:** the 40-post burst. Stop volume publishing; write 1–2 posts a week, only for queries already showing in Search Console.
- **High:** the money pages have no reviews, named results or team bios. The page-1 competitors (MyOutDesk, Stealth Agents, Belay, Wing) all show these.

### On-page (86)
- **Low:** /case-studies, /contact, /team and /sitemap are under 200 words. This is not a ranking rule; add real content when the owner has the facts.

### Schema (90)
- **Medium:** the schema's profile links (`sameAs`) only point to Facebook, Instagram and LinkedIn. Add Clutch, GoodFirms, Crunchbase and Google Business Profile once they exist.
- Google lists breadcrumb items as "Unnamed item". That is a Search Console label, not a bug: the JSON-LD has names.

### Images (88)
- The "first image lazy loaded" flags are false positives: that image is a below-the-fold logo strip.

### Backlinks
- **Critical:** about 2,200 referring domains, ~99% spam, with no disavow uploaded and no clean links. This is the main reason commercial pages sit at positions 45–80. `scripts/build-disavow.py` is ready and only needs the Semrush export.

## 7. What has already been done (so it is not repeated)

The CHANGELOG has C1 to C67:
- technical fixes, redirects, sitemap and schema
- landing pages, industry pages and 40+ guides
- llms.txt and answer blocks

None of the remaining blockers can be fixed in code. They all need accounts or facts that only the owner has.
