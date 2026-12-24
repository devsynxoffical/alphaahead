# SEO status: what is done, what is remaining, what to do next

Updated: 24 Dec 2026 (on-page re-audit: 72 indexable pages clean; 1 meta description shortened). Previous: 17 Dec 2026 (C83: Step 5 low-CTR title tuning from 17 Dec GSC export: 3.61K impr, 43 clicks, 1.2% CTR, pos 23; earlier C63-C82). Every SEO run and every update to the owner must refresh this file.

## Audit 6 Dec 2026 (claude-seo v2.7.1): why results are low
- Report: seo-reports/audit-2026-12-06/ (FULL-AUDIT-REPORT.md, ACTION-PLAN.md, PDF). Health score 77/100.
- Not a technical problem: all key pages indexed, crawlers get 200, on-page clean.
- Causes: (1) no clean authority, ~2,200 spam referring domains and no disavow; money pages at position 45-80;
  (2) site visible in Google only since 16 Nov; (3) 40 posts in 18 days during two core updates;
  (4) best URL (real estate legality post, 198 impressions, pos 12.8) redirected to the Zingo homepage. FIXED 6 Dec (C78): now 301 to /blog/is-cold-calling-illegal.
- GSC 6 Nov-3 Dec: 1,371 impressions, 24 clicks, daily impressions 4 -> 182.

## Done
- 10 Dec: GA4 installed sitewide (G-H86JC7223X, property 568991177, C82). Lead, call, email and WhatsApp clicks are now sent as GA4 events
- Technical SEO: speed, images, mobile, redirects, sitemap, schema, live deploy checks
- Landing pages 30 Nov: /cold-calling rewritten as B2B with compliance box; /virtual-assistant small-business section; bookkeeping VA vs CPA + security sections
- On-page: homepage, 10 service pages, 5 industry pages + hub, About, Services, executive VA page (priority)
- Content: 25 blog posts + free VA cost calculator (56 indexable pages). 3 Dec: /blog/virtual-assistant-weekly-report-template (C65). 3 Dec: /blog/signs-you-need-a-virtual-assistant with its own designed image (C63)
- AEO/GEO: Organization/Service/FAQ schema, llms.txt, llms-full.txt
- Keyword research, competitor analysis, directory listing kit (seo-reports/directory-kit.md)

## Scope
- Owner works on ON-PAGE SEO ONLY (Dec 2026). Off-page sections below are parked; do not remind the owner about them.

## Automation
- PAUSED by the owner on 30 Nov 2026: 12-hour monitor, daily post, 7 Dec and 4 Jan runs are all disabled. Nothing runs automatically until the owner asks to resume.

## Remaining (paused, was automatic)
- Daily post: ALL actionable topics in RUNBOOK section 0f queue are published (C81). Only "Virtual assistant cost in Dubai" remains skipped until owner provides pricing.
- Ranking tuning from GSC data, twice a day (needs 3 to 8 weeks of data)

## Off-page (owner has company email since 1 Dec)
- Clutch: profile completed 3 Dec (info, locations, service lines, social, industries, team, portfolio, review invites); waiting for approval (7-10 business days), then add profile URL to Organization sameAs
- In progress: Crunchbase. Then: LinkedIn refresh, GoodFirms, DesignRush, Trustpilot, Outsource Accelerator, TechBehemoths (kit: seo-reports/directory-kit.md)

## Design note (3 Dec)
- /virtual-assistant (C64) and /personal-assistant (C65) redesigned with unique images. /business-assistant has its own solution image (C65). Other rich landings (appointment-setting, bookkeeping, data-entry, hire-pakistan) still share /about-team.webp and /aheadteam.jpg.
- All 24 blog posts (C63–C70), all 5 rich service landing pages (C65, C71), and /virtual-assistant (C64), /personal-assistant (C65), /cold-calling & /lead-generation (C73) now have unique images and modern VaShowcase/rich layouts. Next (Section 6 step 4): daily blog post from the queue (18 topics left).

## Remaining (blocked, needs management facts)
- Reviews from clients, case studies with results, pricing, GA4

## Owner: next steps
0. GA4 (10 Dec): open https://analytics.google.com/ > Reports > Realtime and visit the site to see yourself. Then Admin > Events: mark `generate_lead` as a key event (it appears after the first form send). Admin > Product links > Search Console links: link alphaaheadllc.com
1. Search Console > Sitemaps: submit `sitemap.xml` again (one time, no daily limit)
2. Bing Webmaster Tools: import from Search Console, submit the new URLs (one time)
3. Request indexing (max 10 per day). Done 30 Nov: /business-assistant, /virtual-assistant, /virtual-assistant-cost-calculator,
   /virtual-assistant-for-accountants, /blog/bookkeeping-virtual-assistant-vs-accountant, /blog/give-virtual-assistant-secure-access
   (earlier: /services, /industries, /about, /blog/startup-virtual-assistant-tasks, /data-entry-virtual-assistant, /blog/b2b-cold-calling-scripts).
   New 3 Dec: /blog/signs-you-need-a-virtual-assistant (done 3 Dec), /blog/virtual-assistant-weekly-report-template and /personal-assistant (request next).
   Still to do (9, then the 3 updated landing pages /cold-calling, /bookkeeping-virtual-assistant, /virtual-assistant):
   - /blog/hire-virtual-assistant-from-pakistan-safely, /blog/virtual-assistant-for-solo-lawyers, /blog/appointment-setter-kpis,
     /blog/cold-calling-vs-cold-email, /blog/executive-assistant-vs-personal-assistant, /blog/virtual-assistant-vs-freelancer-vs-employee,
     /blog/how-many-hours-virtual-assistant, /blog/virtual-assistant-sop-template, /blog/virtual-assistant-interview-questions
4. Daily after that: do the "Owner action" list at the bottom of the newest report in seo-reports/
5. Check-in around 14 Dec: compare Search Console impressions with 712 (10-30 Nov; record day 116 on 29 Nov). /about indexed 30 Nov.
