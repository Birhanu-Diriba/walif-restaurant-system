// One place that knows the backend address.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export async function fetchMenuItems() {
  const response = await fetch(`${API_URL}/api/menu`)
  if (!response.ok) {
    throw new Error('Could not load the menu')
  }
  return response.json()
}