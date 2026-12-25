# CLAUDE.md

Quinton's portfolio and writing site, live at quintonjason.com. Gatsby 5 and React 18. The readers are hiring managers, engineers and students, and the site itself is part of the evidence, so markup, accessibility and contrast matter as much as the content.

## Commands

Needs Node 20 (Learn needs a newer one, so check `node -v`).

```sh
npx sass src/css/styles.scss src/css/styles.css --no-source-map   # after any .scss edit
npm run develop    # http://localhost:8000
npm run build      # production build into public/
```

There are no tests or linter: `npm test` always fails. Before opening a pull request, run the Sass command and the build, then look at the changed pages in light and dark mode. Netlify builds a preview for each pull request. **Merging to `master` deploys the live site**, so work on a branch.

## This repo is public

- Never run `git add .` or `git add -A`. Untracked folders here are separate, private projects. Add files by name, don't edit those folders unless asked, and don't name them in commits or pull requests.
- Don't publish anything internal about an employer.

## Ignore the old build files

Nearly 800 tracked files outside the source folders (`app-*.js`, `commons-*.js`, `index.html`, `about/`, `calligraphy/` and so on) are left over from an old way of deploying. The live site is built from `src/`, `data/` and `static/`. Don't edit the old files, and limit searches to those three folders.

## Where content lives

| To change | Edit |
|---|---|
| Work list | `data/work.json` |
| Writing list | `data/writing.json` |
| Case studies | `src/pages/work/*.js` |
| Resume page | `src/pages/resume.js` |
| Resume download | `static/quinton-jason-resume.pdf` |
| Blog posts | `src/pages/posts/<date-title>/index.md`; the folder name becomes the URL |
| Snippets, calligraphy | `data/gists.json`, `data/igPosts.json` |
| Header, footer, site-wide metadata | `src/components/Header.js`, `src/layouts/index.js` |

The resume page and the PDF are separate, so a change to one usually means updating the other.

## Claims about Quinton's work

- Use only facts already on the site, in the resume, or confirmed by Quinton. If a number or detail is missing, ask.
- Say what Quinton did and what the team did. Planned work is not shipped work.

## Styles

- `src/css/styles.css` is generated and committed. Edit the `.scss` files, run the Sass command, and commit both. Most page styles are in `custom.scss`.
- Colors are `--qj-*` variables in `src/layouts/index.css`, mostly mapped from the `quebert-design-system` package. A color that should change across all of Quinton's sites belongs in Quebert, not here.
- Dark mode has two parts: `data-theme="dark"` on `<html>` switches the variables, and `.theme-dark` rules in `index.css` adjust individual components. A new color needs to work in both themes.
- Some rules in `index.css` are inside `@layer`. Any normal rule outside a layer beats them, whatever the selector, including everything in `styles.css`. If a layered rule has no effect, look there first.
- A few older components use styled-components. Use the stylesheets for new work.
