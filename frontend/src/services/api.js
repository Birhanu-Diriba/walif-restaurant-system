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

// Helper for owner-only requests. Sends the token and returns JSON or throws a readable error.
async function authRequest(path, method, token, body) {
  let response
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new Error('Cannot reach the server. Please try again.')
  }
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.message || 'Request failed')
  return data
}

export const createMenuItem = (token, item) => authRequest('/api/menu', 'POST', token, item)
export const updateMenuItem = (token, id, changes) => authRequest(`/api/menu/${id}`, 'PUT', token, changes)
export const deleteMenuItem = (token, id) => authRequest(`/api/menu/${id}`, 'DELETE', token)

// Uploads one image file. Returns the web address of the stored image.
export async function uploadImage(token, file) {
  const formData = new FormData()
  formData.append('image', file)

  let response
  try {
    response = await fetch(`${API_URL}/api/upload`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    })
  } catch {
    throw new Error('Cannot reach the server. Please try again.')
  }
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.message || 'Upload failed')
  return data.url
}

export async function fetchSettings() {
  const response = await fetch(`${API_URL}/api/settings`)
  if (!response.ok) throw new Error('Could not load settings')
  return response.json()
}

export const updateSettings = (token, settings) => authRequest('/api/settings', 'PUT', token, settings)
export async function fetchPromotions() {
  const response = await fetch(`${API_URL}/api/promotions`)
  if (!response.ok) throw new Error('Could not load offers')
  return response.json()
}

export const fetchAllPromotions = (token) => authRequest('/api/promotions/all', 'GET', token)
export const createPromotion = (token, p) => authRequest('/api/promotions', 'POST', token, p)
export const updatePromotion = (token, id, changes) => authRequest(`/api/promotions/${id}`, 'PUT', token, changes)
export const deletePromotion = (token, id) => authRequest(`/api/promotions/${id}`, 'DELETE', token)

// Sends a reservation request. Returns { message, reference, status } or throws a readable error.
export async function createReservation(data) {
  let response
  try {
    response = await fetch(`${API_URL}/api/reservations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
  } catch {
    throw new Error('Cannot reach the server. Please call us to reserve.')
  }
  const result = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(result.message || 'Could not send the request')
  return result
}