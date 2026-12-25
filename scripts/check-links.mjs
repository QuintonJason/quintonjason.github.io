/**
 * Finds broken links and undefined CSS variables on every built page.
 *
 *   npm run build && npm run check:links
 *
 * Links: every link, image, script and stylesheet that points inside this site,
 * including #anchors. Upper and lower case must match, as on the live site.
 *
 * Variables: every var(--name) in the site's CSS must be defined somewhere, or
 * have a fallback. A browser ignores an undefined one without any warning.
 *
 * It doesn't check links to other sites, or anything added after a click.
 */
import { readdir } from 'node:fs/promises';
import { DIST, visitBuiltPages } from './built-site.mjs';

const SITE = 'https://quintonjason.com';

// Pages on this domain that come from other repos, so they aren't in the build.
const OTHER_REPOS = ['/svg-talk-v2/'];

/** Runs in the page, so code samples shown as text aren't mistaken for links. */
function collect() {
  const links = [];
  const add = (element, value) => {
    if (value === null) return;
    const html = element.outerHTML.replace(/\s+/g, ' ').slice(0, 120);
    links.push({ value: value.trim(), html });
  };
  for (const element of document.querySelectorAll('[href]')) add(element, element.getAttribute('href'));
  for (const element of document.querySelectorAll('[src]')) add(element, element.getAttribute('src'));
  for (const element of document.querySelectorAll('[srcset]')) {
    for (const part of element.getAttribute('srcset').split(/,\s+/)) add(element, part.trim().split(/\s+/)[0]);
  }
  for (const element of document.querySelectorAll('meta[property="og:image"], meta[name="twitter:image"]')) {
    add(element, element.getAttribute('content'));
  }
  return {
    links,
    ids: [...document.querySelectorAll('[id]')].map((element) => element.id),
    css: [
      // Rules, not text, because styled-components adds its rules without any.
      ...[...document.styleSheets]
        .filter((sheet) => !sheet.href || sheet.href.startsWith(location.origin))
        .flatMap((sheet) => [...sheet.cssRules].map((rule) => rule.cssText)),
      ...[...document.querySelectorAll('[style]')].map((element) => element.getAttribute('style')),
    ],
    scripts: [...document.querySelectorAll('script:not([src])')].map((element) => element.textContent),
  };
}

const found = new Map();
const { pages, problems } = await visitBuiltPages(async ({ page, pathname, url }) => {
  await page.goto(url);
  found.set(pathname, await page.evaluate(collect));
});

const files = new Set(
  (await readdir(DIST, { recursive: true })).map((file) => `/${file.replaceAll('\\', '/')}`)
);

const failures = new Map();
const fail = (message, pathname, html) => {
  const entry = failures.get(message) ?? { html, on: new Set() };
  entry.on.add(pathname);
  failures.set(message, entry);
};

let checked = 0;
for (const [pathname, { links }] of found) {
  for (const { value, html } of links) {
    if (value === '') {
      fail('Empty link', pathname, html);
      continue;
    }
    let target;
    try {
      target = new URL(value, SITE + pathname);
    } catch {
      fail(`Not a valid link: ${value}`, pathname, html);
      continue;
    }
    if (target.origin !== SITE) continue;
    if (OTHER_REPOS.some((prefix) => target.pathname.startsWith(prefix))) continue;
    checked++;

    const file = decodeURIComponent(target.pathname);
    const folder = file.endsWith('/') ? file : `${file}/`;
    const isPage = files.has(`${folder}index.html`);
    if (!isPage && (file.endsWith('/') || !files.has(file))) {
      fail(`Broken link: ${value}`, pathname, html);
      continue;
    }

    const anchor = decodeURIComponent(target.hash.slice(1));
    const ids = found.get(isPage ? folder : file)?.ids;
    if (anchor && anchor !== 'top' && ids && !ids.includes(anchor)) {
      fail(`No id="${anchor}" for link: ${value}`, pathname, html);
    }
  }
}

const defined = new Set();
const used = new Map();
const readCss = (css, where) => {
  const code = css.replace(/\/\*[\s\S]*?\*\//g, '');
  for (const [, name] of code.matchAll(/(?<![\w-])(--[\w-]+)\s*:/g)) defined.add(name);
  // Only a closing bracket right after the name means there's no fallback.
  for (const [, name] of code.matchAll(/var\(\s*(--[\w-]+)\s*\)/g)) {
    used.set(name, (used.get(name) ?? new Set()).add(where));
  }
};
for (const [pathname, { css, scripts }] of found) {
  for (const text of css) readCss(text, pathname);
  for (const text of scripts) {
    for (const [, name] of text.matchAll(/setProperty\(\s*['"`](--[\w-]+)/g)) defined.add(name);
  }
}
for (const [name, places] of used) {
  if (defined.has(name)) continue;
  for (const place of places) fail(`Undefined CSS variable: ${name}`, place);
}

console.log(
  `Checked ${checked} internal links on ${pages.length} pages, and ${used.size} CSS variables.`
);
if (checked === 0) problems.add('No internal links found, so nothing was checked.');
if (used.size === 0) problems.add('No CSS variables found, so nothing was checked.');

for (const problem of problems) console.error(problem);
for (const [message, { html, on }] of failures) {
  const [first] = on;
  const where = on.size === 1 ? first : `${on.size} places, e.g. ${first}`;
  console.error(`\n${message}\n    ${where}${html ? `\n    ${html}` : ''}`);
}

if (failures.size > 0 || problems.size > 0) {
  console.error(`\nLink check failed: ${failures.size + problems.size} problem(s).`);
  process.exitCode = 1;
} else {
  console.log('No broken links or undefined variables found.');
}
