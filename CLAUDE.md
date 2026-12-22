# Padel4yu website

The website of **Padel4yu**, Greenset's padel court partner in Croatia, Serbia, Bosnia and Herzegovina, Kosovo, Montenegro, North Macedonia and Slovenia. This repo belongs to Padel4yu. It holds the site and the agents that help the team keep building it. Any agent (Claude or another) working here reads this file first.

## What the site must do

Win qualified project requests from clubs, hotels and resorts, municipalities and federations, and private owners. Show Greenset quality with Padel4yu as the local partner who takes a project from the first idea to a court ready to play. Look premium: real projects in real places, film and strong photos, a calm design.

## Facts come from the company repo

Padel4yu's facts, claims, voice and brand rules live in the private repo [Padel4yu-com/company](https://github.com/Padel4yu-com/company). Clone it next to this one (`../company`) and read `facts/`, `facts/claims.md` and `voice/` before writing anything. This repo is public: never copy anything into it that the company repo keeps private.

## Rules for every agent

1. **Facts only from the company repo** (`../company/facts/`), which takes them from Padel4yu and Greenset. Never invent numbers, product data, warranties, prices or customer names. Anything not yet confirmed goes in a project's `confirm:` list and shows as "to confirm" in previews.
2. **No unproven superlatives.** Never "number one", "biggest in the Balkans", "leading manufacturer". Say what was built, where and for whom.
3. **Greenset is a partner with its own rules.** Use only approved Greenset logos and wording. Padel4yu is the sender; Greenset is the maker.
4. **Every language is written, not machine-translated** (`../company/voice/`). English is the source. Croatian, Serbian, Slovenian and the others are written for their market and checked by a native speaker at Padel4yu before they go live.
5. **Nothing goes live without a person's yes.** Work on a branch, open a pull request with what changed and a preview, and wait for approval from Padel4yu.
6. **Never commit a secret** (passwords, API keys, tokens). Keys live in GitHub and Cloudflare settings.
7. **Keep the template whole.** New pages use the existing layout and components; a change to the header, footer or styles is made once, in the shared file.

## How it's built

- [Astro](https://astro.build). `npm install`, then `npm run dev` to work locally, `npm run build` to check.
- `src/pages/`: pages. English at the root; other languages under `/hr/`, `/sr/`, `/sl/` and so on.
- `src/content/projects/`: one file per project case (name, place, country, segment, courts, models, photos, facts to confirm).
- `src/assets/projects/<project>/`: that project's photos, numbered 1, 2, 3... in the order to show them. Max 2400 px wide; the build makes the smaller sizes.
- `src/assets/products/`: Greenset court renders per model.
- `src/layouts/Base.astro`: header, footer, shared styles.

## Publishing

Every push to `main` publishes a preview to GitHub Pages (`.github/workflows/deploy.yml`). The preview is hidden from search (`noindex`). At launch the site moves to Padel4yu's own Cloudflare on padel4yu.com, with redirects from every old address.

## The agents

In `.claude/agents/`. Ask for one by name, or describe the job and the right one picks it up.

| Agent | Use it to |
|---|---|
| `site-builder` | Add or change pages and sections. Start here. |
| `content-editor` | Add a project, product, quote or article from the text and photos you send. |
| `localiser` | Write a page in Croatian, Serbian, Slovenian or another language. |
| `seo` | Titles, descriptions, keywords per country, the monthly search report. |
| `fact-checker` | Check a page against the approved facts before it goes live. |
