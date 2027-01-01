import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Link } from 'gatsby'
import Helmet from 'react-helmet'

import Header from '../components/Header'

import faviconApple from '../images/apple-touch-icon.png'
import socialImage from '../images/Quinton-Jason.jpg'

import GithubIcon from '../images/Github'
import LinkedInIcon from '../images/LinkedIn'

import interFont from '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2'

import '../css/fonts.css'
import '../css/prismjs.css'
import '../css/styles.css'
import './index.css'

const THEME_STORAGE_KEY = 'qj-theme'
const LIGHT_THEME = 'light'
const DARK_THEME = 'dark'
const SITE_URL = 'https://quintonjason.com/'
const SITE_DESCRIPTION =
  'Design systems engineer with 10+ years designing and building frontend interfaces and component libraries.'
const SOCIAL_IMAGE_URL = new URL(socialImage, SITE_URL).href
const PERSON_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE_URL}#person`,
  name: 'Quinton Jason',
  url: SITE_URL,
  image: SOCIAL_IMAGE_URL,
  description: SITE_DESCRIPTION,
  jobTitle: 'Senior UX Developer (Design Systems)',
  worksFor: { '@type': 'Organization', name: 'Kajabi' },
  affiliation: {
    '@type': 'CollegeOrUniversity',
    name: 'Louisiana State University',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'McNeese State University',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Baton Rouge',
    addressRegion: 'LA',
    addressCountry: 'US',
  },
  // Skills named on the resume page.
  knowsAbout: [
    'Design systems',
    'Web Components',
    'Design tokens',
    'Accessibility (WCAG, WAI-ARIA)',
    'React',
    'TypeScript',
    'JavaScript',
    'HTML',
    'CSS',
    'Stencil',
    'Storybook',
    'Figma',
    'Model Context Protocol (MCP)',
  ],
  sameAs: [
    'https://www.linkedin.com/in/quintonjason/',
    'https://github.com/QuintonJason/',
  ],
}

/** The page's own address, or null for the 404 page, which shouldn't have one. */
const getPageUrl = pagePath => {
  if (/^\/404(\.html|\/)?$/.test(pagePath)) return null

  return new URL(pagePath.endsWith('/') ? pagePath : `${pagePath}/`, SITE_URL)
    .href
}

const getStoredTheme = () => {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY)
  } catch (error) {
    return null
  }
}

const saveTheme = theme => {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch (error) {
    // Browsers can block localStorage; theme still works for the current page.
  }
}

const Footer = () => (
  <footer>
    <div className="footer-inner">
      <div className="footer-primary">
        <div>
          <strong>Quinton Jason</strong>
          <p>
            Design systems, frontend interfaces, and teaching.
          </p>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          <Link to="/work/">Work</Link>
          <Link to="/resume/">Resume</Link>
          <Link to="/writing/">Writing</Link>
          <Link to="/about/">About</Link>
          <Link to="/contact/">Contact</Link>
          <Link to="/calligraphy/">Calligraphy</Link>
        </nav>
      </div>
      <ul className="footer-social-nav">
        <li>
          <a
            href="https://www.linkedin.com/in/quintonjason/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <LinkedInIcon className="linkedin-icon" />
          </a>
        </li>
        <li>
          <a
            href="https://github.com/QuintonJason/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <GithubIcon className="github-icon" />
          </a>
        </li>
      </ul>
    </div>
  </footer>
)

class TemplateWrapper extends Component {
  constructor(props) {
    super(props)

    this.state = {
      theme: LIGHT_THEME,
    }
  }

  componentDidMount() {
    const savedTheme = getStoredTheme()
    const prefersDark =
      window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
    const theme = savedTheme || (prefersDark ? DARK_THEME : LIGHT_THEME)

    this.setTheme(theme)

    if (window.navigator && window.navigator.serviceWorker) {
      window.navigator.serviceWorker.getRegistrations().then(registrations => {
        registrations.forEach(registration => registration.unregister())
      })
    }

    if (window.caches) {
      window.caches.keys().then(keys => {
        keys.forEach(key => window.caches.delete(key))
      })
    }
  }

  setTheme = theme => {
    const nextTheme = theme === DARK_THEME ? DARK_THEME : LIGHT_THEME

    this.setState({ theme: nextTheme })

    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', nextTheme)
      // gatsby-ssr.js sets both of these on <html> before the first paint.
      document.documentElement.classList.toggle(
        'theme-dark',
        nextTheme === DARK_THEME
      )
      document.body.classList.toggle(
        'theme-dark-body',
        nextTheme === DARK_THEME
      )
    }

    if (typeof window !== 'undefined') {
      saveTheme(nextTheme)
    }
  }

  toggleTheme = () => {
    this.setTheme(this.state.theme === DARK_THEME ? LIGHT_THEME : DARK_THEME)
  }

  render() {
    const { children, pagePath } = this.props
    const pageUrl = getPageUrl(pagePath)
    const isDarkMode = this.state.theme === DARK_THEME

    return (
      <div className={`hey layout-shell theme-${this.state.theme}`}>
        <Helmet
          htmlAttributes={{ lang: 'en' }}
          title="Quinton Jason | Senior Design Systems Engineer | Design Engineer"
          script={[
            {
              type: 'application/ld+json',
              innerHTML: JSON.stringify(PERSON_SCHEMA),
            },
          ]}
        >
          <meta name="description" content={SITE_DESCRIPTION} />
          <meta property="og:locale" content="en-US" />
          <meta property="og:type" content="website" />
          <meta
            property="og:title"
            content="Quinton Jason | Senior Design Systems Engineer | Design Engineer"
          />
          <meta property="og:site_name" content="Quinton Jason" />
          {pageUrl && <meta property="og:url" content={pageUrl} />}
          <meta property="og:description" content={SITE_DESCRIPTION} />
          <meta property="og:image" content={SOCIAL_IMAGE_URL} />
          <meta property="og:image:alt" content="Portrait of Quinton Jason" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta
            name="twitter:title"
            content="Quinton Jason | Senior Design Systems Engineer | Design Engineer"
          />
          <meta name="twitter:description" content={SITE_DESCRIPTION} />
          <meta name="twitter:image" content={SOCIAL_IMAGE_URL} />
          <meta
            name="twitter:image:alt"
            content="Portrait of Quinton Jason"
          />
          {pageUrl && <link rel="canonical" href={pageUrl} />}
          <link
            rel="preload"
            href={interFont}
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          />
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link
            rel="preconnect"
            href="https://fonts.gstatic.com"
            crossOrigin="anonymous"
          />
          <link
            href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700&display=swap"
            rel="stylesheet"
          />
          <link rel="apple-touch-icon" sizes="180x180" href={faviconApple} />
          <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
          <link rel="icon" type="image/png" sizes="256x256" href="/favicon-256.png" />
          <link rel="icon" href="/favicon.ico" />
          <meta
            name="theme-color"
            content={isDarkMode ? '#08140d' : '#00c200'}
          />
        </Helmet>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <Header isDarkMode={isDarkMode} onToggleTheme={this.toggleTheme} />
        <div id="main-content" tabIndex="-1" className="layout-main">
          {children}
        </div>
        <Footer />
      </div>
    )
  }
}

TemplateWrapper.propTypes = {
  children: PropTypes.node,
  pagePath: PropTypes.string.isRequired,
}

export default TemplateWrapper
