import { request } from '@/api'

export const login = (username: string, password: string) =>
  request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ name: username, password })
  })

export const register = (
  username: string,
  password: string,
  passwordConfirmation: string
) => request('/auth/signup', {
  method: 'POST',
  body: JSON.stringify({
    name: username,
    password,
    passwordConfirmation
  })
})
