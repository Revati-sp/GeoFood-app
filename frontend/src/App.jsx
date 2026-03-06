import './App.css'

import { useState } from 'react'
import { CheapestSearch } from './features/CheapestSearch'
import { EatWithFriends } from './features/EatWithFriends'
import { DealWatch } from './features/DealWatch'
import { Favorites } from './features/Favorites'
import { Collections } from './features/Collections'
import { GeoFoodContextProvider } from './features/GeoFoodContext'

const TABS = [
  { id: 'cheapest', label: 'Cheapest Near Me' },
  { id: 'collections', label: 'Collections' },
  { id: 'friends', label: 'Eat With Friends' },
  { id: 'dealWatch', label: 'Deal Watch' },
  { id: 'favorites', label: 'Favorites' },
]

function App() {
  const [activeTab, setActiveTab] = useState('cheapest')

  return (
    <GeoFoodContextProvider>
      <div className="app-shell">
        <header className="app-header">
          <div>
            <h1 className="app-title">GeoFood</h1>
            <p className="app-subtitle">
              Find the cheapest bite near you – or meet friends halfway.
            </p>
          </div>
        </header>

        <nav className="app-nav">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`nav-tab ${activeTab === tab.id ? 'nav-tab--active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <main className="app-main">
          {activeTab === 'cheapest' && <CheapestSearch />}
          {activeTab === 'collections' && <Collections />}
          {activeTab === 'friends' && <EatWithFriends />}
          {activeTab === 'dealWatch' && <DealWatch />}
          {activeTab === 'favorites' && <Favorites />}
        </main>
      </div>
    </GeoFoodContextProvider>
  )
}

export default App
