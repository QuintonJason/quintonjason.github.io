import React from 'react'
import { Link } from 'gatsby'
import PageMeta from '../../components/PageMeta'

const images = '/images/work/transcript-grading-case-study'
const repository = 'https://github.com/QuintonJason/transcript-grading'

const metrics = [
  { value: '6', label: 'rubric dimensions' },
  { value: '22', label: 'made-up students used to check scoring' },
  { value: '311', label: 'automated tests' },
  { value: 'Local', label: "student work stays on the teacher's computer" },
]

const scoringProblems = [
  {
    title: 'A strong student scored too low',
    wrong:
      'A strong student who needed almost no help scored 34, the same as one who pasted in a whole page.',
    changed:
      'Missing evidence no longer counts against a student who did their own work. With too little to go on, the app gives no suggestion and says why.',
  },
  {
    title: 'A copied page scored too high',
    wrong:
      "A student who copied the AI's page but used words like “review” and “feedback” scored 66.",
    changed:
      "If 80% or more of the final code matches the AI's, the suggestion stops at 40%. Teachers can turn this off for an assignment.",
  },
]

const scoreRanges = [
  { level: 'Strong', first: '66 to 73', second: '63 to 74' },
  { level: 'Middle', first: '44 to 67', second: '55 to 59' },
  { level: 'Weak', first: '24 to 40', second: '34 to 40' },
]

const Screenshot = ({ file, label, alt, width, height, children }) => (
  <figure className="evidence-figure">
    <a
      href={`${images}/${file}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open full-size image: ${label}`}
    >
      <img
        src={`${images}/${file}`}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
      />
    </a>
    <figcaption>{children}</figcaption>
  </figure>
)

