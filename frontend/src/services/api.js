const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export async function fetchMenuItems() {
  const response = await fetch(`${API_URL}/api/menu`)
  if (!response.ok) {
    throw new Error('Could not load the menu')
  }
  return response.json()
}

// Sends email and password. Returns { token, user } or throws an Error with a readable message.
export async function loginRequest(email, password) {
  let response
  try {
    response = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
  } catch {
    throw new Error('Cannot reach the server. Please try again.')
  }

  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(data.message || 'Login failed')
  }
  return data
}