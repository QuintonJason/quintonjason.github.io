import React from 'react'
import { Link } from 'gatsby'
import PageMeta from '../../components/PageMeta'

const metrics = [
  { value: '3', label: 'product codebases' },
  { value: '1', label: 'published npm package' },
  { value: '2', label: 'theme modes' },
  { value: 'Tokens only', label: 'intentional package scope' },
]

const tokenSwatches = [
  { label: 'Brand', token: '--qds-color-brand' },
  { label: 'Surface', token: '--qds-color-surface' },
  { label: 'Surface soft', token: '--qds-color-surface-soft' },
  { label: 'Text', token: '--qds-color-text' },
  { label: 'Accent', token: '--qds-color-accent' },
  { label: 'Highlight', token: '--qds-color-highlight' },
]

const integrations = [
  {
    name: 'quintonjason.com',
    alias: 'Existing --qj-* theme variables',
    url: 'https://quintonjason.com/',
    link: 'Visit portfolio',
  },
  {
    name: 'Learn.QuintonJason.com',
    alias: 'Existing --color-* theme variables',
    url: 'https://learn.quintonjason.com/',
    link: 'Visit learning platform',
  },
  {
    name: 'Transcript Grading',
    alias: 'Existing HSL and radius variables',
    url: 'https://github.com/QuintonJason/transcript-grading',
    link: 'View project repository',
  },
]

const integrationScreenshots = [
  {
    name: 'Portfolio',
    src: '/images/work/quebert-case-study/quintonjason-quebert-card.png',
    alt: 'Quebert Design System featured-work card in the portfolio dark theme.',
    caption: 'The portfolio maps Quebert tokens into its existing theme.',
  },
  {
    name: 'Learn',
    src: '/images/work/quebert-case-study/learn-course-hero.png',
    alt: 'Learn Web Design course title, introduction, and green course navigation buttons.',
    imageClassName: 'quebert-screenshot__image--portrait',
    caption: 'The course site keeps its own layout and theme contract.',
  },
  {
    name: 'Transcript Grading',
    src: '/images/work/quebert-case-study/transcript-demo-dimensions.png',
    alt: 'Demo rubric dimensions displayed as green score sliders in Transcript Grading.',
    caption: "Demo rubric scores shown with the app's existing HSL theme contract.",
  },
]

