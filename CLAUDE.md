# Project rules

## Git
- Always commit and push directly to `main` (no feature branches, no pull requests).
- All commits must be authored as **devsynx**. Before committing, run:
  ```bash
  git config user.name "devsynx"
  git config user.email "devsynxoffical@users.noreply.github.com"
  ```
- Do not add `Co-Authored-By`, `Claude-Session` or any other AI attribution lines to commit messages.

## Deployment
- Every push to `main` auto-deploys via `.github/workflows/deploy.yml`
  (build → FTPS upload to `ftp.alphaaheadllc.com` → live-site check).
- After pushing, check the "Deploy to iHosting (FTP)" run in GitHub Actions is green.

## Reporting to the owner
- Every update must end with **Remaining** (what is still left) and **Next steps** (what the owner should do next, with exact URLs).
- Keep `seo-reports/STATUS.md` current (Done / Remaining / Owner next steps) whenever SEO work is done.

## Scope (owner, Dec 2026)
- The owner works on **on-page SEO only** for this site: titles, descriptions, headings, content, FAQs, internal links, images/alt, schema, technical page health.
- Do not plan, remind about or report off-page items (backlinks, directories, reviews, disavow, Google Business Profile) unless the owner asks.
