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

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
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
    ? await response.json() as T | ApiError | null
    : null

  if (!response.ok) {
    const message = (body as ApiError | null)?.message
    throw new Error(message || `Request failed with status ${response.status}`)
  }

  return body as T
}

export const login = (username: string, password: string) =>
  request<User>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ name: username, password })
  })

export const register = (
  username: string,
  password: string,
  passwordConfirmation: string
) => request<User>('/auth/signup', {
  method: 'POST',
  body: JSON.stringify({
    name: username,
    password,
    passwordConfirmation
  })
})

export const logout = () => request<null>('/auth/logout', { method: 'POST' })

export const getTrackers = () => request<Tracker[]>('/trackers')

export const createTracker = (title: string, description: string) =>
  request<Tracker>('/trackers/new', {
    method: 'POST',
    body: JSON.stringify({ title, description })
  })

export const deleteTracker = (id: string) =>
  request<null>(`/trackers/${encodeURIComponent(id)}`, { method: 'DELETE' })

export const addTrackerCompletion = (id: string) =>
  request<null>(`/trackers/${encodeURIComponent(id)}/complete`, {
    method: 'POST',
    body: JSON.stringify({})
  })

export const removeTrackerCompletion = (id: string) =>
  request<null>(`/trackers/${encodeURIComponent(id)}/completion`, {
    method: 'DELETE',
    body: JSON.stringify({})
  })
