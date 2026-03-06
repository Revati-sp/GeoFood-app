# GeoFood Restaurant

GeoFood Restaurant is a location-aware restaurant discovery and ordering platform. It lets users find nearby restaurants on a map, view menus, place orders for delivery or pickup, and track their order status in real time.

## Vision

Build a modern, mobile-friendly web application where:
- Customers can quickly discover restaurants around them using geolocation.
- Restaurants can manage menus, opening hours, and incoming orders.
- Admins can view analytics such as popular dishes, peak order times, and locations with highest demand.

## Core Features (MVP)

- User geolocation to show nearby restaurants.
- Interactive map view (e.g., markers for restaurants).
- Restaurant detail pages (menu, photos, ratings, opening hours).
- Cart and checkout flow (basic order placement).
- Simple restaurant panel to add/edit menu items.

## Suggested Tech Stack

- **Frontend**: React + Vite (TypeScript), React Router, a map library (e.g., Leaflet or Mapbox GL), and a UI component library (e.g., MUI or Tailwind CSS).
- **Backend**: Node.js with Express or Java Spring Boot REST APIs.
- **Database**: PostgreSQL (relational data for restaurants, menus, orders).
- **Location Services**: Browser Geolocation API + a map provider for tiles and geocoding.

## Project Structure (proposed)

```text
GeoFoodRestaurant/
  backend/          # REST APIs, business logic
  frontend/         # React SPA
  docs/             # Diagrams, API specs, UI mockups
  README.md
```

## Next Steps

- Initialize `frontend/` (e.g., `npm create vite@latest frontend -- --template react`).
- Initialize `backend/` (Express or Spring Boot).
- Design database schema for restaurants, menus, users, and orders.
- Define REST API endpoints for search, restaurant details, and order handling.

