import React from 'react'
import { Link } from 'gatsby'
import PageMeta from '../components/PageMeta'

const featuredExperiments = [
  {
    title: 'Understanding transform-box',
    meta: 'CSS / SVG Debugging',
    description:
      'A focused demo explaining how SVG transform origins behave and how transform-box fixes browser behavior that feels broken.',
    url: 'https://codepen.io/quintonjason/pen/GwqOGQ',
    image: '/images/about/transform-box.webp',
    alt:
      'Two copies of a logo side by side. With a pixel transform-origin its round mark stays in place; with a percentage it swings out of its box.',
  },
  {
    title: 'Animated Playing Card',
    meta: 'SVG Animation',
    description:
      'An interactive motion study using SVG and CSS animation to turn a small visual detail into a polished interface moment. Hover the card to trigger the animation.',
    url: 'https://codepen.io/quintonjason/pen/wJZXpE',
    image: '/images/about/playing-card.webp',
    alt:
      'A red van driving across the two of diamonds playing card.',
  },
  {
    title: 'Hack Night Logo',
    meta: 'Logo Motion',
    description:
      'A logo animation demo exploring transforms, timing, and expressive SVG motion for an event identity. Use the dropdown to switch logo states. The real version used the WeatherBug API to respond to local weather.',
    url:
      'https://codepen.io/quintonjason/pen/GrVqJJ/5b71f773f045cd2029fda20dba88a595',
    image: '/images/about/hack-night-logo.webp',
    alt:
      'The BR hack.night logo in its storm state, with rain and lightning falling from a dark cloud and a crescent moon.',
  },
  {
    title: 'CSS Animated Cuddly Bear',
    meta: 'SVG Character Motion',
    description:
      'My first SVG animation, later used in an SVG teaching session to make shape animation feel tangible.',
    url: 'https://codepen.io/quintonjason/pen/mybarZ',
    image: '/images/about/cuddly-bear.webp',
    alt:
      'A brown cartoon bear with a tilted pink bow tie.',
  },
  {
    title: 'Live Vegas',
    meta: 'SVG Talk Demo',
    description:
      'An illustrated skyline that follows the real time, weather and moon phase in Las Vegas. It began as a demo in my SVG talk.',
    url: '/vegas/',
    image: '/images/about/sunset-vegas.webp',
    alt:
      'An illustrated Las Vegas skyline behind the Welcome to Fabulous Las Vegas sign.',
  },
]

const About = () => (
  <main className="about-page">
    <PageMeta
      title="About | Quinton Jason"
      description="Design systems engineer with 10+ years building frontend interfaces and component libraries."
    />
    <section className="page-hero">
      <div className="container">
        <p className="section-heading__eyebrow">About</p>
        <h1>
          I work where design systems, frontend architecture, and teaching meet.
        </h1>
        <p>
          Design systems engineer with 10+ years building frontend interfaces
          and component libraries. My work focuses on the architecture, tooling,
          standards, and collaboration models that help product teams ship
          consistent and accessible UI at scale.
        </p>
      </div>
    </section>

    <section className="home-section">
      <div className="container about-grid">
        <div>
          <p className="section-heading__eyebrow">Focus</p>
          <h2>Design systems as product infrastructure.</h2>
        </div>
        <div className="about-copy">
          <p>
            My work sits between design intent and engineering reality:
            component libraries, semantic design tokens, accessible defaults,
            developer tooling, and contribution models that make system quality
            easier to repeat.
          </p>
          <p>
            My recent writing explores design systems, UX development, AI-native
            workflows, and the ways team behavior becomes part of the interface.
            This site keeps older web experiments and creative practice as an
            archive of the same throughline: craft, constraints, and curiosity.
          </p>
          <p>
            Outside of product work, I teach web design and frontend development
            at Louisiana State University. I recently turned my course book into
            Learn.QuintonJason.com, a learning platform for students building
            foundations in HTML, CSS, JavaScript, accessibility, responsive
            design, and UX.
          </p>
        </div>
      </div>
    </section>

    <section className="home-section home-section--quiet">
      <div className="container">
        <div className="section-heading">
          <p className="section-heading__eyebrow">CSS and SVG Experiments</p>
          <h2>Small demos from talks, teaching, and frontend play.</h2>
          <p>
            These experiments show the craft side of my work: explaining browser
            behavior, prototyping interaction ideas, and using CSS and SVG to
            make technical concepts easier to see.
          </p>
        </div>
        <div className="experiment-grid">
          {featuredExperiments.map(item => (
            <article className="experiment-card" key={item.title}>
              <img
                src={item.image}
                alt={item.alt}
                width="960"
                height="600"
                loading="lazy"
              />
              <span>{item.meta}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              {item.url.startsWith('/') ? (
                <Link to={item.url}>View demo</Link>
              ) : (
                <a href={item.url} target="_blank" rel="noopener noreferrer">
                  View demo
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="home-section home-section--quiet">
      <div className="container">
        <div className="section-heading">
          <p className="section-heading__eyebrow">Elsewhere</p>
          <h2>Teaching and public work</h2>
        </div>
        <div className="proof-grid">
          <a
            href="https://design.lsu.edu/faculty/jason-quinton/"
            className="proof-card"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>LSU College of Art & Design</span>
            <h3>Part-time instructor</h3>
            <p>
              Teaching web UX foundations in the LSU School of Art, including
              HTML, CSS, JavaScript, accessibility, responsive design, and the
              systems thinking behind maintainable interfaces.
            </p>
          </a>
          <a
            href="http://learn.quintonjason.com/"
            className="proof-card"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Learning Platform</span>
            <h3>Learn.QuintonJason.com</h3>
            <p>
              A structured course platform that makes frontend concepts easier
              to teach, practice, and adopt through lessons, projects, demos,
              and common debugging paths.
            </p>
          </a>
          <a
            href="https://blog.teamtreehouse.com/quinton-turned-his-love-of-the-web-into-a-life-changing-career"
            className="proof-card"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Treehouse Feature</span>
            <h3>A career built through learning</h3>
            <p>
              A profile about returning to the web, building a career, and
              growing into speaking and leadership.
            </p>
          </a>
        </div>
      </div>
    </section>
  </main>
)

export default About
