import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import App from './App'
import Login from './Login'
import Templates from './Templates'
import NavBar from './components/NavBar'

export default function Root() {
  const [token, setToken] = useState(() => localStorage.getItem('token'))
  const [view, setView] = useState('dashboard')

  useEffect(() => {
    const expired = () => setToken(null)
    window.addEventListener('auth-expired', expired)
    return () => window.removeEventListener('auth-expired', expired)
  }, [])

  const handleLogin = (newToken) => {
    localStorage.setItem('token', newToken)
    setToken(newToken)
    setView('dashboard')
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    setToken(null)
  }

  if (!token) return <Login onLogin={handleLogin} />

  return (
    <div>
      <NavBar view={view} onChange={setView} onLogout={handleLogout} />
      <motion.div key={view} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        {view === 'dashboard' ? <App /> : <Templates />}
      </motion.div>
    </div>
  )
}