const QuebertDesignSystemCaseStudy = () => (
  <main className="case-study-page">
    <PageMeta
      title="Quebert Design System | Quinton Jason"
      description="An independent design system case study about publishing a token-only CSS package and validating integrations across three product codebases."
    />

    <section className="page-hero">
      <div className="container">
        <p className="section-heading__eyebrow">
          Independent Design System
        </p>
        <h1>One shared token foundation. Three distinct products.</h1>
        <p>
          Quebert is an independently built, versioned CSS design-token package
          that provides one source for color, typography, spacing, radius, and
          elevation across three products. Each product maps the tokens to its
          existing theme variables while keeping its own components, layouts,
          and framework.
        </p>
      </div>
    </section>

    <section className="case-study-proof">
      <div className="container">
        <dl className="proof-strip proof-strip--case-study">
          {metrics.map(item => (
            <div className="proof-strip__item" key={item.label}>
              <dt>{item.value}</dt>
              <dd>{item.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>

    <section className="home-section">
      <div className="container case-study-layout">
        <div className="case-study-overview">
          <aside className="case-study-sidebar" aria-label="Case study summary">
            <dl>
              <div>
                <dt>Role</dt>
                <dd>Design system strategy, architecture, and implementation</dd>
              </div>
              <div>
                <dt>Package</dt>
                <dd>quebert-design-system@0.1.5</dd>
              </div>
              <div>
                <dt>Scope</dt>
                <dd>
                  Semantic CSS tokens for color, typography, spacing, radius, and
                  elevation
                </dd>
              </div>
              <div>
                <dt>Approach</dt>
                <dd>Shared tokens; product-owned components and layouts</dd>
              </div>
            </dl>
          </aside>

          <section className="evidence-intro">
            <p className="section-heading__eyebrow">The Design Challenge</p>
            <h2>Share the foundation without flattening each product's identity.</h2>
            <p>
              Across my portfolio, learning platform, and Transcript Grading
              app, foundational styles were defined in separate codebases. I
              wanted to establish a shared source for those decisions without
              coupling each product's components, layouts, or framework.
            </p>
            <div className="evidence-callout">
              <strong>Key decision</strong>
              <p>
                Keep v0.1 token-only: publish one CSS entry point for shared
                semantic values, map them into each product's existing theme
                contract, and defer shared components and layout rules until
                repeated needs justify them.
              </p>
            </div>
          </section>
        </div>

        <div className="case-study-content">
          <section>
            <p className="section-heading__eyebrow">Architecture</p>
            <h2>A small package with a clear adoption path.</h2>
            <p>
              Quebert exports one stylesheet with semantic <code>--qds-*</code>
              tokens. Each product codebase imports it, then maps the shared
              values to its existing theme variables. That adapter layer keeps
              components and layouts product-owned while giving all three
              codebases one source for their design foundations.
            </p>
            <ol className="artifact-flow artifact-flow--three">
              <li className="artifact-step">
                <span>Source</span>
                <h3>Quebert tokens</h3>
                <p>One published CSS entry point for shared design decisions.</p>
              </li>
              <li className="artifact-step">
                <span>Adapter</span>
                <h3>Local theme aliases</h3>
                <p>Each product connects its existing variables to Quebert.</p>
              </li>
              <li className="artifact-step">
                <span>Product</span>
                <h3>Product-owned UI</h3>
                <p>Components and layouts remain specific to each application.</p>
              </li>
            </ol>
            <pre className="quebert-code" tabIndex="0">
              <code>{`@import "quebert-design-system/tokens.css";

:root {
  --qj-color-brand: var(--qds-color-brand);
  --qj-color-surface: var(--qds-color-surface);
}`}</code>
            </pre>
            <p>
              The portfolio example maps Quebert into its established
              <code>--qj-*</code> variables. Learn uses its{' '}
              <code>--color-*</code> aliases, while Transcript maps Quebert's
              HSL channels and radius into its existing theme contract.
            </p>
          </section>

          <section>
            <p className="section-heading__eyebrow">Shared Tokens</p>
            <h2>Semantic values, including light and dark themes.</h2>
            <p>
              The package provides semantic colors and HSL channels, plus
              typography, spacing, radii, and elevation. The swatches below use
              the actual imported Quebert variables, so they follow the
              portfolio's active theme.
            </p>
            <ul className="quebert-token-grid" aria-label="Quebert color tokens">
              {tokenSwatches.map(item => (
                <li className="quebert-token-card" key={item.token}>
                  <span
                    className="quebert-token-card__swatch"
                    style={{ backgroundColor: `var(${item.token})` }}
                    aria-hidden="true"
                  />
                  <strong>{item.label}</strong>
                  <code>{item.token}</code>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <p className="section-heading__eyebrow">Design File</p>
            <h2>The same tokens in Figma, generated from the code.</h2>
            <p>
              I added the Figma file after the CSS package, so the stylesheet
              stays the source. A script turns it into variable files that
              Figma can import, and a test fails if those files fall out of
              date.
            </p>
            <ol className="artifact-flow artifact-flow--three">
              <li className="artifact-step">
                <span>Source</span>
                <h3>Quebert tokens</h3>
                <p>The same stylesheet the three products import.</p>
              </li>
              <li className="artifact-step">
                <span>Export</span>
                <h3>Generated JSON</h3>
                <p>Light and dark colors, type, spacing, and radius.</p>
              </li>
              <li className="artifact-step">
                <span>Design</span>
                <h3>Figma variables</h3>
                <p>Light and dark are modes, with names that follow the CSS.</p>
              </li>
            </ol>
            <p>
              The file also shows contrast ratios for 11 color pairs in each
              theme, including one that fails. In light mode, white text on the
              brand green is only 2.62:1, so the board marks it as a fail and
              shows the darker green to use instead, at 5.75:1.
            </p>
            <figure className="evidence-figure">
              <a
                href="/images/work/quebert-case-study/figma-color-contrast-board.webp"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open the full Figma color and contrast board"
              >
                <img
                  src="/images/work/quebert-case-study/figma-contrast.webp"
                  alt="Figma contrast board with 11 color pairs in light and dark panels. Every pair passes except inverse text on brand in light mode, at 2.62:1."
                  width="2160"
                  height="1508"
                  loading="lazy"
                />
              </a>
              <figcaption>
                The contrast half of the board. Select it to see the full
                board, with all 24 colors.
              </figcaption>
            </figure>
            <p>
              <a
                href="https://www.figma.com/design/hrc0tIEniy7pVD5aLDibLJ/Quebert"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open the Quebert Figma file
              </a>
            </p>
          </section>

          <section>
            <p className="section-heading__eyebrow">Integration</p>
            <h2>Three product codebases, three existing theme contracts.</h2>
            <p>
              Quebert is framework-agnostic. Each codebase maps its tokens to
              an existing theme contract, keeping component systems and layouts
              product-specific.
            </p>
            <div className="artifact-flow artifact-flow--three">
              {integrations.map(item => (
                <article className="artifact-step" key={item.name}>
                  <span>Codebase integration</span>
                  <h3>{item.name}</h3>
                  <p>
                    <code>{item.alias}</code>
                  </p>
                  <a href={item.url} target="_blank" rel="noopener noreferrer">
                    {item.link}
                  </a>
                </article>
              ))}
            </div>
            <div className="quebert-screenshot-grid">
              {integrationScreenshots.map(item => (
                <figure className="evidence-figure quebert-screenshot" key={item.name}>
                  <a
                    className="quebert-screenshot__link"
                    href={item.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open full-size ${item.name} screenshot`}
                  >
                    <img
                      className={item.imageClassName}
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                    />
                  </a>
                  <figcaption>
                    <strong>{item.name}.</strong> {item.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section>
            <p className="section-heading__eyebrow">Validation</p>
            <h2>Validated in three consumer codebases.</h2>
            <ul className="outcome-list outcome-list--evidence">
              <li>Portfolio production build passed with the token integration.</li>
              <li>Learn quality checks passed after integration.</li>
              <li>
                Transcript Grading's 236 tests and production build passed
                after integration.
              </li>
              <li>
                Light and dark themes were checked while preserving each
                product's existing UI behavior.
              </li>
            </ul>
          </section>

          <section>
            <p className="section-heading__eyebrow">Outcome</p>
            <h2>A focused system that is useful now and extensible later.</h2>
            <p>
              Quebert provides one published, versioned source for foundational
              design decisions across three product codebases. Each integration
              preserves its own framework, component system, and layout; using
              the package means importing the token stylesheet and mapping
              existing theme variables, not rewriting the UI. The token-only
              boundary leaves shared components for when repeated needs justify
              them.
            </p>
          </section>

          <div className="case-study-actions">
            <a
              href="https://github.com/QuintonJason/quebert-design-system"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Quebert on GitHub
            </a>
            <a
              href="https://www.figma.com/design/hrc0tIEniy7pVD5aLDibLJ/Quebert"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Figma file
            </a>
            <a
              href="https://www.npmjs.com/package/quebert-design-system"
              target="_blank"
              rel="noopener noreferrer"
            >
              View npm package
            </a>
            <Link to="/work/">Back to work</Link>
          </div>
        </div>
      </div>
    </section>
  </main>
)

export default QuebertDesignSystemCaseStudy
