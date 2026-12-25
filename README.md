# quintonjason.com

The portfolio and writing site of Quinton Jason, a design systems engineer and LSU web design instructor.

**Live:** https://quintonjason.com

## The problem

Hiring managers and students need one place to see the work behind a resume: design systems, frontend work, writing and teaching. A list of links isn't enough. The site has to show how the work was done and stay easy to update.

## Why it matters

A design systems engineer's own site is part of the evidence. It should use the same practices it describes: shared design tokens, accessible markup, and automatic deploys from a single source.

## How it works

- **Gatsby 5 and React 18** generate a static site. Pages live in `src/pages` (work, writing, snippets, principles, calligraphy, about, contact), and posts are Markdown files under `src/pages/posts`, rendered by `gatsby-transformer-remark` with Prism code highlighting.
- **Styling:** Sass partials in `src/css` (variables, reset, global, header, footer, posts) plus styled-components for component styles.
- **Shared design tokens:** the site installs [`quebert-design-system`](https://github.com/QuintonJason/quebert-design-system), the token-only CSS package it shares with [learn.quintonjason.com](https://learn.quintonjason.com) and Transcript Grading. The color, type, spacing and dark-mode values then match across all three sites without the sites sharing components.
- **Deploys:** [`.github/workflows/pages.yml`](.github/workflows/pages.yml) runs on every push to `master`. It installs with `npm ci`, compiles the Sass, runs `gatsby build`, and publishes `./public` to GitHub Pages at the custom domain in `CNAME`.

## Run it locally

Requires Node 22.12 or newer.

```sh
npm ci
npx sass src/css/styles.scss src/css/styles.css --no-source-map
npm run develop      # http://localhost:8000
npm run build        # production build into ./public
```

`npm run format` runs Prettier over `src/**/*.js`.

## Tests

There are no automated tests yet. CI checks that the site installs, compiles and builds on every push before it deploys.

## What's next

- Add case-study pages for Pine and Pine MCP.
- Add an automated accessibility check (axe) to the deploy workflow.

## License

MIT
