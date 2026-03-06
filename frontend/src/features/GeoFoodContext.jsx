import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const GeoFoodContext = createContext(null)

export function GeoFoodContextProvider({ children }) {
  const [location, setLocation] = useState(null)
  const [locationError, setLocationError] = useState(null)
  const [locationPermissionAsked, setLocationPermissionAsked] = useState(false)
  const [favorites, setFavorites] = useState(() => {
    try {
      const raw = window.localStorage.getItem('geofood:favorites')
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })
  const [reviews, setReviews] = useState(() => {
    try {
      const raw = window.localStorage.getItem('geofood:reviews')
      return raw ? JSON.parse(raw) : {}
    } catch {
      return {}
    }
  })
  const [reservations, setReservations] = useState(() => {
    try {
      const raw = window.localStorage.getItem('geofood:reservations')
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem('geofood:favorites', JSON.stringify(favorites))
    } catch {
      // ignore
    }
  }, [favorites])
  useEffect(() => {
    try {
      window.localStorage.setItem('geofood:reviews', JSON.stringify(reviews))
    } catch {
      // ignore
    }
  }, [reviews])
  useEffect(() => {
    try {
      window.localStorage.setItem('geofood:reservations', JSON.stringify(reservations))
    } catch {
      // ignore
    }
  }, [reservations])

  const requestLocation = () => {
    setLocationPermissionAsked(true)
    if (!('geolocation' in navigator)) {
      setLocationError('Location services are not available in this browser.')
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        })
        setLocationError(null)
      },
      (err) => {
        setLocationError(err.message || 'Unable to retrieve location.')
      },
      {
        enableHighAccuracy: true,
        timeout: 8000,
      },
    )
  }

  const toggleFavorite = (restaurant) => {
    setFavorites((prev) => {
      const exists = prev.find((r) => r.id === restaurant.id)
      if (exists) {
        return prev.filter((r) => r.id !== restaurant.id)
      }
      return [...prev, restaurant]
    })
  }

  const addReview = (restaurantId, rating, text, userName = 'Guest') => {
    setReviews((prev) => {
      const list = prev[restaurantId] || []
      const next = {
        id: `rev-${Date.now()}`,
        rating: Number(rating),
        text: text || '',
        date: new Date().toISOString(),
        userName,
      }
      return { ...prev, [restaurantId]: [...list, next] }
    })
  }

  const addReservation = (restaurantId, restaurantName, date, time, partySize, name, phone) => {
    setReservations((prev) => [
      ...prev,
      {
        id: `res-${Date.now()}`,
        restaurantId,
        restaurantName,
        date,
        time,
        partySize: Number(partySize),
        name: name || '',
        phone: phone || '',
        createdAt: new Date().toISOString(),
      },
    ])
  }

  const value = useMemo(
    () => ({
      location,
      locationError,
      locationPermissionAsked,
      requestLocation,
      favorites,
      toggleFavorite,
      reviews,
      addReview,
      reservations,
      addReservation,
    }),
    [location, locationError, locationPermissionAsked, favorites, reviews, reservations],
  )

  return <GeoFoodContext.Provider value={value}>{children}</GeoFoodContext.Provider>
}

export function useGeoFood() {
  const ctx = useContext(GeoFoodContext)
  if (!ctx) {
    throw new Error('useGeoFood must be used within GeoFoodContextProvider')
  }
  return ctx
}

