import { useMemo, useState } from 'react'
import { SERVICE_MODES, mockRestaurants, getCheapestFromMenu } from './mockData'

const initialAlert = {
  foodType: 'Sushi',
  maxPrice: 12,
  radiusMiles: 1,
  serviceMode: SERVICE_MODES.PICKUP,
  activeDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
  startTime: '17:00',
  endTime: '21:00',
  enabled: true,
}

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export function DealWatch() {
  const [alerts, setAlerts] = useState([initialAlert])
  const [form, setForm] = useState(initialAlert)
  const [lastNotification, setLastNotification] = useState(null)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : name.includes('Price') || name.includes('radius') ? Number(value) : value,
    }))
  }

  const toggleDay = (day) => {
    setForm((prev) => {
      const exists = prev.activeDays.includes(day)
      return {
        ...prev,
        activeDays: exists
          ? prev.activeDays.filter((d) => d !== day)
          : [...prev.activeDays, day],
      }
    })
  }

  const handleSaveAlert = (e) => {
    e.preventDefault()
    setAlerts([form])
  }

  const currentTimeContext = useMemo(() => {
    const now = new Date()
    const dayIdx = now.getDay()
    const day = DAYS[(dayIdx + 6) % 7]
    const time = `${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes(),
    ).padStart(2, '0')}`
    return { day, time }
  }, [])

  const runSchedulerOnce = () => {
    const activeAlerts = alerts.filter((a) => a.enabled)
    if (activeAlerts.length === 0) {
      setLastNotification('No active alerts to evaluate.')
      return
    }

    const alert = activeAlerts[0]
    const { day, time } = currentTimeContext

    const withinDay = alert.activeDays.includes(day)
    const withinTime = alert.startTime <= time && time <= alert.endTime

    if (!withinDay || !withinTime) {
      setLastNotification(
        'No deals found right now. Your alert is active only during its configured days and time window.',
      )
      return
    }

    const normalizedFood = alert.foodType.trim().toLowerCase()

    const match = mockRestaurants.find((r) => {
      const { cheapestPrice } = getCheapestFromMenu(r)
      return (
        r.cuisine.toLowerCase().includes(normalizedFood) &&
        cheapestPrice <= alert.maxPrice &&
        r.distanceMiles <= alert.radiusMiles &&
        (alert.serviceMode ? r.serviceModes.includes(alert.serviceMode) : true)
      )
    })

    if (!match) {
      setLastNotification('No deals found that match your alert right now.')
      return
    }

    const { cheapestPrice } = getCheapestFromMenu(match)
    const message = `${match.cuisine} available for $${cheapestPrice.toFixed(
      2,
    )} – ${match.distanceMiles.toFixed(1)} miles away at ${match.name}.`
    setLastNotification(message)
  }

  return (
    <div className="panel">
      <section className="panel-section">
        <header className="section-header">
          <h2>Deal Watch & Price Alerts</h2>
          <p className="section-subtitle">
            Create automated alerts for specific food types below a price threshold within a radius
            and time window.
          </p>
        </header>

        <form className="grid-2 gap-md" onSubmit={handleSaveAlert}>
          <div className="field">
            <label htmlFor="foodType-alert">Food</label>
            <input
              id="foodType-alert"
              name="foodType"
              type="text"
              value={form.foodType}
              onChange={handleChange}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="maxPrice-alert">
              Maximum price
              <span className="field-hint">Up to ${form.maxPrice || 0}</span>
            </label>
            <input
              id="maxPrice-alert"
              name="maxPrice"
              type="number"
              min={1}
              step={0.5}
              value={form.maxPrice}
              onChange={handleChange}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="radiusMiles-alert">
              Radius
              <span className="field-hint">{form.radiusMiles || 0} miles</span>
            </label>
            <input
              id="radiusMiles-alert"
              name="radiusMiles"
              type="range"
              min={0.5}
              max={5}
              step={0.5}
              value={form.radiusMiles}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label htmlFor="serviceMode-alert">Service mode</label>
            <select
              id="serviceMode-alert"
              name="serviceMode"
              value={form.serviceMode}
              onChange={handleChange}
            >
              <option value="">Any</option>
              <option value={SERVICE_MODES.DINE_IN}>Dine-in</option>
              <option value={SERVICE_MODES.PICKUP}>Pickup</option>
              <option value={SERVICE_MODES.DELIVERY}>Delivery</option>
            </select>
          </div>

          <div className="field field--full">
            <label>Active days</label>
            <div className="pill-toggle">
              {DAYS.map((day) => (
                <button
                  key={day}
                  type="button"
                  className={`pill-button pill-button--small ${
                    form.activeDays.includes(day) ? 'pill-button--active' : ''
                  }`}
                  onClick={() => toggleDay(day)}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <label htmlFor="startTime-alert">Start time</label>
            <input
              id="startTime-alert"
              name="startTime"
              type="time"
              value={form.startTime}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label htmlFor="endTime-alert">End time</label>
            <input
              id="endTime-alert"
              name="endTime"
              type="time"
              value={form.endTime}
              onChange={handleChange}
            />
          </div>

          <div className="field field--inline">
            <label htmlFor="enabled-alert">Alert enabled</label>
            <input
              id="enabled-alert"
              name="enabled"
              type="checkbox"
              checked={form.enabled}
              onChange={handleChange}
            />
          </div>

          <div className="field field--actions">
            <button type="submit" className="primary-button">
              Save alert
            </button>
            <button
              type="button"
              className="secondary-button"
              onClick={runSchedulerOnce}
              disabled={!form.enabled}
            >
              Simulate alert evaluation
            </button>
          </div>
        </form>
      </section>

      <section className="panel-section">
        <header className="section-header section-header--compact">
          <h3>Latest notification</h3>
        </header>
        {lastNotification ? (
          <div className="alert alert--info">{lastNotification}</div>
        ) : (
          <p className="text-muted">No notifications yet. Save an alert and simulate evaluation.</p>
        )}
      </section>
    </div>
  )
}

