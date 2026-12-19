# AI Design Orchestrator — private fieldnotes

Static React + TypeScript reference site. No backend, model calls, external fonts, analytics or CMS. Not the agent prototype itself.

## Run

Use Node 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:5180. Both dev and production preview use dedicated port 5180, bind only to 127.0.0.1 and fail if the port is occupied. Itadly retains port 5173.

```sh
npm run build
npm run preview
```

## Edit

`content/overview.md`, `strategy.md`, `experience.md`, `roadmap.md` and `learnings.md` hold the editable page content. `content/decisions/*.md` holds dated decision records; accepted records and their status appear in Learnings. `content/research/` holds evidence and the session capture template. `src/content/project.ts` loads Markdown at build time; it contains no editorial page copy. `src/main.tsx` is the reading interface; `src/style.css` controls presentation. Navigation uses hashes, so static hosting needs no route rewrite. Update page dates deliberately when editing substantive content.

The 19 October PoC plan in the workspace is the primary source. Accessible conversation excerpts inform onboarding and rationale-map details. Unverified commercial possibilities, competitors and product architecture direction are marked accordingly. No research results or completed milestones are fabricated.

## Privacy and eventual Cloudflare Pages hosting

This version is local only and has not been deployed. Every page and all content are included in the static browser bundle. Hidden navigation, robots headers and noindex are not access control.

For Cloudflare Pages use build command `npm run build` and output directory `dist`. Before uploading private content, configure and verify Cloudflare Access for every reachable hostname, including the production pages.dev address, custom domains and preview deployments. Do not assume protection on a custom hostname protects pages.dev. Use a dummy build first and verify an unauthenticated visitor cannot retrieve HTML, JS or other assets. If complete coverage cannot be established, retain local-only use. Never put API keys in client files or VITE variables.

A future collaborator/public summary must have a separate build entry and explicit curated content allowlist. Do not import `src/content/project.ts` into that build; hiding private sections in the UI would still ship them. No shareable summary or public route is implemented in V1.

## Validation

`npm run build` checks TypeScript and builds the production bundle. Manual QA: visit all five sections, use the on-page anchors and next-page links, test mobile navigation and keyboard focus, and verify no horizontal overflow at narrow widths.

## Content workflow

Use JSON-quoted values in the `---` metadata block. Supported Markdown: `##` sections, `###` cards with optional `[tag]`, and blank-line-separated paragraphs. Inline Markdown, links, lists and raw HTML are deliberately not interpreted; write plain paragraphs. No CMS or runtime fetch is required.

Capture each session as **Decided / Unresolved / Next**. An accepted decision records date, scope, rationale, status, supersession, questions and next actions. Keep superseded records with `status: "superseded"` and name the replacement; Learnings retains the history with its status. Update Experience when a decision changes the current model. Its recurring-loop cards also generate the Overview diagram, so do not maintain a second loop there. Research notes do not override decisions.

The 27 October 2026 product-model decision supersedes both older loop formulations. The 11 November 2026 Design fundamentals decision updates the hierarchy to Workspace → Project → Design and retains the six-stage loop. This is a working model requiring wireframe validation, not a research finding.
