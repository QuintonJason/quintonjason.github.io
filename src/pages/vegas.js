import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'gatsby'
import PageMeta from '../components/PageMeta'
import {
  DEFAULT_WEATHER,
  PREVIEW_WEATHER,
  atVegasMinutes,
  describeMoon,
  describeWind,
  fetchWeather,
  formatTime,
  getMoonPhase,
  getScene,
  getSunTimes,
  getVegasMinutes,
} from '../utils/vegasSky'

const ARTWORK_URL = '/images/vegas/scene.svg'
const FALLBACK_IMAGE = '/images/about/sunset-vegas.webp'
const CLOCK_INTERVAL = 30 * 1000
const WEATHER_INTERVAL = 15 * 60 * 1000
const FULL_DAY = 1440
const FULL_DAY_DURATION = 24 * 1000

const LIVE = { minutes: null, weather: 'live', moon: 'tonight' }
const MOON_CHOICES = [
  ['tonight', 'Tonight’s moon'],
  ['0', 'New moon'],
  ['0.12', 'Waxing crescent'],
  ['0.25', 'First quarter'],
  ['0.5', 'Full moon'],
  ['0.75', 'Last quarter'],
  ['0.88', 'Waning crescent'],
]

const WEATHER_PHRASES = {
  clear: 'under a clear sky',
  cloudy: 'under clouds',
  fog: 'in fog',
  rain: 'in the rain',
  snow: 'in the snow',
  storm: 'in a thunderstorm',
}

const describeWeather = (choice, weather, status) => {
  if (choice !== 'live') return `${weather.label} (preview)`
  if (status === 'loading') return 'Checking…'
  if (status === 'failed') return 'Live weather unavailable'
  return `${Math.round(weather.temperature)}°F, ${weather.label.toLowerCase()}`
}

