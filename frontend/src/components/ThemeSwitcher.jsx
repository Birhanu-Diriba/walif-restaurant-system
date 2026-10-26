import { useEffect, useState } from 'react'

// The themes a visitor can choose. "value" must match the data-theme names in index.css.
// "default" means: no data-theme attribute, so the Berbere & Gold default is used.
const themes = [
  { value: 'default', label: 'Berbere' },
  { value: 'emerald', label: 'Emerald' },
  { value: 'midnight', label: 'Midnight' },
  { value: 'burgundy', label: 'Burgundy' },
  { value: 'light', label: 'Light' },
]

// Read the saved choice safely (localStorage can be blocked in private mode).
function getSavedTheme() {
  try {
    return localStorage.getItem('theme') || 'default'
  } catch {
    return 'default'
  }
}

// Apply a theme to the whole page.
function applyTheme(value) {
  if (value === 'default') {
    delete document.documentElement.dataset.theme
  } else {
    document.documentElement.dataset.theme = value
  }
}

function ThemeSwitcher() {
  const [theme, setTheme] = useState(getSavedTheme)

  // Whenever the theme changes: apply it to the page and save it.
  useEffect(() => {
    applyTheme(theme)
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // Saving failed (private mode). The theme still works until refresh.
    }
  }, [theme])

  return (
    <div>
      <label htmlFor="theme-select" className="sr-only">
        Choose website theme
      </label>
      <select
        id="theme-select"
        value={theme}
        onChange={(e) => setTheme(e.target.value)}
        className="rounded-md border border-brand-gold/40 bg-brand-card px-2 py-1 text-sm text-brand-cream focus:border-brand-gold focus:outline-none"
      >
        {themes.map((t) => (
          <option key={t.value} value={t.value}>
            {t.label}
          </option>
        ))}
      </select>
    </div>
  )
}

export default ThemeSwitcher