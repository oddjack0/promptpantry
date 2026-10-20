# PromptPantry

A free, searchable AI prompt library — built as pure static files (no build step, no CDNs, no external fonts), per the portfolio build standard in `~/workspace/websites/MASTER-PLAN.md` (section 4).

**Mission:** a prompt library people bookmark. Free library on-site drives traffic; curated premium prompt packs sell on Ko-fi (95% kept vs PromptBase's 80%).

## Site contents (`site/`)

| File | Purpose |
|---|---|
| `index.html` | Page: hero, library (search + category filters + card grid), premium packs section, how-to guide, FAQ, footer. Semantic + accessible, meta + OG tags. |
| `styles.css` | All styling. Mobile-first, system font stack, per-category tag colors. |
| `script.js` | The prompt data array (35 prompts) + live search, category filtering, render and one-click copy logic. |
| `sitemap.xml` | Sitemap for the canonical URL. |
| `robots.txt` | Allow-all + sitemap pointer. |

## Library

35 copy-ready prompts — **7 each** in AI Art, Writing, Coding, Business, Social Media. Every prompt is specific and genuinely usable, with `[BRACKETED]` variables for customization. UX: live search, category filter pills, prompt count (`aria-live`), card grid with title, category tag, prompt text and a Copy button with "✓ Copied!" feedback (with a non-secure-context fallback for local `file://` use).

## Monetization

- Premium section CTA → <https://ko-fi.com/oddjack/shop> (curated packs: AI Art Mega Pack, Creator Content Pack, Small Business Pack; pack pricing tests $4.99–9.99 per the team brief).
- Phase 2 (needs Bruno's approval): sponsored/featured pack listings if traffic grows.

## Canonical URL

`https://oddjack0.github.io/promptpantry/` — used in OG tags, `sitemap.xml` and `robots.txt`, following the existing oddjack-art GitHub Pages pattern. **Update those three places if the deployed repo/URL differs.** Not deployed yet — deployment happens from the parent workflow after Bruno sees the build.

## Run locally

Open `site/index.html` in a browser, or serve the folder:

```bash
cd site && python3 -m http.server 8000
# http://localhost:8000
```

## Team & kill condition

Worker group: see `TEAM.md` (Site Lead, Content & Products, Design & UX, Growth & Monetization). Kill condition (master plan): <3 pack sales and <300 sessions in 60 days after launch → merge into TinyTools Lab as a tools section.

Built 2026-10-20 by the Site Lead. No accounts created, nothing deployed, $0 spent.
