// Content keys for static files on GitHub Pages (no custom Jekyll plugin).
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

const versions = {};
for (const folder of ['assets/css', 'assets/js']) {
  for (const entry of readdirSync(folder, {recursive: true}).sort()) {
    if (!/\.(css|js)$/.test(entry)) continue;
    const path = folder + '/' + entry.replaceAll('\\', '/');
    versions['/' + path] = createHash('sha256').update(readFileSync(path)).digest('hex').slice(0, 12);
  }
}
writeFileSync('_data/asset_versions.json', JSON.stringify(versions, null, 2) + '\n');
