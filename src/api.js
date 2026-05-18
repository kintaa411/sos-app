import axios from 'axios'

const API = axios.create({
  baseURL: 'http://localhost:5000/api'
})

// Ajouter le token automatiquement à chaque requête
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token')
  if (token) {
    req.headers.Authorization = `Bearer ${token}`
  }
  return req
})

// Auth
export const register = (data) => API.post('/auth/register', data)
export const login = (data) => API.post('/auth/login', data)

// Signalements
export const createSignalement = (data) => API.post('/signalements', data)
export const getSignalements = () => API.get('/signalements')
export const updateSignalement = (id, data) => API.put(`/signalements/${id}`, data)
export const deleteSignalement = (id) => API.delete(`/signalements/${id}`)