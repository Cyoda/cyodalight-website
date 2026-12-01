# cyoda.dev: the Cyoda developer website

Source for [cyoda.dev](https://cyoda.dev), the landing site for **Cyoda**, an
open-source entity database management system (EDBMS) and workflow runtime
([`Cyoda/cyoda-go`](https://github.com/Cyoda/cyoda-go), Apache 2.0).

The site is a short onramp, not the documentation. It explains what Cyoda is,
shows the shortest working path from install to a first entity moving through
its workflow, shows how to use Cyoda with AI coding agents (the
[`cyoda-skills`](https://github.com/Cyoda/cyoda-skills) plugin), and presents
the Cyoda Developer Console desktop app. Full explanations live on
[docs.cyoda.net](https://docs.cyoda.net), and the site links there.

**Content verified against cyoda-go v0.9.1.** See
[Keeping the site in sync](#keeping-the-site-in-sync).

## Pages

| Route          | Source                       | What it covers                                                                                   |
| -------------- | ---------------------------- | ------------------------------------------------------------------------------------------------ |
| `/`            | `src/pages/index.astro`      | Hero and install, what Cyoda is, capabilities, quickstart, AI-agent setup, growth path, FAQ      |
| `/dev-console` | `src/pages/dev-console.astro` | Cyoda Developer Console: install, downloads, the model-editor MCP server                         |
| `/llms.txt`, `/llms-full.txt` | `public/`     | Plain-text versions of the site for LLMs; keep them in step with the pages                       |

## Stack

[Astro](https://astro.build) 6 static site with a few React islands. The
workflow graphs are rendered by
[`@cyoda/workflow-viewer`](https://www.npmjs.com/package/@cyoda/workflow-viewer)
from the JSON files in `src/data/*workflow.json`. Deployed to GitHub Pages on
every push to `main` (`.github/workflows/deploy-pages.yml`).

```text
src/
  pages/        routes (index, dev-console)
  components/   Astro sections + React workflow viewers
  data/         all copy and facts: install commands, FAQ, features, agent tabs,
                workflow JSON, upstream.json (verified versions)
  styles/       main.css
public/         static assets, llms.txt, llms-full.txt
scripts/        verify-dev-console.mjs, check-upstream.mjs
docs/           specs, audits and plans behind the current site
```

Most content edits happen in `src/data/`, not in the components.

## Commands

Requires Node 22.12+.

| Command                      | Action                                                              |
| ---------------------------- | ------------------------------------------------------------------- |
| `npm install`                | Install dependencies                                                |
| `npm run dev`                | Dev server at `localhost:4321`                                      |
| `npm run build`              | Build the static site to `dist/`                                    |
| `npm run preview`            | Serve the built site                                                |
| `npm run verify:dev-console` | Check the built Developer Console page (run after `build`)          |
| `npm run check:upstream`     | Compare the verified versions with the latest upstream releases     |

## Keeping the site in sync

`src/data/upstream.json` records the upstream releases the site's content was
last verified against: cyoda-go (and the workflow schema version it accepts),
the cyoda-skills plugin, the Developer Console and the model-editor MCP
package. The footer and `llms*.txt` show the cyoda-go version.

```bash
npm run check:upstream   # exit 1 = something upstream moved on
```

The check also fails when a workflow JSON in `src/data/` declares a schema
version other than the recorded one. Set `GITHUB_TOKEN` (for example
`GITHUB_TOKEN=$(gh auth token)`) if you hit GitHub's anonymous rate limit.

When it reports drift:

1. Read the upstream changelog between the recorded and the latest version
   (cyoda-go: `CHANGELOG.md`; the GitHub release notes are empty).
2. Re-verify every factual claim the site makes about that component: install
   commands, API calls, defaults, skill names, version numbers. The cyoda-go
   sources of truth are `api/openapi.yaml`, `cmd/cyoda/help/content/` and the
   docs page [Install and first entity](https://docs.cyoda.net/getting-started/install-and-first-entity/).
   For cyoda-go, run the homepage quickstart (`firstEntityCommands` in
   `src/data/install.ts`) against the released binary.
3. Update the content, `public/llms-full.txt` and `public/llms.txt`, then the
   version in `upstream.json`.

Only bump a version in `upstream.json` after the content has been checked
against that release.

## License

Apache 2.0, see [LICENSE](LICENSE). © 2026 Cyoda Ltd.
