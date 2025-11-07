import axios from 'axios'

// CHANGE this to your backend URL if needed
export const BACKEND_BASE = 'http://localhost:5000'

export const api = axios.create({
  withCredentials: true, 
  baseURL: BACKEND_BASE,
  timeout: 30000,
})

export function setAuthToken(token) {
  if (token) api.defaults.headers.common['Authorization'] = `Bearer ${token}`
  else delete api.defaults.headers.common['Authorization']
}
