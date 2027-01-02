import React from 'react'
import { Link } from 'gatsby'
import PageMeta from '../components/PageMeta'

const featuredWork = [
  {
    id: 'pine-design-system',
    title: 'Pine Design System',
    description:
      "Kajabi's multi-platform design system powering consistent, accessible product experiences, used by 40+ engineers across 12 product areas. Pine includes web components, design tokens, accessibility standards, governance, migration tooling, documentation, and shared developer workflows.",
    meta: 'Kajabi Design System',
    url: '/work/pine-design-system/',
    tags: [
      'Design Systems',
      'Web Components',
      'Design Tokens',
      'Accessibility',
      'Governance',
      'Developer Experience',
    ],
  },
  {
    id: 'pine-mcp',
    title: 'Pine MCP',
    description:
      'Supplies AI assistants with current Pine component contracts, accessibility rules, semantic tokens, and layout guidance, moving recurring design-system corrections from review time to generation time.',
    meta: 'AI-Assisted Development',
    url: '/work/pine-mcp/',
    tags: [
      'AI-Assisted Development',
      'MCP',
      'Design Systems',
      'Developer Experience',
      'Frontend Architecture',
    ],
  },
  {
    id: 'quebert-design-system',
    title: 'Quebert Design System',
    description:
      'An independently built, token-only CSS design system integrated across the codebases for quintonjason.com, Learn.QuintonJason.com, and Transcript Grading—sharing foundational tokens while preserving each product’s components and visual identity.',
    meta: 'Independent Design System',
    url: '/work/quebert-design-system/',
    tags: [
      'Design Systems',
      'Design Tokens',
      'CSS',
      'npm',
      'Theming',
      'Product Adoption',
    ],
  },
  {
    id: 'transcript-grading',
    title: 'Transcript Grading',
    description:
      'A local app for grading how well students work with AI. It shows evidence from their conversations and code, and keeps its suggested score hidden until the teacher has graded.',
    meta: 'Teaching with AI',
    url: '/work/transcript-grading/',
    tags: [
      'Teaching',
      'AI-Assisted Development',
      'Product Design',
      'UX',
      'Accessibility',
    ],
  },
  {
    id: 'learn-quintonjason',
    title: 'Learn.QuintonJason.com',
    description:
      'An interactive learning platform built to support university-level web design and frontend development instruction. The site turns course material into a structured online experience covering HTML, CSS, JavaScript, accessibility, responsive design, UX, and modern frontend workflows.',
    meta: 'Teaching and Educational UX',
    url: 'http://learn.quintonjason.com/',
    tags: [
      'Teaching',
      'Frontend Development',
      'Educational UX',
      'Accessibility',
      'Information Architecture',
      'JavaScript',
      'HTML',
      'CSS',
    ],
  },
]

const proofSignals = [
  {
    value: '40+',
    label: 'engineers supported',
  },
  {
    value: '6',
    label: 'product teams across 12 areas',
  },
  {
    value: '54',
    label: 'components',
  },
  {
    value: '4-repo',
    label: 'design system architecture',
  },
  {
    value: 'MCP',
    label: 'enabled AI workflow',
  },
  {
    value: 'Diff-gated',
    label: 'migration enforcement',
  },
]

const featuredWriting = [
  {
    title: 'Teaching AI Our Design System',
    source: 'Medium',
    url:
      'https://medium.com/@quintonjasonjr/teaching-ai-our-design-system-d9788fe96c8e',
  },
  {
    title: 'My Job Is a Claude Skill. Now What.',
    source: 'Medium',
    url:
      'https://medium.com/@quintonjasonjr/my-job-is-a-claude-skill-now-what-ec00daf0de21',
  },
  {
    title: "Bots Be Lying and We're Still Shipping",
    source: 'Medium',
    url:
      'https://medium.com/@quintonjasonjr/bots-be-lying-and-were-still-shipping-6276468129b8',
  },
  {
    title: 'The Design System Team Did Real Work. Nobody Could See It.',
    source: 'Design Systems Collective',
    url:
      'https://www.designsystemscollective.com/the-design-system-team-did-real-work-nobody-could-see-it-dbf4087394f1',
  },
]

const isExternal = url => /^https?:\/\//.test(url)

const ActionLink = ({ to, children, className }) =>
  to.indexOf('#') === 0 ? (
    <a href={to} className={className}>
      {children}
    </a>
  ) : isExternal(to) ? (
    <a
      href={to}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  ) : (
    <Link to={to} className={className}>
      {children}
    </Link>
  )

