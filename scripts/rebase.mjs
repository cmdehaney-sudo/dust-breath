// When the site is served from a sub-path (GitHub Pages project site, e.g. /dust-breath),
// prefix the root-relative links in the built files with BASE_PATH. No-op without BASE_PATH.
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const base = (process.env.BASE_PATH || '').replace(/\/+$/, '');
if (!base) process.exit(0);

const walk = (d) => readdirSync(d).flatMap((f) => {
  const p = join(d, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});

const skip = (u) => u.startsWith(base + '/') || u === base;
let n = 0;
for (const file of walk('dist')) {
  if (!/\.(html|xml)$/.test(file)) continue;
  let s = readFileSync(file, 'utf8');
  const before = s;
  // href="/x" src="/x" action="/x"
  s = s.replace(/\b(href|src|action)="(\/(?!\/)[^"]*)"/g, (m, a, u) => (skip(u) ? m : `${a}="${base}${u}"`));
  // JSON payloads: "link":"/x"
  s = s.replace(/"link":"(\/(?!\/)[^"]*)"/g, (m, u) => (skip(u) ? m : `"link":"${base}${u}"`));
  if (s !== before) { writeFileSync(file, s); n++; }
}
console.log(`rebase: prefixed links with ${base} in ${n} files`);
