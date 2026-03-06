import { useState, useMemo } from 'react'
import { SERVICE_MODES, simulateSearch, getCheapestFromMenu } from './mockData'
import { useGeoFood } from './GeoFoodContext'
import { RestaurantDetail } from './RestaurantDetail'

const SERVICE_MODE_OPTIONS = [
  { id: '', label: 'Any' },
  { id: SERVICE_MODES.DINE_IN, label: 'Dine-in' },
  { id: SERVICE_MODES.PICKUP, label: 'Pickup' },
  { id: SERVICE_MODES.DELIVERY, label: 'Delivery' },
]

export function CheapestSearch() {
  const {
    location,
    requestLocation,
    locationError,
    locationPermissionAsked,
    favorites,
    toggleFavorite,
  } = useGeoFood()
  const [form, setForm] = useState({
    foodType: 'Chinese',
    budget: 10,
    distance: 2,
    serviceMode: '',
    manualCity: '',
  })
  const [usingManualLocation, setUsingManualLocation] = useState(false)
  const [isSearching, setIsSearching] = useState(false)
  const [results, setResults] = useState([])
  const [error, setError] = useState(null)
  const [selectedRestaurant, setSelectedRestaurant] = useState(null)
  const [sortBy, setSortBy] = useState('price') // 'price' | 'rating' | 'distance'

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: name === 'budget' || name === 'distance' ? Number(value) : value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSearching(true)
    setError(null)
    setSelectedRestaurant(null)

    setTimeout(() => {
      try {
        if (!usingManualLocation && !location && locationPermissionAsked) {
          throw new Error('Location permission denied. Please enter a city or ZIP code.')
        }

        const manualInput = (form.manualCity || '').trim()
        const isZip = /^\d{5}$/.test(manualInput)
        const city = usingManualLocation
          ? isZip
            ? ''
            : manualInput || 'San Jose'
          : 'San Jose'
        const zipCode = usingManualLocation && isZip ? manualInput : ''

        const data = simulateSearch({
          foodType: form.foodType,
          maxPrice: form.budget,
          maxDistanceMiles: form.distance,
          serviceMode: form.serviceMode || null,
          city,
          zipCode,
        })

        if (data.length === 0) {
          setResults([])
          setError(
            'No restaurants found under your budget within the selected radius. Try increasing budget, expanding radius, or changing service mode.',
          )
        } else {
          setResults(data)
          setSortBy('price')
        }
      } catch (err) {
        setError(err.message || 'Service temporarily unavailable.')
      } finally {
        setIsSearching(false)
      }
    }, 600)
  }

  const sortedResults = useMemo(() => {
    const list = results.map((r) => ({
      ...r,
      cheapestPrice: r.cheapestPrice ?? getCheapestFromMenu(r).cheapestPrice,
    }))
    if (sortBy === 'price') return list.sort((a, b) => a.cheapestPrice - b.cheapestPrice)
    if (sortBy === 'rating') return list.sort((a, b) => b.rating - a.rating)
    if (sortBy === 'distance') return list.sort((a, b) => a.distanceMiles - b.distanceMiles)
    return list
  }, [results, sortBy])

  const cheapestOverall = sortedResults[0] || null

  const isFavorite = (restaurantId) =>
    favorites.some((restaurant) => restaurant.id === restaurantId)

  return (
    <div className="panel">
      <section className="panel-section">
        <header className="section-header">
          <h2>Cheapest Food Search Near Me</h2>
          <p className="section-subtitle">
            Search by food type, budget, and distance. Results are sorted by lowest price, then
            distance.
          </p>
        </header>

        <form className="grid-2 gap-md" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="foodType">Food type</label>
            <input
              id="foodType"
              name="foodType"
              type="text"
              value={form.foodType}
              onChange={handleChange}
              placeholder="e.g. Chinese, Sushi, Pizza"
              required
            />
          </div>

          <div className="field">
            <label htmlFor="budget">
              Budget (max price)
              <span className="field-hint">Under ${form.budget || 0}</span>
            </label>
            <input
              id="budget"
              name="budget"
              type="number"
              min={1}
              step={0.5}
              value={form.budget}
              onChange={handleChange}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="distance">
              Distance radius (miles)
              <span className="field-hint">{form.distance || 0} miles</span>
            </label>
            <input
              id="distance"
              name="distance"
              type="range"
              min={0.5}
              max={5}
              step={0.5}
              value={form.distance}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label htmlFor="serviceMode">Service mode</label>
            <select
              id="serviceMode"
              name="serviceMode"
              value={form.serviceMode}
              onChange={handleChange}
            >
              {SERVICE_MODE_OPTIONS.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="field field--full">
            <div className="location-toggle">
              <button
                type="button"
                className={`pill-button ${
                  !usingManualLocation ? 'pill-button--active' : ''
                }`}
                onClick={() => {
                  setUsingManualLocation(false)
                  requestLocation()
                }}
              >
                Use my GPS location
              </button>
              <button
                type="button"
                className={`pill-button ${
                  usingManualLocation ? 'pill-button--active' : ''
                }`}
                onClick={() => setUsingManualLocation(true)}
              >
                Enter city / ZIP manually
              </button>
            </div>

            {usingManualLocation ? (
              <input
                className="mt-xs"
                type="text"
                name="manualCity"
                placeholder="e.g. San Jose or 95112"
                value={form.manualCity}
                onChange={handleChange}
                required
              />
            ) : (
              <p className="field-note">
                {location
                  ? 'Using your current GPS location.'
                  : 'Tap "Use my GPS location" to request access.'}
              </p>
            )}

            {locationError && !usingManualLocation && (
              <p className="field-error">{locationError}</p>
            )}
          </div>

          <div className="field field--actions">
            <button type="submit" className="primary-button" disabled={isSearching}>
              {isSearching ? 'Searching…' : 'Search'}
            </button>
          </div>
        </form>
      </section>

      <section className="panel-section">
        <header className="section-header section-header--compact">
          <h3>Results</h3>
          {cheapestOverall && (
            <p className="section-subtitle">
              Cheapest match: <strong>{cheapestOverall.name}</strong> – $
              {cheapestOverall.cheapestPrice.toFixed(2)} ({cheapestOverall.distanceMiles} miles)
            </p>
          )}
        </header>

        {error && <div className="alert alert--warning">{error}</div>}

        {sortedResults.length > 0 && (
          <div className="results-toolbar">
            <span className="results-sort-label">Sort by:</span>
            <div className="pill-toggle">
              {[
                { id: 'price', label: 'Price' },
                { id: 'rating', label: 'Rating' },
                { id: 'distance', label: 'Distance' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`pill-button pill-button--small ${sortBy === opt.id ? 'pill-button--active' : ''}`}
                  onClick={() => setSortBy(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {sortedResults.length > 0 ? (
          <ul className="list list--cards">
            {sortedResults.map((restaurant) => {
              const favorite = isFavorite(restaurant.id)
              return (
                <li key={restaurant.id} className="card card--result">
                  <div className="card-main">
                    <div className="card-header">
                      <h4>{restaurant.name}</h4>
                      {restaurant.offers?.length > 0 && (
                        <span className="card-offer-badge">{restaurant.offers.length} offer{restaurant.offers.length !== 1 ? 's' : ''}</span>
                      )}
                      <button
                        type="button"
                        className={`icon-button ${favorite ? 'icon-button--active' : ''}`}
                        onClick={() => toggleFavorite(restaurant)}
                        aria-label={favorite ? 'Remove from favorites' : 'Save to favorites'}
                      >
                        {favorite ? '★' : '☆'}
                      </button>
                    </div>
                    <p className="text-muted">
                      {restaurant.cuisine} • {restaurant.priceRange}
                    </p>
                    <p>
                      From{' '}
                      <strong>
                        $
                        {(restaurant.cheapestPrice ?? getCheapestFromMenu(restaurant).cheapestPrice).toFixed(
                          2,
                        )}
                      </strong>{' '}
                      · {restaurant.distanceMiles} miles away
                    </p>
                    <p className="text-muted">
                      Rating: {restaurant.rating.toFixed(1)} ·{' '}
                      {restaurant.serviceModes
                        .map((mode) => {
                          if (mode === SERVICE_MODES.DINE_IN) return 'Dine-in'
                          if (mode === SERVICE_MODES.PICKUP) return 'Pickup'
                          if (mode === SERVICE_MODES.DELIVERY) return 'Delivery'
                          return mode
                        })
                        .join(' • ')}
                    </p>
                  </div>
                  <div className="card-actions">
                    <button
                      type="button"
                      className="secondary-button"
                      onClick={() => setSelectedRestaurant(restaurant)}
                    >
                      View details
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
        ) : (
          !error && <p className="text-muted">Run a search to see restaurants here.</p>
        )}
      </section>

      {selectedRestaurant && (
        <section className="panel-section">
          <header className="section-header section-header--compact">
            <h3>Restaurant Details</h3>
          </header>
          <RestaurantDetail
            restaurant={selectedRestaurant}
            onClose={() => setSelectedRestaurant(null)}
          />
        </section>
      )}
    </div>
  )
}