const Index = () => (
  <main className="home">
    <PageMeta
      title="Quinton Jason | Senior Design Systems Engineer | Design Engineer"
      description="Design systems engineer with 10+ years designing and building frontend interfaces and component libraries."
    />
    <section className="home-hero">
      <div className="container home-hero__inner">
        <p className="home-hero__eyebrow">Quinton Jason</p>
        <h1 className="home-hero__title">
          Senior Design Systems Engineer | Design Engineer
        </h1>
        <p className="home-hero__bio">
          I build systems that help product teams ship consistent, accessible
          experiences at scale. My work spans design systems, web components,
          design tokens, governance, developer experience, and AI-assisted
          development workflows.
        </p>
        <div className="home-hero__actions">
          <ActionLink
            to="/work/pine-design-system/"
            className="button button--primary"
          >
            View Pine Design System
          </ActionLink>
          <Link
            to="/work/quebert-design-system/"
            className="button button--secondary"
          >
            View Quebert Case Study
          </Link>
          <Link to="/resume/" className="button button--secondary">
            View Resume
          </Link>
          <ActionLink to="#pine-mcp" className="button button--secondary">
            View Pine MCP
          </ActionLink>
          <Link to="/writing/" className="button button--secondary">
            Read Writing
          </Link>
          <Link to="/contact/" className="button button--secondary">
            Contact
          </Link>
        </div>
      </div>
    </section>

    <section className="home-proof" aria-label="Design system proof points">
      <div className="container">
        <dl className="proof-strip">
          {proofSignals.map(item => (
            <div className="proof-strip__item" key={item.label}>
              <dt>{item.value}</dt>
              <dd>{item.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>

    <section className="home-section">
      <div className="container">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Featured Work</p>
          <h2>Pine is the center of my current design systems work.</h2>
          <p>
            I spent years building design systems for humans. Now I am helping
            design systems work for AI-assisted development too. My work
            connects systems, teaching, and adoption.
          </p>
        </div>
        <div className="work-grid work-grid--featured">
          {featuredWork.map(item => (
            <article className="work-card" id={item.id} key={item.title}>
              <span className="work-card__meta">{item.meta}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <ul className="tag-list">
                {item.tags.map(tag => <li key={tag}>{tag}</li>)}
              </ul>
              <div className="work-entry__links">
                <ActionLink to={item.url}>
                  {item.title === 'Pine MCP'
                    ? 'Read about Pine MCP'
                    : item.title === 'Quebert Design System'
                      ? 'Read Quebert case study'
                      : item.title === 'Transcript Grading'
                        ? 'Read grading case study'
                        : item.title === 'Learn.QuintonJason.com'
                          ? 'View learning platform'
                          : 'View Pine case study'}
                </ActionLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="home-section home-section--quiet">
      <div className="container home-note">
        <div>
          <p className="section-heading__eyebrow">At Kajabi</p>
          <h2>Design system knowledge where product work happens.</h2>
        </div>
        <p>
          I build design systems for product teams, create AI workflows that
          help those systems scale, and teach web design through a learning
          platform built from my LSU curriculum. At Kajabi, I help evolve Pine,
          a multi-platform design system used by 40+ engineers across 12
          product areas.
        </p>
        <Link to="/work/" className="text-link">
          View more work
        </Link>
      </div>
    </section>

    <section className="home-section">
      <div className="container home-note">
        <div>
          <p className="section-heading__eyebrow">Point of View</p>
          <h2>Notes From Building Systems</h2>
        </div>
        <p>
          A short set of principles shaped by building Pine, teaching frontend
          development, and exploring AI-assisted design system workflows.
        </p>
        <Link to="/principles/" className="text-link">
          Read principles
        </Link>
      </div>
    </section>

    <section className="home-section">
      <div className="container">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Featured Writing</p>
          <h2>
            Design systems, AI-assisted development, and frontend quality.
          </h2>
          <p>
            Recent essays on how system knowledge, governance, and standards
            need to show up inside modern product development workflows.
          </p>
        </div>
        <div className="writing-grid">
          {featuredWriting.map(item => (
            <article className="writing-card" key={item.title}>
              <div className="writing-card__meta">
                <span>{item.source}</span>
                <span>Article</span>
              </div>
              <h2>
                <a href={item.url} target="_blank" rel="noopener noreferrer">
                  {item.title}
                </a>
              </h2>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="home-section home-section--quiet">
      <div className="container home-note">
        <div>
          <p className="section-heading__eyebrow">Teaching</p>
          <h2>Web foundations, accessibility, and systems thinking.</h2>
        </div>
        <p>
          I also teach web design and frontend development at Louisiana State
          University, where I help students build foundations in HTML, CSS,
          JavaScript, accessibility, UX, responsive design, and systems
          thinking.
        </p>
        <a
          href="https://design.lsu.edu/faculty/jason-quinton/"
          className="text-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          LSU profile
        </a>
      </div>
    </section>

    <section className="home-section">
      <div className="container home-note">
        <div>
          <p className="section-heading__eyebrow">About</p>
          <h2>Systems that influence decisions, not just documentation.</h2>
        </div>
        <p>
          I build systems that help teams make better product decisions at
          scale. My work sits at the intersection of design systems, frontend
          architecture, accessibility, and AI-assisted development. I care about
          the gap between standards and adoption. Documentation matters, but
          systems succeed when they influence decisions at the moment work
          happens.
        </p>
        <Link to="/about/" className="text-link">
          More about me
        </Link>
      </div>
    </section>
  </main>
)

export default Index
