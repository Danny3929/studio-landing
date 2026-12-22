// Checks the built site (dist/) has what search engines and chat apps read.
// Uses Node's own test runner, no extra library:  npm run check:seo
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const SITE = 'https://studio-landing-omega.vercel.app/';
const dist = (file) => readFileSync(new URL(`../dist/${file}`, import.meta.url));
const html = dist('index.html').toString();
const one = (pattern, label) => {
  const all = [...html.matchAll(pattern)];
  assert.equal(all.length, 1, `exactly one ${label}`);
  return all[0][1];
};

test('one title and one description', () => {
  assert.match(one(/<title>([^<]*)<\/title>/g, 'title'), /Jenga Studios/);
  const description = one(/<meta\s+name="description"\s+content="([^"]*)"/g, 'description');
  assert.ok(description.length > 50 && description.length <= 160, `description is ${description.length} characters`);
});

test('canonical and share tags point at the production address', () => {
  assert.equal(one(/<link rel="canonical" href="([^"]*)"/g, 'canonical'), SITE);
  assert.equal(one(/<meta property="og:url" content="([^"]*)"/g, 'og:url'), SITE);
  assert.equal(one(/<meta property="og:image" content="([^"]*)"/g, 'og:image'), `${SITE}share.jpg`);
  assert.equal(one(/<meta name="twitter:card" content="([^"]*)"/g, 'twitter:card'), 'summary_large_image');
  assert.ok(one(/<meta property="og:title" content="([^"]*)"/g, 'og:title').length > 10);
});

test('the share picture is a 1200 x 630 JPEG under 300 KB', () => {
  const file = dist('share.jpg');
  assert.deepEqual([file[0], file[1]], [0xff, 0xd8]);
  assert.ok(file.length < 300 * 1024);
  let at = 2;
  while (!(file[at] === 0xff && file[at + 1] >= 0xc0 && file[at + 1] <= 0xc2)) at += 2 + file.readUInt16BE(at + 2);
  assert.deepEqual([file.readUInt16BE(at + 7), file.readUInt16BE(at + 5)], [1200, 630]);
});

test('robots.txt lets search engines in and names the sitemap', () => {
  const robots = dist('robots.txt').toString().split(/\r?\n/);
  assert.ok(robots.includes('User-agent: *'));
  assert.ok(!robots.includes('Disallow: /'));
  assert.ok(robots.includes(`Sitemap: ${SITE}sitemap.xml`));
});

test('sitemap.xml lists the one page', () => {
  const xml = dist('sitemap.xml').toString();
  assert.match(xml, /^<\?xml version="1.0" encoding="UTF-8"\?>/);
  assert.deepEqual([...xml.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]), [SITE]);
});
