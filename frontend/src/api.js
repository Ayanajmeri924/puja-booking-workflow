import axios from 'axios'

//const api = axios.create({ baseURL: 'http://localhost:8080/api' })
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
})
// attach the token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// if the token is missing/expired, send the user back to the login screen
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && !err.config.url.includes('/auth/login')) {
      localStorage.removeItem('token')
      window.dispatchEvent(new Event('auth-expired'))
    }
    return Promise.reject(err)
  },
)

export const login = (username, password) =>
  api.post('/auth/login', { username, password }).then((r) => r.data)

export const getBookings = () => api.get('/bookings').then((r) => r.data)
export const createBooking = (data) => api.post('/bookings', data).then((r) => r.data)
export const advanceBooking = (id) => api.post(`/bookings/${id}/advance`).then((r) => r.data)
export const getNotifications = () => api.get('/notifications').then((r) => r.data)
export const getTemplates = () => api.get('/templates').then((r) => r.data)
export const updateTemplate = (id, messageTemplate) =>
  api.put(`/templates/${id}`, { messageTemplate }).then((r) => r.data)