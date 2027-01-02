import React from 'react'
import { Link } from 'gatsby'
import PageMeta from '../components/PageMeta'

const SUMMARY_FIRST_SENTENCE =
  'Design systems engineer with 10+ years designing and building frontend interfaces and component libraries.'
const SUMMARY =
  'Design systems engineer with 10+ years designing and building frontend interfaces and component libraries. At Kajabi, a creator-commerce SaaS platform, built and maintain Pine, a Web Component design system with React bindings, used by 40+ engineers across 12 product areas, and ship React and Rails creator workflows on top of it. Focus: accessible components (WCAG, WAI-ARIA), semantic design tokens, Figma-to-code workflows and tooling that keeps AI coding agents on the design system.'

const skills = [
  {
    category: 'Frontend',
    items:
      'React, TypeScript, JavaScript, HTML, CSS (custom properties, :has(), View Transitions API), Next.js, Node.js, Tailwind, Radix UI, React Query, Hotwire/Turbo, REST APIs, Ruby on Rails integration, Astro',
  },
  {
    category: 'Design systems',
    items:
      'Web Components, Stencil, Storybook, semantic design tokens, theming and dark mode, component API design (slots, composition), semantic versioning and deprecations, Stylelint, Git, code review',
  },
  {
    category: 'Accessibility',
    items:
      'WCAG, WAI-ARIA, keyboard and focus management, axe accessibility testing, VoiceOver screen-reader testing',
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
      'Built and maintain Pine, an open-source (MIT) Web Component design system in Stencil, TypeScript and CSS with React bindings, used by 40+ engineers across 12 product areas of Kajabi\'s creator-commerce SaaS platform; designed its component APIs around slots and composition, maintain its color, typography and spacing tokens, and ship semantic-versioned releases (now v5) with deprecation paths for breaking changes.',
      "Built Pine's accessible combobox, multiselect, modal, drawer and datepicker components with semantic HTML, WAI-ARIA roles, keyboard behavior, focus management, pill checkbox and radio states styled with CSS :has(), opening and closing transition animations for modal and non-modal dialogs, and reduced-motion handling for combobox and multiselect scrolling; 126 production files render them directly, about 260 counting shared wrappers.",
      "Built Pine's responsive layout components (box and row) with XS-to-XL breakpoint props for size, offset, alignment, gap and spacing, so teams compose responsive layouts without custom CSS.",
      "Designed, built and maintain Pine's admin pattern layer between the design system and product code, from zero to an interactive lookbook of every pattern and variant: list, card, page header and form patterns (input, select, combobox, file upload) composed from Pine primitives to Product Design's visual specs; defined each pattern's data structure and component API (attributes, slots and events); every Kajabi product team builds on them.",
      "Designed the combobox's async search API: a built-in mode that fetches results, manages loading and handles out-of-order requests, plus a documented mode for teams that load their own options.",
      'Designed and built Kajabi Admin dark mode, from token system design to implementation: the theme, the dark palette (approved by the head of design) and the semantic token names, synced across Figma Variables, Tokens Studio and code; shipped with CSS custom properties and rolled out to 100% of Kajabi Admin as an opt-in theme.',
      "Wrote all 11 of Pine's architecture decision records (token packaging, Stencil and Nx monorepo, MCP delivery, dark mode, slots vs. props, CDN and npm distribution) and its versioning and deprecation policy; built a custom lint rule (Stylelint plugin) that flags non-semantic token use.",
      'Enforce Pine adoption through code review, lint rules and Claude skill files in CI: new one-off UI that duplicates a design-system pattern blocks the merge, and legacy drift becomes tracked backlog tickets so product teams keep shipping.',
      "Built Pine's CI quality gates, treating performance as part of accessibility: bundle-size budgets on 9 lazy-loaded CDN and component bundles (loader under 6.5 KB gzipped), Chromatic visual regression tests, public API reports that flag breaking prop changes, and axe checks on all 252 Storybook stories (71 WCAG issues surfaced), backed by VoiceOver testing.",
      "Expanded Pine MCP, a TypeScript Model Context Protocol server that gives AI coding agents data for 54 components and validates their UI against 29 rules; as a daily user of agentic coding tools (Claude Code), also wrote the agent context files, repository instructions and reusable skills for AI review and polish tasks. Its 47-case regression suite (27 known-bad, 20 known-good examples) gates every PR in CI.",
      'Instrumented Pine MCP, which checks every UI-editing Claude Code agent session in the Kajabi product codebase, and built its Datadog dashboard: about 1,000 automatic validations a week; flagged violations go back to the agent, which fixes the mistake on its next try about 1 time in 3.',
      'Built the simple automation wizard end to end in React and Rails APIs; creators made about 20,000 automations in its first month, about 5,000 a week, with 99% of creates succeeding. Also shipped the email-series wizard.',
      "Built the analytics service and dashboard for Expert Agents, Kajabi's AI agents for creators, which creators load about 2,500 times a month; top committer to its AI-native member chat app (citations, floating button); designed and built its theming, which follows each creator's brand settings with member overrides, and built its resource file uploader ahead of launch.",
      'Contributed the most commits (71) to the Clubs engine (657 files), including upload and video resources; shipped behind a feature flag ahead of launch.',
      "Automated Code Connect validation and publishing in CI/CD, so Pine's 23 Figma mappings (about 60% of mappable components) reach Dev Mode on every merge; built the coverage tracker for the rest.",
      'Build working prototypes with Claude Code on spike branches so product managers and stakeholders can try a concept at a real URL before the full build.',
      'Mentor engineers and interview candidates for Kajabi.',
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
      "Built or brought about 23 components into the Sage design system's Rails and React component framework: new components such as feature toggle and hero, and 8 existing components migrated into its new structure; Sage's second-largest contributor with 948 commits.",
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
      'Delivered accessible frontend systems and component libraries in Ember and PostCSS for enterprise clients.',
      'Improved component adoption, documentation and delivery workflows with product managers, designers and engineers on short release cycles.',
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
      'Led UX and frontend development for 23 client projects, including websites and landing pages, with a two-developer team, from discovery through launch.',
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
    year: 'Jun 2026 - Present',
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
    year: 'Jan 2026 - Present',
    description:
      "Next.js 16 and TypeScript app on Node.js, built with Radix UI primitives, Tailwind and SQLite (Drizzle ORM), for an LSU frontend course; grades students' AI-assisted programming projects on how well they collaborate with AI, from chat exports to code diffs, rubric scoring and PDF reports. Directed the product, UX decisions and code review; Claude Code wrote most of the code.",
    url: 'https://github.com/QuintonJason/transcript-grading',
  },
  {
    name: 'Quebert Design System',
    year: 'Dec 2026 - Present',
    description:
      'token-only CSS package (semantic colors, typography, spacing, motion, dark mode) shared by the projects above and quintonjason.com; motion tokens drop to 1ms under reduced motion and drive its View Transitions page fades with no dropped frames.',
    url: 'https://github.com/QuintonJason/quebert-design-system',
    caseStudy: {
      href: '/work/quebert-design-system/',
      label: 'Quebert',
      internal: true,
    },
  },
  {
    name: 'Writing',
    description:
      '"I Flipped a Switch and Everybody Loved It," on designing and shipping Kajabi Admin dark mode, Design Systems Collective.',
    url: 'https://medium.com/design-systems-collective/i-flipped-a-switch-and-everybody-loved-it-f2c14eda21f6',
    openInNewTab: true,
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
    <PageMeta
      title="Quinton Jason | Senior Design Systems Engineer | Design Engineer"
      description={SUMMARY_FIRST_SENTENCE}
    />

    <div className="archive-intro">
      <h1>Quinton Jason</h1>
      <p className="resume-page__headline">
        Senior Design Systems Engineer | Design Engineer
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
            {project.name}
            {project.year && ` (${project.year})`}: {project.description}{' '}
            <a
              href={project.url}
              target={project.openInNewTab ? '_blank' : undefined}
              rel={project.openInNewTab ? 'noopener' : undefined}
            >
              {project.url}
            </a>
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
