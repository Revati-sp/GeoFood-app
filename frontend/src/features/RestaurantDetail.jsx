import { useState } from 'react'
import { SERVICE_MODES, getCheapestFromMenu } from './mockData'
import { useGeoFood } from './GeoFoodContext'

export function RestaurantDetail({ restaurant, onClose }) {
  const {
    toggleFavorite,
    favorites,
    reviews,
    addReview,
    addReservation,
  } = useGeoFood()
  const [reviewRating, setReviewRating] = useState(5)
  const [reviewText, setReviewText] = useState('')
  const [reviewSubmitted, setReviewSubmitted] = useState(false)
  const [reserveDate, setReserveDate] = useState('')
  const [reserveTime, setReserveTime] = useState('18:00')
  const [reserveParty, setReserveParty] = useState(2)
  const [reserveName, setReserveName] = useState('')
  const [reservePhone, setReservePhone] = useState('')
  const [reservationDone, setReservationDone] = useState(null)
  const [shareCopied, setShareCopied] = useState(false)

  const favorite = favorites.some((r) => r.id === restaurant.id)
  const restaurantReviews = reviews[restaurant.id] || []
  const reviewCount = restaurantReviews.length
  const displayRating = restaurant.rating
  const hasDineIn = restaurant.serviceModes?.includes(SERVICE_MODES.DINE_IN)
  const offers = restaurant.offers || []

  const openMaps = () => {
    const query = encodeURIComponent(restaurant.address)
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank')
  }
  const openPickup = () => {
    window.alert('Pickup flow would open the restaurant pickup page or phone dialer.')
  }
  const openDelivery = () => {
    window.alert('Delivery flow would redirect to a delivery partner or in-app checkout.')
  }

  const handleSubmitReview = (e) => {
    e.preventDefault()
    addReview(restaurant.id, reviewRating, reviewText)
    setReviewSubmitted(true)
    setReviewText('')
  }

  const handleSubmitReservation = (e) => {
    e.preventDefault()
    addReservation(
      restaurant.id,
      restaurant.name,
      reserveDate,
      reserveTime,
      reserveParty,
      reserveName,
      reservePhone,
    )
    setReservationDone({ date: reserveDate, time: reserveTime, partySize: reserveParty })
  }

  const handleShare = async () => {
    const url = `${window.location.origin}${window.location.pathname}#restaurant/${restaurant.id}`
    try {
      await navigator.clipboard.writeText(url)
      setShareCopied(true)
      setTimeout(() => setShareCopied(false), 2000)
    } catch {
      window.prompt('Copy this link:', url)
    }
  }

  return (
    <div className="detail-card">
      <div className="detail-header">
        <div>
          <h4>{restaurant.name}</h4>
          <p className="text-muted">
            {restaurant.address} · {restaurant.distanceMiles} miles away
          </p>
        </div>
        <div className="detail-header-actions">
          <button
            type="button"
            className="text-button"
            onClick={handleShare}
            title="Share restaurant"
          >
            {shareCopied ? '✓ Link copied!' : 'Share'}
          </button>
          <button type="button" className="text-button" onClick={onClose}>
            Close
          </button>
        </div>
      </div>

      {offers.length > 0 && (
        <div className="detail-offers">
          <h4 className="detail-menu-title">Offers & Promotions</h4>
          <ul className="offers-list">
            {offers.map((offer) => (
              <li key={offer.id} className="offer-item">
                <span className="offer-badge">Offer</span>
                <strong>{offer.title}</strong>
                <p className="text-muted small-text">{offer.description}</p>
                <button type="button" className="text-button small-text">
                  Use this offer
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <dl className="detail-grid">
        <div>
          <dt>Cheapest item</dt>
          <dd>
            {(() => {
              const { cheapestItemLabel, cheapestPrice } = getCheapestFromMenu(restaurant)
              return `${cheapestItemLabel} – $${cheapestPrice.toFixed(2)}`
            })()}
          </dd>
        </div>
        <div>
          <dt>ZIP</dt>
          <dd>{restaurant.zipCode || '—'}</dd>
        </div>
        <div>
          <dt>Price range</dt>
          <dd>{restaurant.priceRange}</dd>
        </div>
        <div>
          <dt>Rating</dt>
          <dd>{displayRating.toFixed(1)} / 5{reviewCount > 0 && ` (${reviewCount} review${reviewCount !== 1 ? 's' : ''})`}</dd>
        </div>
        <div>
          <dt>Opening hours</dt>
          <dd>{restaurant.openingHours}</dd>
        </div>
        <div>
          <dt>Service modes</dt>
          <dd>
            {restaurant.serviceModes
              ?.map((mode) => {
                if (mode === SERVICE_MODES.DINE_IN) return 'Dine-in'
                if (mode === SERVICE_MODES.PICKUP) return 'Pickup'
                if (mode === SERVICE_MODES.DELIVERY) return 'Delivery'
                return mode
              })
              .join(' • ') || '—'}
          </dd>
        </div>
      </dl>

      {restaurant.menu && restaurant.menu.length > 0 && (
        <div className="detail-menu">
          <h4 className="detail-menu-title">Menu</h4>
          {restaurant.menu.map((cat) => (
            <div key={cat.category} className="menu-category">
              <h5 className="menu-category-name">{cat.category}</h5>
              <ul className="menu-items">
                {(cat.items || []).map((item) => (
                  <li key={item.id} className="menu-item">
                    <span className="menu-item-name">{item.name}</span>
                    <span className="menu-item-price">${item.price.toFixed(2)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      <div className="detail-section">
        <h4 className="detail-menu-title">Reviews</h4>
        {restaurantReviews.length > 0 ? (
          <ul className="reviews-list">
            {restaurantReviews.map((rev) => (
              <li key={rev.id} className="review-item">
                <div className="review-meta">
                  <span className="review-stars">{'★'.repeat(rev.rating)}{'☆'.repeat(5 - rev.rating)}</span>
                  <span className="text-muted small-text">
                    {rev.userName} · {new Date(rev.date).toLocaleDateString()}
                  </span>
                </div>
                {rev.text && <p className="review-text">{rev.text}</p>}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted small-text">No reviews yet. Be the first to review!</p>
        )}
        {!reviewSubmitted ? (
          <form className="review-form" onSubmit={handleSubmitReview}>
            <label>
              Your rating
              <select
                value={reviewRating}
                onChange={(e) => setReviewRating(Number(e.target.value))}
                className="review-rating-select"
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>{n} ★</option>
                ))}
              </select>
            </label>
            <label>
              Your review (optional)
              <textarea
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="How was your experience?"
                rows={2}
                className="review-textarea"
              />
            </label>
            <button type="submit" className="secondary-button">Submit review</button>
          </form>
        ) : (
          <p className="alert alert--success small-text">Thanks! Your review has been posted.</p>
        )}
      </div>

      {hasDineIn && (
        <div className="detail-section">
          <h4 className="detail-menu-title">Reserve a table</h4>
          {!reservationDone ? (
            <form className="reserve-form" onSubmit={handleSubmitReservation}>
              <div className="reserve-row">
                <label>
                  Date
                  <input
                    type="date"
                    value={reserveDate}
                    onChange={(e) => setReserveDate(e.target.value)}
                    required
                  />
                </label>
                <label>
                  Time
                  <input
                    type="time"
                    value={reserveTime}
                    onChange={(e) => setReserveTime(e.target.value)}
                  />
                </label>
                <label>
                  Party size
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={reserveParty}
                    onChange={(e) => setReserveParty(Number(e.target.value))}
                  />
                </label>
              </div>
              <div className="reserve-row">
                <label>
                  Name
                  <input
                    type="text"
                    value={reserveName}
                    onChange={(e) => setReserveName(e.target.value)}
                    placeholder="Your name"
                  />
                </label>
                <label>
                  Phone
                  <input
                    type="tel"
                    value={reservePhone}
                    onChange={(e) => setReservePhone(e.target.value)}
                    placeholder="(408) 555-0000"
                  />
                </label>
              </div>
              <button type="submit" className="secondary-button">Reserve table</button>
            </form>
          ) : (
            <div className="alert alert--success">
              Table reserved for {reservationDone.date} at {reservationDone.time} for {reservationDone.partySize} people.
            </div>
          )}
        </div>
      )}

      <div className="detail-actions">
        {hasDineIn && (
          <button type="button" className="primary-button" onClick={openMaps}>
            Dine-in (Open Maps)
          </button>
        )}
        {restaurant.serviceModes?.includes(SERVICE_MODES.PICKUP) && (
          <button type="button" className="secondary-button" onClick={openPickup}>
            Pickup
          </button>
        )}
        {restaurant.serviceModes?.includes(SERVICE_MODES.DELIVERY) && (
          <button type="button" className="secondary-button" onClick={openDelivery}>
            Delivery
          </button>
        )}
        <button
          type="button"
          className={`text-button ${favorite ? 'text-button--accent' : ''}`}
          onClick={() => toggleFavorite(restaurant)}
        >
          {favorite ? '★ Remove from favorites' : '☆ Save to favorites'}
        </button>
      </div>
    </div>
  )
}
