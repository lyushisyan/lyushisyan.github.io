import { writeFile } from 'node:fs/promises';

async function get(path) {
  const headers = { Accept: 'application/vnd.github+json' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = 'Bearer ' + process.env.GITHUB_TOKEN;
  const response = await fetch('https://api.github.com' + path, {
    headers, signal: AbortSignal.timeout(15000)
  });
  if (!response.ok) throw new Error(path + ' returned ' + response.status);
  return response.json();
}

const stats = {};
for (const name of ['NEP-kappa', 'PhonoMC']) {
  const base = '/repos/lyushisyan/' + name;
  const [repo, release] = await Promise.all([get(base), get(base + '/releases/latest')]);
  if (![repo.stargazers_count, repo.forks_count].every(Number.isInteger) ||
      !release.tag_name || !release.published_at) throw new Error('Incomplete metadata for ' + name);
  stats[name] = {
    stars: repo.stargazers_count, forks: repo.forks_count,
    version: release.tag_name, released: release.published_at.slice(0, 10)
  };
}
await writeFile('_data/software_stats.json', JSON.stringify(stats, null, 2) + '\n');
