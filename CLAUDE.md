# CLAUDE.md

Astro static site for cyoda.dev, the landing page for Cyoda (cyoda-go, an
open-source EDBMS and workflow runtime). See README.md for structure and commands.

## Rules

- **Every claim must be true for the release in `src/data/upstream.json`.**
  This site has shipped invented facts before (gRPC-first API, nonexistent
  client libraries, dead URLs, skills that didn't exist). Verify against
  upstream sources before writing a claim; never write one from memory.
- **Sources of truth** (read them with `gh`; sibling checkouts under `~/dev` are
  usually not readable from this sandbox):
  - cyoda-go: `gh api -H "Accept: application/vnd.github.raw" "repos/Cyoda/cyoda-go/contents/<path>?ref=v<version>"`
    for `CHANGELOG.md`, `api/openapi.yaml`, `cmd/cyoda/help/content/*.md` and `README.md`.
    The release binary (`gh release download`) is the best check: run it in the
    scratchpad with `CYODA_STORAGE_BACKEND=memory` and non-default ports.
  - Docs: `Cyoda/cyoda-docs` → `src/content/docs/` (docs.cyoda.net).
  - Skills: `Cyoda/cyoda-skills` → `cyoda/skills/*/SKILL.md` and `README.md`.
  - Developer Console: `Cyoda/cyoda-dev-console` releases; npm `@cyoda/*` packages.
- **Content lives in `src/data/`**. When you change copy or commands, also update
  `public/llms-full.txt` (and `public/llms.txt` if it's affected); nothing
  generates them.
- **Workflow JSON** (`src/data/*workflow.json`): `version` is the workflow
  *schema* version (`MAJOR.MINOR`, currently the `workflowSchemaVersion` in
  `upstream.json`), not the model version. Each transition needs an explicit
  `manual`.
- **Version tracking**: `npm run check:upstream` reports drift. Bump a version in
  `upstream.json` only after re-verifying the site against that release (see
  README "Keeping the site in sync").
- Terms: say "REST API" for apps and "gRPC for external compute processors".
  Java and Python are "client example/template projects", never "client
  libraries". The canonical domain is `cyoda.dev`. Cyoda Cloud isn't mentioned
  on the site.

## Verify before claiming done

```bash
npm run build && npm run verify:dev-console && npm run check:upstream
```

For visual changes, run `npm run preview` and look at the page in a browser.
