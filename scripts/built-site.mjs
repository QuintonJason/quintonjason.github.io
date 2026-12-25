/** Shared by the check scripts: serves the built site and opens it in a browser. */
import { readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { chromium } from 'playwright-core';

export const DIST = path.resolve(process.argv[2] ?? 'public');
const WORKERS = 4;

const TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
};

/**
 * Reads the sitemap, because Gatsby leaves pages and files from old builds in
 * public/. The 404 page isn't in it.
 */
async function findPages(dist) {
  const sitemap = await readFile(path.join(dist, 'sitemap-0.xml'), 'utf8').catch(() => '');
  const pages = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    ([, url]) => decodeURI(new URL(url).pathname)
  );
  return pages.length > 0 ? [...pages, '/404.html'] : [];
}

function serve(dist) {
  const server = createServer(async (request, response) => {
    const { pathname } = new URL(request.url ?? '/', 'http://localhost');
    let file = path.join(dist, decodeURIComponent(pathname));
    try {
      if ((await stat(file)).isDirectory()) file = path.join(file, 'index.html');
      const body = await readFile(file);
      response.setHeader('content-type', TYPES[path.extname(file)] ?? 'application/octet-stream');
      response.end(body);
    } catch {
      response.statusCode = 404;
      response.end();
    }
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server)));
}

/** Uses the Chrome or Edge already installed on the machine. */
async function launch() {
  for (const channel of ['chrome', 'msedge']) {
    try {
      return await chromium.launch({ channel });
    } catch (error) {
      if (!/not found|doesn't exist/i.test(error.message)) throw error;
    }
  }
  throw new Error('Install Chrome or Edge to run this check.');
}

/** Opens a page in 'light' or 'dark', the way a visitor who chose it sees it. */
export async function openInTheme(page, url, theme) {
  await page.goto(url);
  const saved = await page.evaluate(() => document.documentElement.dataset.theme);
  if (saved !== theme) {
    await page.evaluate((value) => localStorage.setItem('qj-theme', value), theme);
    await page.reload();
  }
  await page.waitForSelector(`html[data-theme="${theme}"] .theme-${theme}`);
}

/**
 * Calls `visit({ page, pathname, url })` for every built page, a few at a time.
 * Returns the pages, plus any stylesheets that failed to load: a page without
 * its styles can't be judged.
 */
export async function visitBuiltPages(visit, contextOptions = {}) {
  const pages = await findPages(DIST);
  if (pages.length === 0) {
    console.error(`No pages in ${DIST}. Run "npm run build" first.`);
    process.exit(1);
  }

  const server = await serve(DIST);
  const origin = `http://127.0.0.1:${server.address().port}`;
  const problems = new Set();

  async function worker(browser, queue) {
    const context = await browser.newContext({
      viewport: { width: 1200, height: 900 },
      ...contextOptions,
    });
    // Keep the check offline, so it doesn't depend on fonts or other sites.
    await context.route(
      (url) => url.origin !== origin,
      (route) => route.abort()
    );
    const page = await context.newPage();
    page.on('response', (response) => {
      const isStyle = response.request().resourceType() === 'stylesheet';
      if (isStyle && !response.ok()) problems.add(`Stylesheet missing: ${response.url()}`);
    });
    for (let pathname = queue.shift(); pathname; pathname = queue.shift()) {
      await visit({ page, pathname, url: origin + pathname });
    }
    await context.close();
  }

  let browser;
  try {
    browser = await launch();
    const queue = [...pages];
    await Promise.all(Array.from({ length: WORKERS }, () => worker(browser, queue)));
  } finally {
    await browser?.close();
    server.close();
  }
  return { pages, problems };
}
