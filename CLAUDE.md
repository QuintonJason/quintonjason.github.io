# CLAUDE.md

Quinton's portfolio and writing site, live at quintonjason.com. Gatsby 5 and React 18. The readers are hiring managers, engineers and students, and the site itself is part of the evidence, so markup, accessibility and contrast matter as much as the content.

## Commands

Needs Node 22.12 or newer; GitHub and Netlify build on 22.24.0. Check `node -v` first.

```sh
npx sass src/css/styles.scss src/css/styles.css --no-source-map   # after any .scss edit
npm run develop    # http://localhost:8000
npm run build      # production build into public/
npm run check:links      # links and CSS variables; needs a build first
npm run check:contrast   # text contrast in both themes; needs a build first
npm run check:a11y       # axe and sideways scrolling on every page; needs a build first
```

There are no unit tests or linter: `npm test` always fails. Before opening a pull request, run the Sass command, the build and the three checks, then look at the changed pages in light and dark mode. GitHub runs the checks on each pull request, and Netlify builds a preview. If a page looks out of date after a build, run `npx gatsby clean` and build again. **Merging to `master` deploys the live site**, so work on a branch.

If the change touches styles, markup or Quebert tokens, also run the `design-review` skill once the checks pass, before opening the pull request and without being asked. Fix or report what it finds, and say in the summary that it ran. It's Quinton's personal skill, so if it isn't available (in a cloud session, for example), say it was skipped.

## This repo is public

- Never run `git add .` or `git add -A`. Untracked folders here are separate, private projects. Add files by name, don't edit those folders unless asked, and don't name them in commits or pull requests.
- Don't publish anything internal about an employer.

## Where content lives

| To change | Edit |
|---|---|
| Work list | `data/work.json` |
| Writing list | `data/writing.json` |
| Case studies | `src/pages/work/*.js` |
| Resume page | `src/pages/resume.js` |
| Resume download | `static/quinton-jason-resume.pdf` |
| Blog posts | `src/pages/posts/<date-title>/index.md`; the folder name becomes the URL |
| Blog post images | `static/images/`, linked as `/images/<file>`; files beside a post are not copied, and nothing resizes them |
| Snippets, calligraphy | `data/gists.json`, `data/igPosts.json` |
| Header, footer, site-wide metadata | `src/components/Header.js`, `src/layouts/index.js` |

The resume page and the PDF are separate, so a change to one usually means updating the other.

## Claims about Quinton's work

- Use only facts already on the site, in the resume, or confirmed by Quinton. If a number or detail is missing, ask.
- Say what Quinton did and what the team did. Planned work is not shipped work.

## Styles

- `src/css/styles.css` is generated and committed. Edit the `.scss` files, run the Sass command, and commit both. Most page styles are in `custom.scss`.
- Colors are `--qj-*` variables in `src/layouts/index.css`, mostly mapped from the `quebert-design-system` package. A color that should change across all of Quinton's sites belongs in Quebert, not here.
- Put `--qj-color-brand-fill` behind text, never `--qj-color-brand`, which is too light for white text (2.62:1). Text on it uses `--qj-color-on-brand-fill`.
- `check:contrast` can't see text over images or gradients, or text that appears after a click. Check those by eye.
- Dark mode has two parts: `data-theme="dark"` on `<html>` switches the variables, and `.theme-dark` rules in `index.css` adjust individual components. A new color needs to work in both themes.
- Some rules in `index.css` are inside `@layer`. Any normal rule outside a layer beats them, whatever the selector, including everything in `styles.css`. If a layered rule has no effect, look there first.
- Motion uses `--qj-duration-*` and `--qj-easing-*`, from Quebert, which shortens the durations to 1ms for reduced motion. Animate only `transform`, `translate` and `opacity`, and never put a transition on a focus outline. Page fades start in `src/utils/pageTransitions.js`.
- Body text is Inter and headings are Montserrat, both self-hosted: `src/css/fonts.css` loads them and `src/layouts/index.js` preloads them. The files cover basic Latin only; other characters use a fallback font.
- A few older components use styled-components. Use the stylesheets for new work.
