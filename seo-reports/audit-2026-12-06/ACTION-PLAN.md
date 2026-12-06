# Action plan from the 6 Dec 2026 audit

Every task below needs the owner's accounts or facts. The code side is done.

## Quick wins (days 1 to 7)

| # | Task | Priority | Surface | Effort | Verify | Leading indicator |
|---|---|---|---|---|---|---|
| 1 | **Disavow spam links.** Export referring domains from Semrush (Backlinks > Referring domains > Export CSV). Run `python3 scripts/build-disavow.py <export.csv>`. Upload the result at https://search.google.com/search-console/disavow-links | Critical | Off-site accounts | Low | Disavow tool shows the file uploaded | Commercial page positions improve in 2–6 weeks |
| 2 | **Bing Webmaster Tools.** Go to https://www.bing.com/webmasters and choose "Import from Google Search Console" | High | Off-site accounts | Low | Bing shows the sitemap with 62 URLs | Bing impressions; mentions in ChatGPT search and Copilot |
| 3 | **Google Business Profile.** Create it at https://business.google.com with the real office address and phone | High | Off-site accounts | Low | Profile verified | Brand panel appears in Google |
| 4 | **Clutch, GoodFirms, Crunchbase profiles.** The text is ready in `seo-reports/directory-kit.md`. Sites: https://clutch.co/get-listed , https://www.goodfirms.co/ , https://www.crunchbase.com/ | High | Off-site accounts | Medium | 3 live profiles; send me the URLs to add to the schema | First clean referring domains |
| 5 | **Pick the redirect target for the real-estate legality post.** It had 198 impressions at position 12.8 and now goes to the Zingo homepage. Options: (a) the matching Zingo article, if one exists (send me the URL); (b) our `/blog/is-cold-calling-illegal` | High | Codebase | Low | 301 points to a page that answers the question | Impressions return on the new target |

## Strategic investments (weeks 2 to 8)

| # | Task | Priority | Surface | Effort | Depends on | Verify |
|---|---|---|---|---|---|---|
| 6 | 3 to 5 real client reviews (Clutch or Google) plus written permission to quote them on the site | High | Off-site + codebase | Medium | Task 4 | Reviews visible on 4 money pages |
| 7 | 1 or 2 real results (for example "booked X meetings in Y weeks for an insurance agency"), owner-confirmed | High | Codebase | Low | Owner facts | Results shown on /appointment-setting and /cold-calling |
| 8 | 3 to 5 clean links: ask current clients and partners for a "Our VA partner" link; 2 guest posts on small-business or accounting blogs; pitch "best VA agency" listicles | High | Off-site | High | Tasks 4 and 6 | Clean referring domains reach 8 or more |
| 9 | Slow the blog down to 1–2 posts a week, only for queries already showing in Search Console | Medium | Codebase | Low | none | Posts per week |
| 10 | Strengthen /virtual-assistant-for-accountants and /virtual-assistant-for-startups. They already have 100+ impressions; add proof from tasks 6 and 7 | Medium | Codebase | Medium | Tasks 6 and 7 | Position moves from about 60 to under 30 |
| 11 | Ask the host to allowlist verified search and AI crawlers in the bot protection | Low | Hosting | Low | none | No bot challenge in deploy logs |

## 30-day recheck (5 Jan 2027)

- **Search Console, 28 days:** impressions vs 1,371 and clicks vs 24.
  - Success: 3,000+ impressions and 60+ clicks.
- **Positions:**
  - Accountants page vs 63.8; success is under 35.
  - Startups page vs 51.7; success is under 30.
- **Clean referring domains:** success is 8 or more.
- **Bing Webmaster:** indexed pages; success is 40 or more.
- **AI prompts to run by hand** in ChatGPT, Perplexity and Gemini:
  1. "virtual assistant agency for US small businesses"
  2. "appointment setting services for insurance agents"
  3. "B2B cold calling company that works US hours"
  4. "Alpha Ahead LLC virtual assistants reviews"

  Success: Alpha Ahead or its Clutch profile is named in at least one answer.
