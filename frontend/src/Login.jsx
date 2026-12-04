import { useState } from 'react'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Loader2, Lock, User } from 'lucide-react'
import { login } from './api'

const inputClass =
  'w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-11 pr-11 text-sm text-white placeholder-white/30 outline-none transition focus:border-amber-400/60 focus:bg-white/10'

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const data = await login(username, password)
      onLogin(data.token)
    } catch (err) {
      setError(
        err.response?.data?.error ||
          (err.response ? 'Login failed' : "Can't reach the backend. Is Spring Boot running?"),
      )
      setLoading(false)
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden p-4 font-sans">
      <motion.div
        className="pointer-events-none fixed -left-32 top-20 h-96 w-96 rounded-full bg-orange-600/20 blur-3xl"
        animate={{ y: [0, 40, 0], x: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="pointer-events-none fixed -right-32 bottom-0 h-96 w-96 rounded-full bg-amber-500/15 blur-3xl"
        animate={{ y: [0, -40, 0], x: [0, -20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.form
        onSubmit={submit}
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 120, damping: 16 }}
        className="relative w-full max-w-sm rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl"
      >
        <div className="mb-6 text-center">
          <motion.div
            className="mb-3 inline-block text-6xl"
            animate={{ rotate: [-6, 6, -6], scale: [1, 1.1, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            🪔
          </motion.div>
          <h1 className="font-display bg-gradient-to-r from-amber-200 via-amber-400 to-orange-500 bg-clip-text text-2xl font-bold text-transparent">
            Admin Login
          </h1>
          <p className="mt-1 text-sm text-white/50">Puja Booking Workflow</p>
        </div>

        <div className="space-y-3">
          <div className="relative">
            <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              required
              autoFocus
              className={inputClass}
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="relative">
            <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              required
              type={showPassword ? 'text' : 'password'}
              className={inputClass}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {error && (
          <motion.p
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: [0, -6, 6, -4, 4, 0] }}
            className="mt-3 text-sm text-red-400"
          >
            {error}
          </motion.p>
        )}

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          disabled={loading}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-4 py-3 font-semibold text-[#2b0f05] shadow-lg shadow-orange-500/30 disabled:opacity-60"
        >
          {loading ? <Loader2 size={18} className="animate-spin" /> : 'Sign in'}
        </motion.button>
      </motion.form>
    </div>
  )
}