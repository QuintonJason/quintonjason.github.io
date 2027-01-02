/**
 * The sun, moon and weather behind the Live Vegas page. The sun and moon are
 * worked out here, so only the weather needs a network request.
 */
const LATITUDE = 36.1147
const LONGITUDE = -115.1728
const TIME_ZONE = 'America/Los_Angeles'

const WEATHER_TIMEOUT = 5000
const WEATHER_URL = `https://api.open-meteo.com/v1/forecast?latitude=${LATITUDE}&longitude=${LONGITUDE}&current=temperature_2m,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m&temperature_unit=fahrenheit&wind_speed_unit=mph`

const MINUTE = 60000
const DAY = 86400000
const LUNAR_MONTH = 29.530588853 // average days from new moon to new moon
const KNOWN_NEW_MOON = Date.UTC(2000, 0, 6, 18, 14)
const MOON_RADIUS = 58.48
const SUNRISE_ALTITUDE = -0.833 // the sun's top edge on the horizon

const toRadians = degrees => (degrees * Math.PI) / 180
const clamp = (value, min, max) => Math.min(max, Math.max(min, value))
const smoothstep = (from, to, value) => {
  const t = clamp((value - from) / (to - from), 0, 1)
  return t * t * (3 - 2 * t)
}
const mix = (from, to, amount) =>
  `rgb(${from
    .map((channel, i) => Math.round(channel + (to[i] - channel) * amount))
    .join(' ')})`

/* ---------- Time ---------- */

const clock = new Intl.DateTimeFormat('en-US', {
  timeZone: TIME_ZONE,
  hour: 'numeric',
  minute: '2-digit',
})
const clockParts = new Intl.DateTimeFormat('en-US', {
  timeZone: TIME_ZONE,
  hour: 'numeric',
  minute: 'numeric',
  hourCycle: 'h23',
})

export const formatTime = time => clock.format(time)

/** Minutes since midnight in Las Vegas. */
export const getVegasMinutes = time => {
  const parts = clockParts.formatToParts(time)
  const read = type => Number(parts.find(part => part.type === type).value)
  return read('hour') * 60 + read('minute')
}

/** The same Las Vegas day, at another time. */
export const atVegasMinutes = (time, minutes) =>
  time + (minutes - getVegasMinutes(time)) * MINUTE

/* ---------- Sun ---------- */

/** Degrees above the horizon, from the Astronomical Almanac's short formula. */
export const getSunAltitude = time => {
  const days = time / DAY + 2440587.5 - 2451545
  const anomaly = toRadians(357.529 + 0.98560028 * days)
  const longitude = toRadians(
    280.459 +
      0.98564736 * days +
      1.915 * Math.sin(anomaly) +
      0.02 * Math.sin(2 * anomaly)
  )
  const tilt = toRadians(23.439 - 0.00000036 * days)
  const rightAscension = Math.atan2(
    Math.cos(tilt) * Math.sin(longitude),
    Math.cos(longitude)
  )
  const declination = Math.asin(Math.sin(tilt) * Math.sin(longitude))
  const siderealDegrees =
    (18.697374558 + 24.06570982441908 * days) * 15 + LONGITUDE
  const hourAngle = toRadians(siderealDegrees) - rightAscension
  const latitude = toRadians(LATITUDE)
  const sine =
    Math.sin(latitude) * Math.sin(declination) +
    Math.cos(latitude) * Math.cos(declination) * Math.cos(hourAngle)
  return (Math.asin(sine) * 180) / Math.PI
}

/** Sunrise and sunset for the Las Vegas day that contains `time`. */
export const getSunTimes = time => {
  const midnight = atVegasMinutes(time - (time % MINUTE), 0)
  let sunrise
  let sunset
  let wasUp = false
  for (let minute = 0; minute < 1440; minute += 1) {
    const at = midnight + minute * MINUTE
    const isUp = getSunAltitude(at) > SUNRISE_ALTITUDE
    if (isUp && !wasUp) sunrise = at
    if (!isUp && wasUp) sunset = at
    wasUp = isUp
  }
  return { sunrise, sunset }
}

/* ---------- Moon ---------- */

/** `phase` runs 0 to 1: 0 new, 0.25 first quarter, 0.5 full, 0.75 last. */
export const describeMoon = phase => {
  const illumination = (1 - Math.cos(2 * Math.PI * phase)) / 2
  const near = target => Math.abs(phase - target) < 1 / LUNAR_MONTH
  let name = 'Waning crescent'
  if (near(0) || near(1)) name = 'New moon'
  else if (near(0.25)) name = 'First quarter'
  else if (near(0.5)) name = 'Full moon'
  else if (near(0.75)) name = 'Last quarter'
  else if (phase < 0.25) name = 'Waxing crescent'
  else if (phase < 0.5) name = 'Waxing gibbous'
  else if (phase < 0.75) name = 'Waning gibbous'
  return { phase, illumination, name }
}

export const getMoonPhase = time => {
  const days = (time - KNOWN_NEW_MOON) / DAY
  return describeMoon((((days / LUNAR_MONTH) % 1) + 1) % 1)
}

/**
 * The lit part: down the bright edge, then back up the line between light and
 * dark. From Las Vegas a growing moon is lit on the right.
 */
