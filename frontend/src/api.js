import axios from 'axios'

const api = axios.create({ baseURL: 'http://localhost:8080/api' })

export const getBookings = () => api.get('/bookings').then((r) => r.data)
export const createBooking = (data) => api.post('/bookings', data).then((r) => r.data)
export const advanceBooking = (id) => api.post(`/bookings/${id}/advance`).then((r) => r.data)
export const getNotifications = () => api.get('/notifications').then((r) => r.data)