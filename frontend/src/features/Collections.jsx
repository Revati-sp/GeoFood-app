import { useState, useMemo } from 'react'
import { getCollectionsWithRestaurants, mockRestaurants, getCheapestFromMenu } from './mockData'
import { useGeoFood } from './GeoFoodContext'
import { RestaurantDetail } from './RestaurantDetail'

export function Collections() {
  const { favorites, toggleFavorite } = useGeoFood()
  const [selectedCollectionId, setSelectedCollectionId] = useState(null)
  const [selectedRestaurant, setSelectedRestaurant] = useState(null)

  const collections = useMemo(
    () =>
      getCollectionsWithRestaurants().map((col) => ({
        ...col,
        restaurants: col.getRestaurants(mockRestaurants, getCheapestFromMenu),
      })),
    [],
  )

  const currentCollection = selectedCollectionId
    ? collections.find((c) => c.id === selectedCollectionId)
    : null
  const isFavorite = (restaurantId) => favorites.some((r) => r.id === restaurantId)

  return (
    <div className="panel">
      <section className="panel-section">
        <header className="section-header">
          <h2>Collections</h2>
          <p className="section-subtitle">
            Browse curated lists – cheap eats, best rated, quick bite, date night, and deals.
          </p>
        </header>

        <div className="collections-grid">
          {collections.map((col) => (
            <button
              key={col.id}
              type="button"
              className={`collection-card ${selectedCollectionId === col.id ? 'collection-card--active' : ''}`}
              onClick={() => {
                setSelectedCollectionId(col.id)
                setSelectedRestaurant(null)
              }}
            >
              <h3 className="collection-card-title">{col.title}</h3>
              <p className="collection-card-desc">{col.description}</p>
              <span className="collection-card-count">{col.restaurants.length} places</span>
            </button>
          ))}
        </div>
      </section>

      {currentCollection && (
        <section className="panel-section">
          <header className="section-header section-header--compact">
            <h3>{currentCollection.title}</h3>
            <p className="section-subtitle">{currentCollection.description}</p>
          </header>

          {currentCollection.restaurants.length === 0 ? (
            <div className="alert alert--warning">
              No restaurants in this collection nearby. Try expanding your location or check back later.
            </div>
          ) : (
            <ul className="list list--cards">
              {currentCollection.restaurants.map((restaurant) => (
                <li key={restaurant.id} className="card card--result">
                  <div className="card-main">
                    <div className="card-header">
                      <h4>{restaurant.name}</h4>
                      {restaurant.offers?.length > 0 && (
                        <span className="card-offer-badge">
                          {restaurant.offers.length} offer{restaurant.offers.length !== 1 ? 's' : ''}
                        </span>
                      )}
                      <button
                        type="button"
                        className={`icon-button ${isFavorite(restaurant.id) ? 'icon-button--active' : ''}`}
                        onClick={() => toggleFavorite(restaurant)}
                        aria-label={isFavorite(restaurant.id) ? 'Remove from favorites' : 'Save to favorites'}
                      >
                        {isFavorite(restaurant.id) ? '★' : '☆'}
                      </button>
                    </div>
                    <p className="text-muted">
                      {restaurant.cuisine} · {restaurant.priceRange} · {restaurant.rating.toFixed(1)} ★
                    </p>
                    <p>
                      From <strong>${(restaurant.cheapestPrice ?? getCheapestFromMenu(restaurant).cheapestPrice).toFixed(2)}</strong>{' '}
                      · {restaurant.distanceMiles} miles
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
              ))}
            </ul>
          )}
        </section>
      )}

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