export const getMoonPath = phase => {
  const r = MOON_RADIUS
  const isWaxing = phase < 0.5
  const cosine = Math.cos(2 * Math.PI * phase)
  const rx = (r * Math.abs(cosine)).toFixed(2)
  const outer = isWaxing ? 1 : 0
  const inner = isWaxing === cosine > 0 ? 0 : 1
  return `M0,${-r}A${r},${r} 0 0 ${outer} 0,${r}A${rx},${r} 0 0 ${inner} 0,${-r}Z`
}

/* ---------- Weather ---------- */

const CLEAR = { state: 'clear', cover: 0, wind: 5, windFrom: 180 }

export const PREVIEW_WEATHER = {
  clear: { ...CLEAR, label: 'Clear' },
  cloudy: { ...CLEAR, state: 'cloudy', cover: 90, label: 'Cloudy' },
  fog: { ...CLEAR, state: 'fog', cover: 90, wind: 2, label: 'Foggy' },
  rain: { ...CLEAR, state: 'rain', cover: 100, wind: 14, label: 'Rain' },
  snow: { ...CLEAR, state: 'snow', cover: 100, label: 'Snow' },
  storm: { ...CLEAR, state: 'storm', cover: 100, wind: 25, label: 'Storm' },
}

/** Used until the live weather arrives, and if it never does. */
export const DEFAULT_WEATHER = PREVIEW_WEATHER.clear

/** Groups the WMO codes that Open-Meteo uses. */
export const readWeatherCode = code => {
  const between = (min, max) => code >= min && code <= max
  if (code >= 95) return { state: 'storm', label: 'Storm' }
  if (between(71, 77) || code === 85 || code === 86) {
    return { state: 'snow', label: 'Snow' }
  }
  if (between(51, 67) || between(80, 82)) {
    return { state: 'rain', label: 'Rain' }
  }
  if (code === 45 || code === 48) return { state: 'fog', label: 'Foggy' }
  if (code === 3) return { state: 'cloudy', label: 'Cloudy' }
  if (code === 2) return { state: 'cloudy', label: 'Partly cloudy' }
  return { state: 'clear', label: code === 1 ? 'Mostly clear' : 'Clear' }
}

export const fetchWeather = async () => {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), WEATHER_TIMEOUT)
  try {
    const response = await fetch(WEATHER_URL, { signal: controller.signal })
    if (!response.ok) throw new Error(`Weather failed: ${response.status}`)
    const { current } = await response.json()
    const values = [
      current.temperature_2m,
      current.weather_code,
      current.cloud_cover,
      current.wind_speed_10m,
      current.wind_direction_10m,
    ]
    if (!values.every(Number.isFinite)) throw new Error('Unexpected weather')
    const [temperature, code, cover, wind, windFrom] = values
    return { ...readWeatherCode(code), temperature, cover, wind, windFrom }
  } finally {
    clearTimeout(timer)
  }
}

const COMPASS = [
  'north',
  'northeast',
  'east',
  'southeast',
  'south',
  'southwest',
  'west',
  'northwest',
]

export const describeWind = ({ wind, windFrom }) => {
  const speed = Math.round(wind)
  if (speed < 1) return 'Calm'
  return `${speed} mph from the ${COMPASS[Math.round(windFrom / 45) % 8]}`
}

/* ---------- Scene ---------- */

const CLOUD_COUNT = 8

/** Everything the artwork needs for one moment, as CSS variables and a path. */
export const getScene = ({ time, sunTimes, weather, moon }) => {
  const altitude = getSunAltitude(time)
  const cover = weather.cover / 100
  const isWet = ['rain', 'snow', 'storm'].includes(weather.state)
  const night = 1 - smoothstep(-7, 3, altitude)
  const dusk = Math.exp(-(((altitude + 1) / 5) ** 2))

  // The view is north up the Strip, so the sun crosses from right to left. It
  // stays in the gap beside the sign, where it can be seen.
  const progress = clamp(
    (time - sunTimes.sunrise) / (sunTimes.sunset - sunTimes.sunrise),
    -0.1,
    1.1
  )
  const isWaxing = moon.phase < 0.5
  const eastward = -Math.sin(toRadians(weather.windFrom)) * weather.wind

  return {
    isNight: night > 0.5,
    clouds: Math.round(cover * CLOUD_COUNT),
    moonPath: getMoonPath(moon.phase),
    moonTransform: `translate(678 96.15) rotate(${isWaxing ? 24 : -24})`,
    variables: {
      '--vegas-day': 1 - night,
      '--vegas-night': night,
      // The night city sits behind the day one, and shows at its edges.
      '--vegas-night-city': Math.min(1, night * 12),
      '--vegas-dusk': dusk * (1 - cover * 0.6) * 0.9,
      '--vegas-stars': night * (1 - cover),
      '--vegas-moon': night * (1 - cover * 0.4),
      '--vegas-sun': (1 - night) * (1 - cover * 0.5),
      '--vegas-sun-x': `${790 - progress * 290}px`,
      '--vegas-sun-y': `${400 - Math.sin(progress * Math.PI) * 295}px`,
      '--vegas-veil': cover * (isWet ? 0.8 : 0.55),
      '--vegas-veil-color': mix([158, 168, 180], [34, 41, 58], night),
      '--vegas-cloud-color': mix(
        isWet ? [196, 202, 211] : [255, 255, 255],
        isWet ? [62, 70, 92] : [92, 104, 138],
        night
      ),
      '--vegas-wheel-color': mix([95, 93, 96], [194, 51, 102], night),
      '--vegas-drift': `${Math.round(900 / clamp(weather.wind, 4, 30))}s`,
      '--vegas-drift-direction': eastward < 0 ? 'reverse' : 'normal',
    },
  }
}
