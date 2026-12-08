// Copies the prompt (everything below the first --- line of prompt/vibe-gaming.md) into the
// <!-- prompt:start --> … <!-- prompt:end --> block of each README and of the skill, and sets the
// Codex plugin version to the prompt version (Codex caches an installed plugin by version).
//   node scripts/sync-prompt.mjs          rewrite them
//   node scripts/sync-prompt.mjs --check  exit 1 if one is out of date
import { readFileSync, writeFileSync } from 'node:fs';

const TARGETS = [
  'README.md',
  'README.zh-CN.md',
  'README.ja.md',
  'README.vi.md',
  'plugin/skills/vibe-gaming/SKILL.md',
];
const source = readFileSync('prompt/vibe-gaming.md', 'utf8');
const body = source.slice(source.indexOf('\n---\n') + 5).trim();
const block = `<!-- prompt:start -->\n\`\`\`text\n${body}\n\`\`\`\n<!-- prompt:end -->`;
const check = process.argv.includes('--check');

let stale = 0;
for (const file of TARGETS) {
  const text = readFileSync(file, 'utf8');
  const start = text.split('<!-- prompt:start -->').length - 1;
  const end = text.split('<!-- prompt:end -->').length - 1;
  if (start !== 1 || end !== 1 || text.indexOf('<!-- prompt:end -->') < text.indexOf('<!-- prompt:start -->')) {
    throw new Error(`${file} needs exactly one <!-- prompt:start --> followed by one <!-- prompt:end -->`);
  }
  const next = text.replace(/<!-- prompt:start -->[\s\S]*?<!-- prompt:end -->/, () => block);
  if (next === text) continue;
  if (check) { console.error(`${file}: prompt is out of date, run node scripts/sync-prompt.mjs`); stale++; }
  else { writeFileSync(file, next); console.log(`${file}: updated`); }
}
const CODEX_MANIFEST = 'plugin/.codex-plugin/plugin.json';
const promptVersion = source.match(/^Version (\d+\.\d+) /m)?.[1];
if (!promptVersion) throw new Error('prompt/vibe-gaming.md needs a "Version X.Y ·" line');
const manifest = readFileSync(CODEX_MANIFEST, 'utf8');
const nextManifest = manifest.replace(/"version": "[^"]*"/, `"version": "${promptVersion}.0"`);
if (nextManifest !== manifest) {
  if (check) { console.error(`${CODEX_MANIFEST}: version is not ${promptVersion}.0, run node scripts/sync-prompt.mjs`); stale++; }
  else { writeFileSync(CODEX_MANIFEST, nextManifest); console.log(`${CODEX_MANIFEST}: updated`); }
}
process.exit(stale ? 1 : 0);
