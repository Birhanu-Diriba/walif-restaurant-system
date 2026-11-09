import { createContext, useContext, useEffect, useState } from 'react'
import { restaurant as fallback } from '../config/restaurant'
import { fetchSettings } from '../services/api'

const SettingsContext = createContext(fallback)

// Loads settings once. Until they arrive (or if the server is down),
// the values from restaurant.js are used, so the site never looks broken.
export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(fallback)

  useEffect(() => {
    fetchSettings()
      .then((data) => setSettings({ ...fallback, ...data, social: { ...fallback.social, ...data.social } }))
      .catch(() => {}) // keep the fallback
  }, [])

  return <SettingsContext.Provider value={settings}>{children}</SettingsContext.Provider>
}

export function useSettings() {
  return useContext(SettingsContext)
}