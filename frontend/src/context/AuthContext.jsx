import { createContext, useContext, useState } from 'react'
import { loginRequest } from '../services/api'

const AuthContext = createContext(null)

// Read the saved login safely (localStorage can be blocked).
function readSaved() {
  try {
    const token = localStorage.getItem('token')
    const user = JSON.parse(localStorage.getItem('user') || 'null')
    return token && user ? { token, user } : { token: null, user: null }
  } catch {
    return { token: null, user: null }
  }
}

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(readSaved)

  async function login(email, password) {
    const data = await loginRequest(email, password)
    setAuth({ token: data.token, user: data.user })
    try {
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
    } catch {
      // Saving failed: the login still works until the page is refreshed.
    }
  }

  function logout() {
    setAuth({ token: null, user: null })
    try {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    } catch {
      // ignore
    }
  }

  return (
    <AuthContext.Provider value={{ ...auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// A shortcut any component can use: const { user, login, logout } = useAuth()
export function useAuth() {
  return useContext(AuthContext)
}