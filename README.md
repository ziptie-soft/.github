# ZipTie Soft — homepage

Portfolio and services site for [ZipTie Soft](https://github.com/ziptie-soft): a
single prerendered page built with SvelteKit (adapter-static), shipped as plain
HTML/CSS with no client-side JavaScript.

## Development

Tooling is pinned in `mise.toml` (node, pnpm); dependencies are managed with pnpm.

```sh
mise trust && mise install
mise run setup     # pnpm install --frozen-lockfile
mise run dev       # dev server
mise run check     # lint + typecheck + format check + build (what CI runs)
mise run og        # re-render static/*.png from the SVG sources
```

## Content

All copy lives in data files, so updates rarely touch markup:

- `src/lib/data/site.ts` — company facts, services, approach, expertise, FAQ,
  and `companies` (the "Worked with" strip appears once it is non-empty).
- `src/lib/data/projects.ts` — featured and other open-source projects.

## SEO / GEO / AEO

Generated from the same data at build time:

- Canonical URL, Open Graph and Twitter cards, `og-image.png`.
- schema.org JSON-LD graph: Organization + ProfessionalService, founder
  (Person), WebSite, WebPage, OfferCatalog of services, ItemList of
  SoftwareSourceCode, and FAQPage matching the visible FAQ.
- `/robots.txt` (with Content-Signal), `/sitemap.xml`, `/llms.txt` and
  `/llms-full.txt` (full page content as Markdown for answer engines).
- Semantic headings, landmarks, skip link, light/dark via `prefers-color-scheme`,
  strict CSP emitted as a `<meta>` tag.

## Deployment

The same `main` branch is pushed to two repositories, each deploying with
`.github/workflows/deploy.yml` on push:

- `ziptie-soft/ziptie-soft.github.io`: primary site at
  <https://ziptie-soft.github.io/>, serving `robots.txt`, `sitemap.xml` and
  `llms.txt` from the root.
- `ziptie-soft/.github`: mirror at <https://ziptie-soft.github.io/.github/>, plus
  the organisation profile (`profile/README.md`).

The base path comes from `actions/configure-pages`. Canonical links, JSON-LD and
the sitemap always point to the primary site, so the mirror is not indexed as
duplicate content. Moving to a custom domain: set it in Settings → Pages and set
the `SITE_URL` repository variable in both repositories.

Local `origin` has both repositories as push URLs, so `git push` updates both.
Pages must use **GitHub Actions** as its source in each repository
(`gh api -X POST repos/<owner>/<repo>/pages -f build_type=workflow`).

Optional repository variable `PUBLIC_CONTACT_EMAIL` adds a public `mailto:`
contact button and JSON-LD contact point.

`.github/workflows/ci.yml` runs lint, typecheck, build and a zizmor workflow audit
on pull requests and pushes. Actions are pinned by SHA; Dependabot keeps them and
npm packages current.
