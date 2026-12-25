/**
 * Runs axe on every built page, at desktop and phone widths.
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
const RULES = {
  'color-contrast': { enabled: false },
  // WCAG 2.2 AA, but off by default in axe.
  'target-size': { enabled: true },
};

const failures = new Map();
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
});

console.log(`Ran axe on ${pages.length} pages at ${WIDTHS.join(' and ')}px: ${passed} rules passed.`);

for (const problem of problems) console.error(problem);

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

if (failures.size > 0 || problems.size > 0) {
  console.error(`\nAccessibility check failed: ${failures.size + problems.size} problem(s).`);
  process.exitCode = 1;
} else {
  console.log('No accessibility problems found.');
}
