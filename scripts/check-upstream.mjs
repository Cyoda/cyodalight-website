#!/usr/bin/env node
/**
 * Compares src/data/upstream.json (the versions this site was verified
 * against) with the latest upstream releases, and checks that every workflow
 * JSON under src/data declares the recorded workflow schema version.
 *
 * Exit code 0: everything matches. Exit code 1: drift found (see output).
 * Uses the public GitHub and npm APIs; set GITHUB_TOKEN to avoid rate limits.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const upstream = JSON.parse(readFileSync(join(root, 'src/data/upstream.json'), 'utf8'));

const ghHeaders = { Accept: 'application/vnd.github+json', 'User-Agent': 'cyodalight-website-check' };
if (process.env.GITHUB_TOKEN) ghHeaders.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

async function latestGithubRelease(repo) {
  const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, { headers: ghHeaders });
  if (!res.ok) throw new Error(`GitHub ${repo}: HTTP ${res.status}`);
  return (await res.json()).tag_name.replace(/^v/, '');
}

async function latestNpm(pkg) {
  const res = await fetch(`https://registry.npmjs.org/${pkg.replace('/', '%2f')}/latest`);
  if (!res.ok) throw new Error(`npm ${pkg}: HTTP ${res.status}`);
  return (await res.json()).version;
}

let drift = false;
const report = (name, pinned, latest) => {
  const ok = pinned === latest;
  if (!ok) drift = true;
  console.log(`${ok ? 'ok   ' : 'DRIFT'}  ${name.padEnd(26)} site ${pinned.padEnd(8)} latest ${latest}`);
};

for (const [name, entry] of Object.entries(upstream)) {
  if (typeof entry !== 'object' || !entry.version) continue;
  try {
    const latest = entry.repo ? await latestGithubRelease(entry.repo) : await latestNpm(entry.npm);
    report(entry.repo ?? entry.npm, entry.version, latest);
  } catch (err) {
    drift = true;
    console.log(`ERROR  ${name}: ${err.message}`);
  }
}

// Every workflow JSON the site renders or links must use the recorded schema version.
const schema = upstream.cyodaGo.workflowSchemaVersion;
const dataDir = join(root, 'src/data');
for (const file of readdirSync(dataDir).filter((f) => f.endsWith('workflow.json'))) {
  const doc = JSON.parse(readFileSync(join(dataDir, file), 'utf8'));
  for (const wf of doc.workflows ?? []) {
    if (wf.version !== schema) {
      drift = true;
      console.log(`DRIFT  src/data/${file}: workflow "${wf.name}" has version "${wf.version}", expected "${schema}"`);
    }
  }
}

console.log(drift ? '\nUpstream drift found: re-verify the affected site content, then update src/data/upstream.json.' : '\nSite matches the latest upstream releases.');
process.exit(drift ? 1 : 0);
