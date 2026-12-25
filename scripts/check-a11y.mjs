/**
 * Runs axe on every built page, at desktop and phone widths, and finds pages
 * that scroll sideways on a small phone.
 *
 *   npm run build && npm run check:a11y
 *
 * Includes axe's best-practice rules, since this site is meant to show good
 * practice. Text contrast is left to check-contrast.mjs, which also covers dark
 * mode and hover.
 *
 * It checks each page as it loads, so menus that open and demos that change
 * after a click still need testing by hand, with a keyboard.
 */
import axe from 'axe-core';
import { visitBuiltPages } from './built-site.mjs';

const WIDTHS = [1200, 375];
// The width WCAG 1.4.10 (Reflow) uses.
const SMALLEST = 320;
const RULES = {
  'color-contrast': { enabled: false },
  // WCAG 2.2 AA, but off by default in axe.
  'target-size': { enabled: true },
};

const failures = new Map();
const tooWide = [];
let passed = 0;

const { pages, problems } = await visitBuiltPages(async ({ page, pathname, url }) => {
  for (const width of WIDTHS) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(url);
    await page.evaluate(axe.source);
    const result = await page.evaluate((rules) => window.axe.run({ rules }), RULES);
    passed += result.passes.length;
    for (const { id, impact, help, helpUrl, nodes } of result.violations) {
      const entry = failures.get(id) ?? {
        impact,
        help,
        helpUrl,
        example: nodes[0],
        width,
        on: new Set(),
      };
      entry.on.add(pathname);
      failures.set(id, entry);
    }
  }

  await page.setViewportSize({ width: SMALLEST, height: 900 });
  await page.goto(url);
  const extra = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  if (extra > 0) tooWide.push(`${pathname} is ${extra}px too wide at ${SMALLEST}px`);
});

console.log(`Ran axe on ${pages.length} pages at ${WIDTHS.join(' and ')}px: ${passed} rules passed.`);

for (const problem of problems) console.error(problem);
for (const page of tooWide) console.error(`\nScrolls sideways: ${page}`);

for (const [id, { impact, help, helpUrl, example, width, on }] of failures) {
  const [first] = on;
  const where = on.size === 1 ? first : `${on.size} pages, e.g. ${first}`;
  console.error(
    `\n${help} (${id}, ${impact})\n` +
      `    ${where} at ${width}px\n` +
      `    ${example.target.join(' ')}\n` +
      `    ${example.html.replace(/\s+/g, ' ').slice(0, 200)}\n` +
      `    ${helpUrl}`
  );
}

const total = failures.size + problems.size + tooWide.length;
if (total > 0) {
  console.error(`\nAccessibility check failed: ${total} problem(s).`);
  process.exitCode = 1;
} else {
  console.log('No accessibility problems found.');
}
