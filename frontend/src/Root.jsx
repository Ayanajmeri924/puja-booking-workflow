import { useEffect, useState } from 'react'
import App from './App'
import Login from './Login'

export default function Root() {
  const [token, setToken] = useState(() => localStorage.getItem('token'))

  useEffect(() => {
    const expired = () => setToken(null)
    window.addEventListener('auth-expired', expired)
    return () => window.removeEventListener('auth-expired', expired)
  }, [])

  const handleLogin = (newToken) => {
    localStorage.setItem('token', newToken)
    setToken(newToken)
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    setToken(null)
  }

  if (!token) return <Login onLogin={handleLogin} />
  return <App onLogout={handleLogout} />
}