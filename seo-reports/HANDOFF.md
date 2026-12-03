# Handoff: Alpha Ahead website + SEO (state on 3 Dec 2026)

Read this first, then `CLAUDE.md`, `seo-reports/STATUS.md`, `seo-reports/RUNBOOK.md` and `seo-reports/CHANGELOG.md` (latest rows C63 to C66).

## 1. Project basics
- Site: https://alphaaheadllc.com (Alpha Ahead LLC: virtual assistants, executive/personal assistants, cold calling, appointment setting, bookkeeping VA, data entry VA, lead generation for US and UAE businesses).
- Repo: https://github.com/devsynxoffical/alphaahead, local `D:\SEO\alphaahead\alphaahead`. React (Create React App) + TypeScript.
- Deploy: every push to `main` runs GitHub Actions "Deploy to iHosting (FTP)" (build, prerender with Playwright, FTPS upload, live-content check of title/description/H1/canonical). Check it is green after each push: https://github.com/devsynxoffical/alphaahead/actions
- The "Security Scan" workflow fails on every commit. This is a known old issue and not caused by recent work.

## 2. Rules (do not break)
- Commit and push straight to `main`, authored as `devsynx` / `devsynxoffical@users.noreply.github.com`. No AI attribution lines in commits.
- Show the owner a draft or preview first; go live only after the owner approves.
- Content rules (RUNBOOK section 0f):
  - Sourced facts only. No prices, results, team size or contracts the owner has not confirmed (section 0e).
  - No em dashes. Exactly 3 FAQs per post.
  - metaTitle 60 characters or less, metaDescription 155 or less, one H1.
  - Link every new post from 1-2 related, already-indexed pages, and add it to `public/llms.txt`.
  - Log a C-row in `seo-reports/CHANGELOG.md` and update `seo-reports/STATUS.md`.
- Never target real estate (handled by Zingo Assist) or medical topics (Alpha Medi Assist is a separate project, do not touch it).
- Keep LF line endings in `src/content/*.ts`. Writing with Python on Windows converts to CRLF and creates a huge diff. Use `newline=''`.
- The owner writes in Roman Urdu. Reply in simple Roman Urdu, and end every update with **Remaining** and **Next steps** (exact URLs).

## 3. Key files
| What | Where |
|---|---|
| Blog posts (Article type in `src/content/types.ts`) | `src/content/blogPart1.ts`, `src/content/blogPart2.ts` (newest at top of Part 2) |
| Rich landing pages (/business-assistant, /appointment-setting, /bookkeeping-virtual-assistant, /data-entry-virtual-assistant, /hire-virtual-assistant-pakistan) | data `src/content/richLandings.ts`, template `src/pages/RichLandingPage.tsx` |
| /virtual-assistant page | `src/pages/VirtualAssistantDetails.tsx` |
| /personal-assistant page | `src/pages/PersonalAssistantDetails.tsx` |
| Shared CSS for redesigned service pages | `src/components/seo/VaShowcase.css` (classes `vah`, `vad`, `vab`, `vaw`, `vac`, `vah3`) |
| Page titles/descriptions | `src/seo/pageMeta.ts`; FAQs per page `src/seo/faqs.ts` |
| Blog post images | `public/blog/<slug>.webp` (1800x880) |
| Service page images | `public/services-va/`, `public/services-pa/`, `public/services-ba/` |
| Apache rules | `public/.htaccess` |

## 4. Work done on 3 Dec 2026 (all live, deploys green)
| Change | Commit | What |
|---|---|---|
| C63 | 85db069 | New post `/blog/signs-you-need-a-virtual-assistant` with its own designed image; linked from /virtual-assistant (SmallBusinessSection) and a /virtual-assistant FAQ |
| C64 | a5b7d24 | `/virtual-assistant` redesign: hero with workspace image, "A day with your VA" image section, benefits band, 6 "who we help" link cards, CTA. Old text-only cards removed |
| C65 | 5208426 | (1) `/personal-assistant` redesign in the same style: planner hero image, 3 "what they handle" cards, "a week with your PA" image, benefits, who-can-benefit cards, CTA. (2) `/business-assistant` gets its own solution image (`/services-ba/executive-assistant-day.webp`) instead of the shared `/about-team.webp`. (3) New post `/blog/virtual-assistant-weekly-report-template` (queue item), linked from /virtual-assistant "A day" section and llms.txt |
| C66 | 4d7b192 | Real human photos (free Unsplash License) in 5 post images: b2b-cold-calling-scripts, is-cold-calling-illegal (shirt logo removed), onboard-virtual-assistant-7-days, virtual-assistant-weekly-report-template, executive-assistant-tasks. Unsplash IDs are in CHANGELOG C66 |

Earlier in the day, an OpenSEO / Search Console MCP connection was tried and then removed at the owner's request. Do not set it up again unless asked.

