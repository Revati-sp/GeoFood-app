import { useGeoFood } from './GeoFoodContext'
import { getCheapestFromMenu } from './mockData'

export function Favorites() {
  const { favorites } = useGeoFood()

  return (
    <div className="panel">
      <section className="panel-section">
        <header className="section-header">
          <h2>Saved Favorites</h2>
          <p className="section-subtitle">
            Quickly revisit restaurants you have saved from search results or detail pages.
          </p>
        </header>

        {favorites.length === 0 ? (
          <p className="text-muted">
            You haven&apos;t saved any favorites yet. Use the star icon on a restaurant card to save
            it here.
          </p>
        ) : (
          <ul className="list list--cards">
            {favorites.map((restaurant) => (
              <li key={restaurant.id} className="card card--result">
                <div className="card-main">
                  <h4>{restaurant.name}</h4>
                  <p className="text-muted">
                    {restaurant.cuisine} • {restaurant.priceRange}
                  </p>
                  <p>
                    From{' '}
                    <strong>
                      $
                      {getCheapestFromMenu(restaurant).cheapestPrice.toFixed(2)}
                    </strong>{' '}
                    · {restaurant.distanceMiles} miles away
                  </p>
                  <p className="text-muted">{restaurant.address}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}

