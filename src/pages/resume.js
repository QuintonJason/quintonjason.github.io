import React from 'react'
import { Link } from 'gatsby'
import Helmet from 'react-helmet'

const SUMMARY_FIRST_SENTENCE =
  'Design systems engineer with 10+ years building frontend interfaces and component libraries.'
const SUMMARY =
  'Design systems engineer with 10+ years building frontend interfaces and component libraries. At Kajabi, built and maintain Pine, a Web Component design system in Stencil, TypeScript and CSS with React bindings, used by 40+ engineers across 12 product areas, and ship React and Rails creator workflows on top of it. Focus: accessible components (WCAG, WAI-ARIA), semantic design tokens, Figma-to-code workflows and tooling that keeps AI coding agents on the design system.'

const skills = [
  {
    category: 'Frontend',
    items:
      'React, TypeScript, JavaScript, HTML, CSS, CSS custom properties, React Query, Hotwire/Turbo, REST APIs, Ruby on Rails integration, Astro',
  },
  {
    category: 'Design systems',
    items:
      'Web Components, Stencil, Storybook, semantic design tokens, theming and dark mode, component API design',
  },
  {
    category: 'Accessibility',
    items: 'WCAG, WAI-ARIA, keyboard and focus management, axe accessibility testing',
  },
  {
    category: 'Design-to-code',
    items: 'Figma, Dev Mode, Code Connect, Figma Variables, Tokens Studio',
  },
  {
    category: 'AI tooling',
    items:
      'Model Context Protocol (MCP) servers, Claude Code, AI agent guardrails, benchmark testing',
  },
]

const experience = [
  {
    title: 'Senior UX Developer (Design Systems)',
    company: 'Kajabi',
    start: 'Jul 2022',
    startDate: '2022-07',
    end: 'Present',
    bullets: [
      'Built and maintain Pine, a Web Component design system in Stencil, TypeScript and CSS with React bindings for consuming apps, used by 40+ engineers across 12 product areas.',
      "Built Pine's accessible combobox, multiselect, modal, drawer and datepicker components with semantic HTML, WAI-ARIA roles, keyboard behavior and focus management; 126 production files render them directly, about 260 counting shared wrappers, across 12 product areas.",
      'Built the semantic token foundation for Kajabi Admin dark mode with CSS custom properties, delivering 35+ surface fixes for consistent theming.',
      'Introduced automated axe accessibility testing across 252 Storybook stories, surfacing 71 existing WCAG issues for tracked remediation.',
      "Expanded Pine MCP, a TypeScript Model Context Protocol server that gives AI coding agents data for 54 components and validates their UI against 29 rules; its 47-case benchmark test suite holds 100% detection with zero false positives in CI on every PR.",
      'Instrumented Pine MCP, which checks every UI-editing AI agent session in the Kajabi product codebase: about 1,000 automatic validations a week, and agents now fix failed code 76% of the time, up from 53%.',
      'Built the simple automation wizard end to end in React and Rails APIs; creators made about 20,000 automations in its first month after rollout, about 5,000 a week, with 99% of creates succeeding. Also shipped the email-series wizard.',
      'Built the Expert Agents analytics service and dashboard, which creators load about 2,500 times a month; top committer to the Expert Agents member chat app (citations, floating button, theming).',
      'Contributed the most commits (71) to the Clubs engine (657 files), including upload and video resources; shipped behind a feature flag ahead of launch.',
      "Automated Code Connect validation and publishing, so Pine's 23 Figma mappings (about 60% of mappable components) reach Dev Mode on every merge; built the coverage tracker for the rest.",
    ],
    caseStudies: [
      {
        to: '/work/pine-design-system/',
        label: 'Pine Design System',
      },
      {
        to: '/work/pine-mcp/',
        label: 'Pine MCP',
      },
      {
        to: '/work/kajabi-admin-dark-mode/',
        label: 'Dark mode',
      },
    ],
  },
  {
    title: 'UX Developer',
    company: 'Kajabi',
    start: 'Oct 2020',
    startDate: '2020-10',
    end: 'Jul 2022',
    endDate: '2022-07',
    bullets: [
      "Built or brought about 23 components into the Sage design system's Rails and React component framework, including new feature toggle and hero components; Sage's second-largest contributor with 948 commits.",
      'Documented shared implementation practices with Product Design and engineering teams.',
    ],
  },
  {
    title: 'Senior UX Developer',
    company: 'DockYard',
    start: 'Apr 2018',
    startDate: '2018-04',
    end: 'Oct 2020',
    endDate: '2020-10',
    bullets: [
      'Delivered accessible frontend systems and component libraries in Ember and PostCSS for enterprise client engagements.',
      'Improved component adoption, documentation and delivery workflows with design and engineering partners.',
    ],
  },
  {
    title: 'Interactive Director',
    company: 'Xdesign, Inc.',
    start: 'Jan 2015',
    startDate: '2015-01',
    end: 'Apr 2018',
    endDate: '2018-04',
    bullets: [
      'Led UX and frontend development for 23 client projects with a two-developer team, from discovery through launch.',
    ],
  },
  {
    title: 'Lead Web Developer',
    company: 'Zalandas Innovations',
    start: 'Oct 2011',
    startDate: '2011-10',
    end: 'Jan 2015',
    endDate: '2015-01',
  },
]