## 5. Pending: Search Console indexing (owner does this by hand, about 10 URLs per day)
Owner steps: https://search.google.com/search-console, then URL Inspection, paste the URL, then **Request indexing**.
1. Request first (new on 3 Dec):
   - https://alphaaheadllc.com/blog/virtual-assistant-weekly-report-template
   - https://alphaaheadllc.com/personal-assistant
2. Then these 9 posts:
   - https://alphaaheadllc.com/blog/hire-virtual-assistant-from-pakistan-safely
   - https://alphaaheadllc.com/blog/virtual-assistant-for-solo-lawyers
   - https://alphaaheadllc.com/blog/appointment-setter-kpis
   - https://alphaaheadllc.com/blog/cold-calling-vs-cold-email
   - https://alphaaheadllc.com/blog/executive-assistant-vs-personal-assistant
   - https://alphaaheadllc.com/blog/virtual-assistant-vs-freelancer-vs-employee
   - https://alphaaheadllc.com/blog/how-many-hours-virtual-assistant
   - https://alphaaheadllc.com/blog/virtual-assistant-sop-template
   - https://alphaaheadllc.com/blog/virtual-assistant-interview-questions
3. Then the 3 updated pages:
   - https://alphaaheadllc.com/cold-calling
   - https://alphaaheadllc.com/bookkeeping-virtual-assistant
   - https://alphaaheadllc.com/virtual-assistant
4. Also (one time each):
   - Search Console > Sitemaps: resubmit `sitemap.xml`.
   - Bing Webmaster Tools: import from Search Console.

Already requested: /blog/signs-you-need-a-virtual-assistant (3 Dec), plus the list marked "Done 30 Nov" in STATUS.md.

## 6. Next plan (in this order, each needs owner approval before going live)
1. **Real-photo images for older posts, 5 per batch.** 17 posts still share stock images (`/teamwork.webp`, `/Services/Virtual Assistant.jpg`, `/aheadteam.jpg`, `/finicialservice.jpeg`, `/Services/Lead Gen.jpg`, `/Coldcalling.png`, `/about-team.webp`).
   - Suggested first batch: virtual-assistant-cost (still a designed graphic, no free photo found yet), pakistan-vs-philippines-virtual-assistant, hiring-virtual-assistant-dubai, appointment-setter-vs-sdr, bookkeeping-virtual-assistant-checklist.
   - Use only "Free Photo on Unsplash" (not Unsplash+). Avoid visible brand logos. Record photo IDs in CHANGELOG.
   - The facts on the image card must come from the post itself.
2. **Unique images for the other rich landing pages:** /appointment-setting, /bookkeeping-virtual-assistant, /data-entry-virtual-assistant, /hire-virtual-assistant-pakistan. Replace `solution.image`, which is still the shared `/about-team.webp` or `/aheadteam.jpg`, and later the audience card images.
3. **Redesign the remaining old inline-style service pages** in the VaShowcase style: `/cold-calling` (`ColdCallingDetails.tsx`), `/lead-generation` (`LeadGenerationDetails.tsx`). Keep the H1 keyword, page meta and FAQs.
4. **Daily blog post from the queue** (RUNBOOK section 0f, 18 topics left). Next good picks:
   - "How to measure a virtual assistant's performance"
   - "CRM hygiene checklist for small teams"
   - "How to delegate email to a virtual assistant safely"

   Skip "VA cost in Dubai" unless the owner gives prices.
5. **Around 14 Dec:** compare Search Console impressions with the baseline of 712 (10-30 Nov) and tune titles of pages with impressions but low CTR.
6. **Off-page (owner):**
   - Clutch profile is waiting for approval; then add its URL to Organization `sameAs`.
   - Then Crunchbase, LinkedIn, GoodFirms (kit: `seo-reports/directory-kit.md`).

## 7. How images are made (`seo-reports/image-tools/`)
- Images are HTML/CSS designs, screenshotted with headless Chrome and converted to WebP with Python Pillow. Run: `bash seo-reports/image-tools/render.sh <name> <width> <height> [t]`.
- `gen_photo.py` builds the real-photo post template: photo on the right, title on the left, small fact card. Add a post to `POSTS`, put the photo in `photos/`, then run `python gen_photo.py` and `bash render.sh p_<slug> 1800 880`. Copy `p_<slug>.webp` to `public/blog/<slug>.webp`.
- `gen_blog.py` and `gen_report.py` build the older designed (no photo) post template.
- `templates/` holds the service page image designs (va_hero, va_day, pa_hero, pa_week, ba_exec, hero = signs post). Copy one into `image-tools/` before rendering it.
- Unsplash download that works: `https://unsplash.com/photos/<id>/download?force=true&w=1600` (retry, the network is flaky). Keep downloaded files in their own folder.
- Headless screenshots of the live or local site come out blank. Ask the owner to check pages visually on desktop and phone.