const TranscriptGradingCaseStudy = () => (
  <main className="case-study-page">
    <PageMeta
      title="Transcript Grading | Quinton Jason"
      description="A case study about designing a grading app that looks at how students work with AI, and keeps the teacher in charge of the grade."
    />

    <section className="page-hero">
      <div className="container">
        <p className="section-heading__eyebrow">Independent Project</p>
        <h1>Grade how students work with AI, not whether they used it.</h1>
        <p>
          Transcript Grading is a local app I created for my LSU frontend
          course. Students hand in their ChatGPT conversations with their final
          code. The app points out evidence in both and suggests a score, but
          the teacher grades first and decides.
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
                <dd>
                  Product direction, UX decisions, and code review, with Claude
                  Code writing most of the code
                </dd>
              </div>
              <div>
                <dt>Built with</dt>
                <dd>
                  Next.js, TypeScript, SQLite, Tailwind, Radix UI, and Quebert
                  design tokens
                </dd>
              </div>
              <div>
                <dt>Audience</dt>
                <dd>Teachers who allow AI on programming assignments</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>Working app, public repository</dd>
              </div>
            </dl>
          </aside>

          <section className="evidence-intro">
            <div>
              <p className="section-heading__eyebrow">The Problem</p>
              <h2>A finished page doesn't show how a student got there.</h2>
              <p>
                I wanted my students to practice working well with AI, and I
                needed a fair way to grade it.
              </p>
              <p>
                When students can use AI, two identical projects can come from
                very different work. One student asks why an approach works,
                tests it, and rewrites it. Another pastes in the first answer.
                The final code may not show the difference, but the
                conversation often does.
              </p>
              <p>
                So the question changes from “Did they use AI?” to “How well
                did they use it?” The rubric has six parts: explaining the
                problem, building on answers, questioning suggestions, asking
                for review, debugging, and making the work their own.
              </p>
              <div className="evidence-callout">
                <strong>Key decision</strong>
                <p>
                  The app collects evidence. The teacher gives the grade. The
                  suggestion is there to compare against, not to accept.
                </p>
              </div>
            </div>
          </section>
        </div>

        <div className="case-study-content">
          <section className="evidence-section evidence-section--media-full">
            <div className="evidence-section__content evidence-section__content--prose">
              <p className="section-heading__eyebrow">Decision 1</p>
              <h2>Grade first, then see the suggestion.</h2>
              <p>
                At first, each slider started at the app's suggested score. That
                made it easy to accept a number without checking the work.
              </p>
              <p>
                Now all six sliders start at <strong>Not set</strong>. The
                suggestion stays hidden until the teacher saves their own grade.
              </p>
            </div>
            <Screenshot
              file="grading-page.webp"
              label="the grading page before grading"
              alt="Grading page for a made-up student. Evidence from the conversation is on the left. On the right, all six scores say Not set, and a note says the app's suggestion appears after saving."
              width="2000"
              height="2095"
            >
              Before grading: the evidence is there, but the suggestion isn't.
              Made-up student.
            </Screenshot>
          </section>

          <section className="evidence-section evidence-section--panel">
            <div className="evidence-section__content evidence-section__content--prose">
              <h3>A big difference needs a reason.</h3>
              <p>
                If the grade and the suggestion are 10 or more points apart, the
                app asks the teacher to write down why.
              </p>
              <div className="evidence-callout">
                <strong>The tradeoff</strong>
                <p>
                  Asking for that reason before the first save would have given
                  the hidden score away, so the app asks afterward. A teacher
                  can leave without answering. The report counts the grades that
                  have no reason.
                </p>
              </div>
            </div>
            <Screenshot
              file="suggestion-after-saving.webp"
              label="the scoring panel after saving"
              alt="Scoring panel after saving. The teacher's grade is 86%, the suggestion is 72%, and a message asks the teacher to say why the grade is 14 points higher."
              width="800"
              height="1808"
            >
              After saving: the suggestion appears, and a 14-point difference
              needs a reason. Made-up student and grade.
            </Screenshot>
          </section>

          <section className="evidence-section evidence-section--panel">
            <div className="evidence-section__content evidence-section__content--prose">
              <p className="section-heading__eyebrow">Decision 2</p>
              <h2>Show quotes, not an AI-likelihood score.</h2>
              <p>
                Some students hand in code without a conversation. The app used
                to give that code a number for how likely it was to be
                AI-written. Tidy student work could score high, and a number
                looks more certain than it is.
              </p>
              <p>
                I replaced it with <strong>Quotes to Ask About</strong>:
                comments and phrases from the code that often appear in
                AI-written pages, with a note that they aren't proof. They give
                the teacher something to ask about, not a verdict.
              </p>
            </div>
            <Screenshot
              file="quotes-to-ask-about.webp"
              label="the Quotes to Ask About panel"
              alt="Quotes to Ask About panel listing one code comment and four phrases from a page, with a warning that they aren't proof that AI wrote the code."
              width="800"
              height="820"
            >
              This made-up page was written to trigger the quotes.
            </Screenshot>
          </section>

          <section className="evidence-section">
            <div className="evidence-section__content evidence-section__content--prose">
              <p className="section-heading__eyebrow">Decision 3</p>
              <h2>Save only the conversations that matter.</h2>
              <p>
                A ChatGPT export can hold every conversation in a student's
                account, including private ones. Importing a file used to save
                them all.
              </p>
              <p>
                Now the teacher sees only titles, dates, and message counts,
                with nothing selected, and picks the ones about the assignment.
                The rest never leave the browser and are never saved.
              </p>
              <div className="evidence-callout">
                <strong>The tradeoff</strong>
                <p>
                  The teacher can still see the titles, and a title can be
                  private. The student handout asks students to send only the
                  conversations about the assignment.
                </p>
              </div>
            </div>
            <Screenshot
              file="choose-conversations.webp"
              label="the list for choosing conversations"
              alt="List of five made-up conversations with empty checkboxes. Two are about a cafe page. The others are about a birthday message, a doctor appointment, and a roommate."
              width="1376"
              height="848"
            >
              Nothing is selected to begin with. Made-up conversations.
            </Screenshot>
          </section>

          <section className="evidence-section evidence-section--media-full">
            <div className="evidence-section__content evidence-section__content--prose">
              <p className="section-heading__eyebrow">Testing for Fairness</p>
              <h2>Made-up students showed where the scoring was wrong.</h2>
              <p>
                I've tried the app on a small number of real submissions. That's
                too few to show whether a whole class is ranked fairly, and real
                student work is private, so the project also has an invented
                class of 14. It includes a beginner who asks good questions, an
                expert who types very little, a student writing in Spanish, and
                one who uses all the right words but pastes in the AI's code.
                Each was labeled strong, middle, or weak before being scored.
              </p>
              <p>The class exposed two problems:</p>
            </div>
            {scoringProblems.map(item => (
              <div key={item.title}>
                <h3>{item.title}</h3>
                <dl className="decision-list">
                  <div>
                    <dt>What went wrong</dt>
                    <dd>{item.wrong}</dd>
                  </div>
                  <div>
                    <dt>What changed</dt>
                    <dd>{item.changed}</dd>
                  </div>
                </dl>
              </div>
            ))}
            <div className="evidence-section__content evidence-section__content--prose">
              <h3>Then I checked the rules on new students</h3>
              <p>
                Rules can end up fitting only the examples they were built on.
                To check for that, eight new students were written for a
                different assignment after the rules were finished. They came
                out in a sensible order the first time.
              </p>
              <table className="evidence-table">
                <caption>
                  Suggested scores out of 100. One strong student has no
                  suggestion, because the chat was too short to judge.
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Level</th>
                    <th scope="col">First class</th>
                    <th scope="col">New students</th>
                  </tr>
                </thead>
                <tbody>
                  {scoreRanges.map(row => (
                    <tr key={row.level}>
                      <th scope="row">{row.level}</th>
                      <td>{row.first}</td>
                      <td>{row.second}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p>
                A test now fails if any weak student scores as high as a middle
                or strong one.
              </p>
            </div>
          </section>

          <section className="evidence-section evidence-section--media-full">
            <div className="evidence-section__content evidence-section__content--prose">
              <p className="section-heading__eyebrow">
                Designing for Uncertainty
              </p>
              <h2>When the app isn't sure, it stops and says so.</h2>
              <p>
                ChatGPT exports often share the same file name. When importing a
                whole class, the app could match a student with a classmate's
                private conversation and mark it ready. Now any uncertain match
                is held for review, with the reason.
              </p>
              <p>
                Uploads work the same way. If a file can't be used, the app says
                what's wrong and what to do next. The files that worked are
                still added.
              </p>
              <p>The pages also work by keyboard and fit on a phone.</p>
            </div>
          </section>

          <section className="evidence-section evidence-section--media-full">
            <div className="evidence-section__content evidence-section__content--prose">
              <p className="section-heading__eyebrow">How I Built It</p>
              <h2>I directed the work. AI wrote most of the code.</h2>
              <p>
                I built this with AI, which seems only fair for an app about
                working with AI. I chose the problems, made the product
                decisions, and reviewed each change. Claude Code wrote most of
                the code.
              </p>
              <p>
                Each recent change has a pull request that explains why it was
                made, what was tested, and what wasn't.
              </p>
            </div>
          </section>

          <section className="evidence-section evidence-section--media-full">
            <div className="evidence-section__content evidence-section__content--prose">
              <p className="section-heading__eyebrow">Limits</p>
              <h2>What this doesn't show yet.</h2>
              <ul className="outcome-list">
                <li>
                  <strong>Agreement with real grades.</strong> I've used it on
                  only a small number of real submissions, not a whole class.
                  The same author wrote the made-up students and the rules, so a
                  sensible order is a good sign, not proof. The next step is
                  comparing suggestions with a teacher's own grades.
                </li>
                <li>
                  <strong>Work in other languages.</strong> The scoring
                  recognizes only English wording. Teachers need to judge other
                  messages themselves.
                </li>
                <li>
                  <strong>Code from other AI tools.</strong> The app compares
                  the final code only with the conversation a student hands in.
                </li>
                <li>
                  <strong>Screen readers.</strong> Keyboard use has been
                  checked, but a full screen reader check is still to do.
                </li>
              </ul>
            </div>
          </section>

          <section className="evidence-section evidence-section--media-full">
            <div className="evidence-section__content evidence-section__content--prose">
              <p className="section-heading__eyebrow">What I Learned</p>
              <h2>Timing shapes a grade as much as the math does.</h2>
              <p>
                A suggested score shapes a decision even when it's labeled a
                suggestion. When it appears matters as much as how it's worked
                out.
              </p>
              <p>
                Showing evidence is more useful than showing confidence.
              </p>
            </div>
          </section>

          <div className="case-study-actions">
            <a href={repository} target="_blank" rel="noopener noreferrer">
              View the project on GitHub
            </a>
            <Link to="/work/quebert-design-system/">
              Read the Quebert case study
            </Link>
            <Link to="/work/">Back to work</Link>
          </div>
        </div>
      </div>
    </section>
  </main>
)

export default TranscriptGradingCaseStudy
