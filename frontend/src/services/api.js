const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

// ---------- Public ----------

export async function fetchMenuItems() {
  const response = await fetch(`${API_URL}/api/menu`)
  if (!response.ok) {
    throw new Error('Could not load the menu')
  }
  return response.json()
}

export async function fetchSettings() {
  const response = await fetch(`${API_URL}/api/settings`)
  if (!response.ok) throw new Error('Could not load settings')
  return response.json()
}

export async function fetchPromotions() {
  const response = await fetch(`${API_URL}/api/promotions`)
  if (!response.ok) throw new Error('Could not load offers')
  return response.json()
}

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

// ---------- Login ----------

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

// ---------- Owner only ----------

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

// Menu
export const createMenuItem = (token, item) => authRequest('/api/menu', 'POST', token, item)
export const updateMenuItem = (token, id, changes) => authRequest(`/api/menu/${id}`, 'PUT', token, changes)
export const deleteMenuItem = (token, id) => authRequest(`/api/menu/${id}`, 'DELETE', token)

// Settings
export const updateSettings = (token, settings) => authRequest('/api/settings', 'PUT', token, settings)

// Promotions
export const fetchAllPromotions = (token) => authRequest('/api/promotions/all', 'GET', token)
export const createPromotion = (token, p) => authRequest('/api/promotions', 'POST', token, p)
export const updatePromotion = (token, id, changes) => authRequest(`/api/promotions/${id}`, 'PUT', token, changes)
export const deletePromotion = (token, id) => authRequest(`/api/promotions/${id}`, 'DELETE', token)

// Reservations
export const fetchReservations = (token, status) =>
  authRequest(`/api/reservations${status ? `?status=${status}` : ''}`, 'GET', token)
export const setReservationStatus = (token, id, status) =>
  authRequest(`/api/reservations/${id}/status`, 'PATCH', token, { status })

// Image upload (sends a file, so no JSON Content-Type)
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

export async function sendContactMessage(data) {
  let response
  try {
    response = await fetch(`${API_URL}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
  } catch {
    throw new Error('Cannot reach the server. Please call us instead.')
  }
  const result = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(result.message || 'Could not send the message')
  return result
}

export const fetchMessages = (token) => authRequest('/api/contact', 'GET', token)
export const setMessageRead = (token, id, read) =>
  authRequest(`/api/contact/${id}/read`, 'PATCH', token, { read })