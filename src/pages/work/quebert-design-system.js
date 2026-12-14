import React from 'react'
import { Link } from 'gatsby'
import Helmet from 'react-helmet'

const metrics = [
  { value: '3', label: 'adopting applications' },
  { value: '1', label: 'published npm package' },
  { value: '0.1.0', label: 'published release' },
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

const adopters = [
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

const QuebertDesignSystemCaseStudy = () => (
  <main className="case-study-page">
    <Helmet
      title="Quebert Design System | Quinton Jason"
      meta={[
        {
          name: 'description',
          content:
            'An independent design system case study about publishing a token-only CSS package and adopting shared design tokens across three products.',
        },
      ]}
    />

    <section className="page-hero">
      <div className="container">
        <p className="section-heading__eyebrow">
          Independent Design System
        </p>
        <h1>One shared token foundation. Three distinct products.</h1>
        <p>
          I created Quebert to share the visual foundations of my portfolio,
          learning platform, and Transcript Grading app without forcing them to
          use the same components or layouts. The result is a versioned, token-only
          CSS package that each product can adopt through its existing theme
          variables.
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
                <dd>Independent design system project</dd>
              </div>
              <div>
                <dt>Package</dt>
                <dd>quebert-design-system@0.1.0</dd>
              </div>
              <div>
                <dt>Scope</dt>
                <dd>
                  Semantic CSS tokens for color, type, spacing, radius, and
                  elevation
                </dd>
              </div>
              <div>
                <dt>Approach</dt>
                <dd>Shared tokens; product-specific components and layouts</dd>
              </div>
            </dl>
          </aside>

          <section className="evidence-intro">
            <p className="section-heading__eyebrow">The Design Challenge</p>
            <h2>Share the foundation without flattening each product's identity.</h2>
            <p>
              I wanted to demonstrate design system work through products I
              could build and maintain myself. The challenge was to make their
              foundational styles consistent while letting each app keep its
              own visual language, framework, and component contracts.
            </p>
            <div className="evidence-callout">
              <strong>Key decision</strong>
              <p>
                Publish design tokens as a small CSS package. Do not ship
                resets, components, or layout rules until multiple products
                have a proven need for the same implementation.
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
              tokens. Each app imports it once, then maps the shared values to
              its own variable names. That adapter layer keeps existing UI
              implementations intact while giving all three products the same
              source for their design foundations.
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
                <h3>Existing UI stays local</h3>
                <p>Components and layouts remain specific to each application.</p>
              </li>
            </ol>
            <pre className="quebert-code">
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
            <p className="section-heading__eyebrow">Adoption</p>
            <h2>Three consumers, three existing theme contracts.</h2>
            <p>
              The shared package is deliberately framework-agnostic. Its
              consumers keep their own component systems and translate only
              the foundational values they need.
            </p>
            <div className="artifact-flow artifact-flow--three">
              {adopters.map(item => (
                <article className="artifact-step" key={item.name}>
                  <span>Consumer</span>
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
          </section>

          <section>
            <p className="section-heading__eyebrow">Validation</p>
            <h2>Verified the package in each real consumer.</h2>
            <ul className="outcome-list outcome-list--evidence">
              <li>Portfolio production build passed.</li>
              <li>Learn quality checks passed.</li>
              <li>
                Transcript's 236 tests and production build passed after
                adopting the shared tokens.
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
              Quebert gives three separate products one maintainable source for
              foundational styles, distributed through a public npm package.
              Keeping the scope to tokens makes adoption low-friction and
              leaves room to add shared component styles only when repeated
              product needs justify them.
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
