const API_BASE_URL = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '')

export interface User {
  id: string
  name: string
}

export interface Tracker {
  id: string
  title: string
  description?: string | null
  completedDays?: string[] | null
}

interface ApiError {
  message?: string
}

export const request = async (path: string, init: RequestInit = {}) => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    credentials: 'include',
    headers: {
      ...(init.body ? { 'Content-Type': 'application/json' } : {}),
      ...init.headers
    }
  })

  const contentType = response.headers.get('content-type') || ''
  const body = contentType.includes('application/json')
    ? await response.json()
    : null

  if (!response.ok) {
    const message = (body as ApiError | null)?.message
    throw new Error(message || `Request failed with status ${response.status}`)
  }

  return body
}

export const logout = () => request('/auth/logout', { method: 'POST' })

export const getTrackers = () => request('/trackers')

export const createTracker = (title: string, description: string) =>
  request('/trackers/new', {
    method: 'POST',
    body: JSON.stringify({ title, description })
  })

export const deleteTracker = (id: string) =>
  request(`/trackers/${encodeURIComponent(id)}`, { method: 'DELETE' })

export const addTrackerCompletion = (id: string) =>
  request(`/trackers/${encodeURIComponent(id)}/complete`, {
    method: 'POST',
    body: JSON.stringify({})
  })

export const removeTrackerCompletion = (id: string) =>
  request(`/trackers/${encodeURIComponent(id)}/completion`, {
    method: 'DELETE',
    body: JSON.stringify({})
  })