const projects = [
  {
    name: 'learn.quintonjason.com',
    description:
      'interactive frontend course site in Astro, TypeScript, HTML, CSS and JavaScript, with examples, projects and lessons; used by 18 students a semester.',
    url: 'https://learn.quintonjason.com',
    caseStudy: {
      href: 'https://learn.quintonjason.com/',
      label: 'Learn platform',
    },
  },
  {
    name: 'Transcript Grading',
    description:
      "TypeScript app built for an LSU frontend course to grade students' AI-assisted programming projects on how well they collaborate with AI, from chat exports to code diffs, rubric scoring and PDF reports.",
    url: 'https://github.com/QuintonJason/transcript-grading',
  },
  {
    name: 'Quebert Design System',
    description:
      'token-only CSS package (semantic colors, typography, spacing, dark mode) shared by quintonjason.com, learn.quintonjason.com and Transcript Grading.',
    url: 'https://github.com/QuintonJason/quebert-design-system',
    caseStudy: {
      href: '/work/quebert-design-system/',
      label: 'Quebert',
      internal: true,
    },
  },
]

const teachingAndLeadership = [
  {
    title: 'Adjunct Instructor, Web Design and Frontend Development',
    company: 'Louisiana State University',
    start: 'Aug 2016',
    startDate: '2016-08',
    end: 'Present',
    bullets: [
      'Teach HTML, CSS, JavaScript, responsive design, accessibility and UX to undergraduate design students; mentored 400+ students.',
    ],
    caseStudies: [
      {
        href: 'https://design.lsu.edu/faculty/jason-quinton/',
        label: 'LSU faculty profile',
      },
    ],
  },
  {
    title: 'Co-Founder',
    company: 'Activate Conference',
    start: 'Nov 2015',
    startDate: '2015-11',
    end: 'Jan 2022',
    endDate: '2022-01',
    bullets: [
      'Co-founded a regional design and development conference and ran 3 editions; curated speakers and managed partnerships.',
    ],
  },
  {
    title: 'Dean of Coding',
    company: 'The Futures Fund',
    start: 'Jan 2016',
    startDate: '2016-01',
    end: 'Jan 2021',
    endDate: '2021-01',
    bullets: [
      'Led coding programs and curriculum for 200 teens with a team of 10 coding instructors.',
    ],
  },
]

const education = [
  'Bachelor of Science, Computer Science | McNeese State University | 2007',
  'Computer Science studies | Iowa State University | 2002 - 2003',
]

const CaseStudyLink = ({ href, label, internal = false }) => {
  const linkProps = { 'aria-label': `${label} case study` }

  return (
    <p className="resume-page__case-study">
      {internal ? (
        <Link to={href} {...linkProps}>
          Case study →
        </Link>
      ) : (
        <a href={href} {...linkProps}>
          Case study →
        </a>
      )}
    </p>
  )
}

