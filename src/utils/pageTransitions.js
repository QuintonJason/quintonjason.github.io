import { globalHistory } from '@gatsbyjs/reach-router'

// A page that isn't on screen by now is shown without waiting any longer,
// because the browser draws nothing while it waits.
const MAX_WAIT = 500

let showNewPage = () => {}

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Fades between pages with the View Transitions API. Browsers without it, and
 * visitors who prefer reduced motion, get Gatsby's normal page change.
 *
 * The router tells its listeners about a new address before React draws the
 * page, which is the moment to start: the browser takes its picture of the old
 * page on the next frame, and React draws the new one after that. Starting any
 * later misses the old page. Waiting for the picture before navigating doesn't
 * work either: the router needs an animation frame, and the browser holds those
 * back until the transition has its new page.
 */
export const startPageTransitions = ({ loadPageSync }) => {
  if (typeof document.startViewTransition !== 'function') return

  let currentPath = window.location.pathname

  globalHistory.listen(({ location, action }) => {
    const isNewPage = location.pathname !== currentPath
    currentPath = location.pathname

    if (!isNewPage || prefersReducedMotion()) return

    if (action === 'POP') {
      // Links load the page before the address changes, but Back and Forward
      // change it first. Don't hold the screen for a download.
      if (!loadPageSync(location.pathname)) return
      // Some browsers animate the swipe back themselves.
      if (window.event && window.event.hasUAVisualTransition) return
    }

    const newPage = new Promise(resolve => {
      showNewPage = resolve
      window.setTimeout(resolve, MAX_WAIT)
    })

    // A second click skips the first transition, which rejects this promise.
    document.startViewTransition(() => newPage).ready.catch(() => {})
  })
}

/** Call when the new page is in the document. */
export const finishPageChange = () => showNewPage()