const Vegas = () => {
  const artwork = useRef(null)
  const [artworkStatus, setArtworkStatus] = useState('loading')
  // The server doesn't know the time, so the first render leaves it blank.
  const [now, setNow] = useState(null)
  const [liveWeather, setLiveWeather] = useState(DEFAULT_WEATHER)
  const [weatherStatus, setWeatherStatus] = useState('loading')
  const [preview, setPreview] = useState(LIVE)
  const [isPlayingDay, setIsPlayingDay] = useState(false)
  const [hasMotion, setHasMotion] = useState(false)

  useEffect(() => {
    setHasMotion(
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
  }, [])

  useEffect(() => {
    const tick = () => setNow(Date.now())
    tick()
    const timer = setInterval(tick, CLOCK_INTERVAL)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    let isCurrent = true
    const load = async () => {
      try {
        const weather = await fetchWeather()
        if (!isCurrent) return
        setLiveWeather(weather)
        setWeatherStatus('ready')
      } catch (error) {
        if (!isCurrent) return
        setLiveWeather(DEFAULT_WEATHER)
        setWeatherStatus('failed')
      }
    }
    load()
    const timer = setInterval(load, WEATHER_INTERVAL)
    return () => {
      isCurrent = false
      clearInterval(timer)
    }
  }, [])

  // The artwork is large, so it's loaded once rather than sent in both the
  // page's HTML and its JavaScript.
  useEffect(() => {
    let isCurrent = true
    fetch(ARTWORK_URL)
      .then(response => {
        if (!response.ok) throw new Error(`Artwork failed: ${response.status}`)
        return response.text()
      })
      .then(svg => {
        if (!isCurrent) return
        artwork.current.innerHTML = svg
        setArtworkStatus('ready')
      })
      .catch(() => isCurrent && setArtworkStatus('failed'))
    return () => {
      isCurrent = false
    }
  }, [])

  // A whole day in 24 seconds, starting from the time on screen.
  useEffect(() => {
    if (!isPlayingDay) return undefined
    let frame
    let startedAt
    let from
    const step = timestamp => {
      if (startedAt === undefined) startedAt = timestamp
      const elapsed = (timestamp - startedAt) / FULL_DAY_DURATION
      if (elapsed >= 1) {
        setPreview(current => ({ ...current, minutes: null }))
        setIsPlayingDay(false)
        return
      }
      setPreview(current => {
        if (from === undefined) {
          from = current.minutes ?? getVegasMinutes(Date.now())
        }
        return { ...current, minutes: (from + elapsed * FULL_DAY) % FULL_DAY }
      })
      frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [isPlayingDay])

  const today = now && Math.floor(atVegasMinutes(now, 0) / 60000)
  const sunTimes = useMemo(() => now && getSunTimes(now), [today])
  const time =
    now && preview.minutes !== null
      ? atVegasMinutes(now, preview.minutes)
      : now
  const weather =
    preview.weather === 'live' ? liveWeather : PREVIEW_WEATHER[preview.weather]
  const moon =
    now &&
    (preview.moon === 'tonight'
      ? getMoonPhase(now)
      : describeMoon(Number(preview.moon)))
  const scene = now && getScene({ time, sunTimes, weather, moon })

  useEffect(() => {
    if (!scene || artworkStatus !== 'ready') return
    const svg = artwork.current.querySelector('svg')
    Object.entries(scene.variables).forEach(([name, value]) =>
      svg.style.setProperty(name, value)
    )
    svg.querySelectorAll('.vegas-cloud').forEach((cloud, i) => {
      cloud.style.display = i < scene.clouds ? '' : 'none'
    })
    svg.querySelector('#vegas-moon-lit').setAttribute('d', scene.moonPath)
    svg
      .querySelector('#vegas-moon-phase')
      .setAttribute('transform', scene.moonTransform)
  })

  const isLive =
    preview.minutes === null &&
    preview.weather === 'live' &&
    preview.moon === 'tonight'
  const change = changes => setPreview(current => ({ ...current, ...changes }))
  const shownMinutes = time ? Math.floor(getVegasMinutes(time)) : 720

  return (
    <main className="vegas-page">
      <PageMeta
        title="Live Vegas | Quinton Jason"
        description="An illustrated Las Vegas skyline that follows the real time, weather and moon phase in Las Vegas."
      />
      <section className="page-hero">
        <div className="container">
          <p className="section-heading__eyebrow">SVG experiment</p>
          <h1>Live Vegas</h1>
          <p>
            This skyline matches Las Vegas right now: the sun, the moon, the
            clouds and the weather. It began as a demo in my SVG talk, and I
            rebuilt it with SVG, CSS and plain JavaScript.
          </p>
        </div>
      </section>

      <section className="home-section">
        <div className="container">
          <div
            className="vegas-scene"
            data-weather={weather.state}
            data-motion={hasMotion ? 'on' : 'off'}
            role="img"
            aria-label={`The Welcome to Fabulous Las Vegas sign in front of the Strip${
              scene
                ? `, ${scene.isNight ? 'at night' : 'by day'} ${
                    WEATHER_PHRASES[weather.state]
                  }`
                : ''
            }.`}
          >
            <div ref={artwork} />
            {artworkStatus === 'failed' && <img src={FALLBACK_IMAGE} alt="" />}
            <noscript>
              <img src={FALLBACK_IMAGE} alt="" />
            </noscript>
          </div>

          <div className="vegas-bar">
            <p role="status">
              {isLive ? 'Live from Las Vegas' : 'Showing a preview'}
            </p>
            <div className="vegas-actions">
              <button
                type="button"
                className="button button--primary"
                onClick={() => setIsPlayingDay(!isPlayingDay)}
              >
                {isPlayingDay ? 'Stop the day' : 'Play a full day'}
              </button>
              <button
                type="button"
                className="button button--secondary"
                onClick={() => setHasMotion(!hasMotion)}
              >
                {hasMotion ? 'Pause motion' : 'Turn on motion'}
              </button>
            </div>
          </div>

          <dl className="vegas-facts">
            <div>
              <dt>Time</dt>
              <dd>{time ? formatTime(time) : '…'}</dd>
            </div>
            <div>
              <dt>Weather</dt>
              <dd>{describeWeather(preview.weather, weather, weatherStatus)}</dd>
            </div>
            <div>
              <dt>Wind</dt>
              <dd>
                {preview.weather !== 'live' || weatherStatus === 'ready'
                  ? describeWind(weather)
                  : '…'}
              </dd>
            </div>
            <div>
              <dt>Sun</dt>
              <dd>
                {sunTimes
                  ? `Up ${formatTime(sunTimes.sunrise)}, down ${formatTime(
                      sunTimes.sunset
                    )}`
                  : '…'}
              </dd>
            </div>
            <div>
              <dt>Moon</dt>
              <dd>
                {moon
                  ? `${moon.name}, ${Math.round(moon.illumination * 100)}% lit`
                  : '…'}
              </dd>
            </div>
          </dl>

          <fieldset className="vegas-controls">
            <legend>Try another sky</legend>
            <div className="vegas-control vegas-control--time">
              <label htmlFor="vegas-time">Time of day</label>
              <input
                id="vegas-time"
                type="range"
                min="0"
                max="1439"
                step="1"
                value={shownMinutes}
                aria-valuetext={time ? formatTime(time) : undefined}
                onChange={event => {
                  setIsPlayingDay(false)
                  change({ minutes: Number(event.target.value) })
                }}
              />
            </div>
            <div className="vegas-control">
              <label htmlFor="vegas-weather">Weather</label>
              <select
                id="vegas-weather"
                value={preview.weather}
                onChange={event => change({ weather: event.target.value })}
              >
                <option value="live">Live weather</option>
                {Object.entries(PREVIEW_WEATHER).map(([value, { label }]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div className="vegas-control">
              <label htmlFor="vegas-moon">Moon</label>
              <select
                id="vegas-moon"
                value={preview.moon}
                onChange={event => change({ moon: event.target.value })}
              >
                {MOON_CHOICES.map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              className="button button--secondary"
              onClick={() => {
                setIsPlayingDay(false)
                setPreview(LIVE)
              }}
            >
              Back to live
            </button>
          </fieldset>

          <p className="vegas-note">
            A designer I worked with drew the artwork. I directed the day and
            night versions so I could animate between them, and wrote the code.
          </p>
          <p className="vegas-note">
            The moon shows its real phase, but stays in one spot instead of
            rising and setting. Weather data by{' '}
            <a href="https://open-meteo.com/">Open-Meteo</a>. More demos are on
            the <Link to="/about/">about page</Link>.
          </p>
        </div>
      </section>
    </main>
  )
}

export default Vegas
