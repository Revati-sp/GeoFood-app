import { useMemo, useState } from 'react'
import { SERVICE_MODES, mockRestaurants, getCheapestFromMenu } from './mockData'

const defaultHostFilters = {
  foodType: 'Chinese',
  budget: 15,
  serviceMode: SERVICE_MODES.DINE_IN,
  time: '19:00',
}

const initialParticipants = [
  { id: 'host', name: 'You (Host)', area: 'Downtown San Jose', distanceBias: 0 },
  { id: 'friend-a', name: 'Friend A', area: 'North San Jose', distanceBias: 0.4 },
  { id: 'friend-b', name: 'Friend B', area: 'South San Jose', distanceBias: -0.3 },
]

export function EatWithFriends() {
  const [filters, setFilters] = useState(defaultHostFilters)
  const [participants, setParticipants] = useState(initialParticipants)
  const [newFriendName, setNewFriendName] = useState('')
  const [newFriendArea, setNewFriendArea] = useState('')
  const [linkGenerated, setLinkGenerated] = useState(false)
  const [proposedRestaurant, setProposedRestaurant] = useState(null)
  const [votes, setVotes] = useState({})

  const shareableLink = linkGenerated
    ? 'https://geofood.app/session/abc123 (demo link)'
    : 'Generate a link to invite friends.'

  const handleFilterChange = (e) => {
    const { name, value } = e.target
    setFilters((prev) => ({
      ...prev,
      [name]: name === 'budget' ? Number(value) : value,
    }))
  }

  const handleAddFriend = () => {
    if (!newFriendName || !newFriendArea) return
    setParticipants((prev) => [
      ...prev,
      {
        id: `friend-${prev.length + 1}`,
        name: newFriendName,
        area: newFriendArea,
        distanceBias: 0,
      },
    ])
    setNewFriendName('')
    setNewFriendArea('')
  }

  const fairnessRankedOptions = useMemo(() => {
    const normalizedFood = filters.foodType.trim().toLowerCase()

    const candidates = mockRestaurants.filter((r) => {
      const { cheapestPrice } = getCheapestFromMenu(r)
      const matchesFood = r.cuisine.toLowerCase().includes(normalizedFood)
      const matchesBudget = cheapestPrice <= filters.budget
      const matchesService = r.serviceModes.includes(filters.serviceMode)
      return matchesFood && matchesBudget && matchesService
    })

    return candidates
      .map((restaurant) => {
        const { cheapestPrice } = getCheapestFromMenu(restaurant)
        return { restaurant, cheapestPrice }
      })
      .map(({ restaurant, cheapestPrice }) => {
        const distances = participants.map((p) =>
          Math.max(0.1, restaurant.distanceMiles + p.distanceBias),
        )
        const avg =
          distances.reduce((acc, value) => acc + value, 0) / Math.max(distances.length, 1)
        const variance =
          distances.reduce((acc, value) => acc + (value - avg) ** 2, 0) /
          Math.max(distances.length, 1)

        const fairnessScore = 1 / (1 + variance)
        return {
          restaurant,
          cheapestPrice,
          fairnessScore,
          avgDistance: avg,
        }
      })
      .sort((a, b) => {
        if (b.fairnessScore !== a.fairnessScore) {
          return b.fairnessScore - a.fairnessScore
        }
        if (a.cheapestPrice !== b.cheapestPrice) {
          return a.cheapestPrice - b.cheapestPrice
        }
        return a.avgDistance - b.avgDistance
      })
  }, [filters, participants])

  const handlePropose = (option) => {
    setProposedRestaurant(option.restaurant)
    setVotes({})
  }

  const handleVote = (participantId, value) => {
    setVotes((prev) => ({
      ...prev,
      [participantId]: value,
    }))
  }

  const voteSummary = useMemo(() => {
    const values = Object.values(votes)
    const yes = values.filter((v) => v === 'yes').length
    const no = values.filter((v) => v === 'no').length
    const total = participants.length
    const majorityApproved = yes > total / 2
    return { yes, no, total, majorityApproved }
  }, [votes, participants.length])

  return (
    <div className="panel">
      <section className="panel-section">
        <header className="section-header">
          <h2>Eat With Friends</h2>
          <p className="section-subtitle">
            Create a shared session, gather locations, and find options that are both affordable and
            fair to everyone.
          </p>
        </header>

        <div className="grid-2 gap-md">
          <div>
            <h3 className="section-subtitle-heading">Meetup settings</h3>
            <div className="field">
              <label htmlFor="foodType-friends">Food type</label>
              <input
                id="foodType-friends"
                name="foodType"
                type="text"
                value={filters.foodType}
                onChange={handleFilterChange}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="budget-friends">
                Budget (per person)
                <span className="field-hint">Under ${filters.budget || 0}</span>
              </label>
              <input
                id="budget-friends"
                name="budget"
                type="number"
                min={1}
                step={0.5}
                value={filters.budget}
                onChange={handleFilterChange}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="serviceMode-friends">Service mode</label>
              <select
                id="serviceMode-friends"
                name="serviceMode"
                value={filters.serviceMode}
                onChange={handleFilterChange}
              >
                <option value={SERVICE_MODES.DINE_IN}>Dine-in</option>
                <option value={SERVICE_MODES.PICKUP}>Pickup</option>
                <option value={SERVICE_MODES.DELIVERY}>Delivery</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="time-friends">Preferred time</label>
              <input
                id="time-friends"
                name="time"
                type="time"
                value={filters.time}
                onChange={handleFilterChange}
              />
            </div>

            <div className="field field--actions">
              <button
                type="button"
                className="primary-button"
                onClick={() => setLinkGenerated(true)}
              >
                {linkGenerated ? 'Link Generated' : 'Generate invite link'}
              </button>
            </div>
            <p className="text-muted small-text">{shareableLink}</p>
          </div>

          <div>
            <h3 className="section-subtitle-heading">Participants & locations</h3>
            <ul className="list list--simple">
              {participants.map((p) => (
                <li key={p.id}>
                  <strong>{p.name}</strong> – {p.area}
                </li>
              ))}
            </ul>
            <div className="field-group-inline">
              <input
                type="text"
                placeholder="Friend name"
                value={newFriendName}
                onChange={(e) => setNewFriendName(e.target.value)}
              />
              <input
                type="text"
                placeholder="Area / neighborhood"
                value={newFriendArea}
                onChange={(e) => setNewFriendArea(e.target.value)}
              />
              <button type="button" className="secondary-button" onClick={handleAddFriend}>
                Add friend
              </button>
            </div>
            <p className="text-muted small-text">
              In a real session, friends would join via the invite link and share their GPS or
              neighborhood.
            </p>
          </div>
        </div>
      </section>

      <section className="panel-section">
        <header className="section-header section-header--compact">
          <h3>Fair options</h3>
          <p className="section-subtitle">
            Ranked by fairness (balanced travel distance) and then price.
          </p>
        </header>

        {fairnessRankedOptions.length === 0 ? (
          <div className="alert alert--warning">
            No suitable results. Try increasing budget, changing food type, or switching service
            mode.
          </div>
        ) : (
          <ul className="list list--cards">
            {fairnessRankedOptions.map((option) => (
              <li key={option.restaurant.id} className="card card--result">
                <div className="card-main">
                  <h4>{option.restaurant.name}</h4>
                  <p className="text-muted">
                    {option.restaurant.cuisine} • From $
                    {option.cheapestPrice.toFixed(2)} • Avg distance ~
                    {option.avgDistance.toFixed(1)} miles
                  </p>
                  <p className="text-muted">
                    Fairness score: {option.fairnessScore.toFixed(2)} (lower distance variance is
                    better)
                  </p>
                </div>
                <div className="card-actions">
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => handlePropose(option)}
                  >
                    Propose to group
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {proposedRestaurant && (
        <section className="panel-section">
          <header className="section-header section-header--compact">
            <h3>Group voting</h3>
          </header>

          <p>
            Proposed restaurant: <strong>{proposedRestaurant.name}</strong>
          </p>

          <table className="table">
            <thead>
              <tr>
                <th>Participant</th>
                <th>Vote</th>
              </tr>
            </thead>
            <tbody>
              {participants.map((p) => (
                <tr key={p.id}>
                  <td>{p.name}</td>
                  <td>
                    <div className="pill-toggle">
                      <button
                        type="button"
                        className={`pill-button pill-button--small ${
                          votes[p.id] === 'yes' ? 'pill-button--active' : ''
                        }`}
                        onClick={() => handleVote(p.id, 'yes')}
                      >
                        Yes
                      </button>
                      <button
                        type="button"
                        className={`pill-button pill-button--small ${
                          votes[p.id] === 'no' ? 'pill-button--active' : ''
                        }`}
                        onClick={() => handleVote(p.id, 'no')}
                      >
                        No
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="text-muted small-text">
            Votes: {voteSummary.yes} Yes / {voteSummary.no} No (out of {voteSummary.total})
          </p>

          {voteSummary.majorityApproved ? (
            <div className="alert alert--success">
              Majority approved! Everyone can now open navigation to {proposedRestaurant.name}.
            </div>
          ) : (
            <div className="alert alert--info">
              Waiting for majority. Once more than half of participants vote Yes, the meetup is
              confirmed.
            </div>
          )}
        </section>
      )}
    </div>
  )
}