const ResumeEntry = ({ entry }) => (
  <article className="resume-entry">
    <h3>
      {entry.title} | {entry.company} |{' '}
      <time dateTime={entry.startDate}>{entry.start}</time> -{' '}
      {entry.endDate ? (
        <time dateTime={entry.endDate}>{entry.end}</time>
      ) : (
        <time>{entry.end}</time>
      )}
    </h3>
    {entry.bullets && (
      <ul>
        {entry.bullets.map(bullet => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    )}
    {entry.caseStudies && (
      <div className="resume-page__case-studies">
        {entry.caseStudies.map(caseStudy => (
          <CaseStudyLink key={caseStudy.label} {...caseStudy} />
        ))}
      </div>
    )}
  </article>
)

const Resume = () => (
  <main className="container resume-page">
    <Helmet title="Resume | Quinton Jason">
      <meta name="description" content={SUMMARY_FIRST_SENTENCE} />
      <meta
        property="og:title"
        content="Quinton Jason | Design Systems Engineer | Design Engineer"
      />
      <meta property="og:url" content="https://quintonjason.com/resume/" />
      <meta property="og:description" content={SUMMARY_FIRST_SENTENCE} />
      <meta
        name="twitter:title"
        content="Quinton Jason | Design Systems Engineer | Design Engineer"
      />
      <link rel="canonical" href="https://quintonjason.com/resume/" />
    </Helmet>

    <div className="archive-intro">
      <h1>Quinton Jason</h1>
      <p className="resume-page__headline">
        Design Systems Engineer | Design Engineer
      </p>
      <p className="resume-page__contact">
        <span>Baton Rouge, LA</span>
        <a href="mailto:quinton.jason@gmail.com">quinton.jason@gmail.com</a>
        <a href="https://quintonjason.com/">quintonjason.com</a>
        <a href="https://www.linkedin.com/in/quintonjason/">
          linkedin.com/in/quintonjason
        </a>
        <a href="https://github.com/QuintonJason">github.com/QuintonJason</a>
      </p>
      <div className="resume-page__actions">
        <a
          className="button button--primary"
          href="/quinton-jason-resume.pdf"
          download
        >
          Download PDF
        </a>
        <button
          className="button button--secondary"
          onClick={() => window.print()}
          type="button"
        >
          Print
        </button>
      </div>
    </div>

    <section className="resume-section" aria-labelledby="resume-summary">
      <h2 id="resume-summary">Summary</h2>
      <p>{SUMMARY}</p>
    </section>

    <section className="resume-section" aria-labelledby="resume-skills">
      <h2 id="resume-skills">Skills</h2>
      {skills.map(skill => (
        <p key={skill.category}>
          <strong>{skill.category}:</strong> {skill.items}
        </p>
      ))}
    </section>

    <section className="resume-section" aria-labelledby="resume-experience">
      <h2 id="resume-experience">Experience</h2>
      {experience.map(entry => (
        <ResumeEntry key={`${entry.company}-${entry.title}`} entry={entry} />
      ))}
    </section>

    <section className="resume-section" aria-labelledby="resume-projects">
      <h2 id="resume-projects">Projects</h2>
      <ul>
        {projects.map(project => (
          <li key={project.name}>
            {project.name}: {project.description} <a href={project.url}>{project.url}</a>
            {project.caseStudy && (
              <CaseStudyLink
                href={project.caseStudy.href}
                internal={project.caseStudy.internal}
                label={project.caseStudy.label}
              />
            )}
          </li>
        ))}
      </ul>
    </section>

    <section
      className="resume-section"
      aria-labelledby="resume-teaching-leadership"
    >
      <h2 id="resume-teaching-leadership">Teaching and Leadership</h2>
      {teachingAndLeadership.map(entry => (
        <ResumeEntry
          key={`${entry.company}-${entry.title}`}
          entry={entry}
        />
      ))}
    </section>

    <section className="resume-section" aria-labelledby="resume-education">
      <h2 id="resume-education">Education</h2>
      {education.map(item => (
        <p key={item}>{item}</p>
      ))}
    </section>
  </main>
)

export default Resume
