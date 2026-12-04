import { useState } from 'react'
import { motion } from 'framer-motion'
import { Loader2, Send, X } from 'lucide-react'

const PUJAS = [
  'Satyanarayan Puja',
  'Ganesh Puja',
  'Lakshmi Puja',
  'Rudrabhishek',
  'Maha Mrityunjaya Jaap',
]

const inputClass =
  'w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition focus:border-amber-400/60 focus:bg-white/10'

export default function NewBookingForm({ onClose, onCreate }) {
  const [form, setForm] = useState({ devoteeName: '', phone: '', pujaName: '' })
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      await onCreate(form)
    } catch (err) {
      setError(err.response?.data?.error || 'Could not create booking')
      setSaving(false)
    }
  }

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.form
        onClick={(e) => e.stopPropagation()}
        onSubmit={submit}
        initial={{ scale: 0.9, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 30, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 220, damping: 22 }}
        className="w-full max-w-md rounded-3xl border border-white/10 bg-[#1c0d0a] p-6 shadow-2xl"
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-amber-300">New Puja Booking</h2>
          <button type="button" onClick={onClose} className="text-white/50 hover:text-white">
            <X size={20} />
          </button>
        </div>

        <div className="space-y-3">
          <input
            required
            className={inputClass}
            placeholder="Devotee name"
            value={form.devoteeName}
            onChange={update('devoteeName')}
          />
          <input
            required
            className={inputClass}
            placeholder="WhatsApp number with country code (919876543210)"
            value={form.phone}
            onChange={update('phone')}
          />
          <input
            required
            list="puja-list"
            className={inputClass}
            placeholder="Puja name"
            value={form.pujaName}
            onChange={update('pujaName')}
          />
          <datalist id="puja-list">
            {PUJAS.map((p) => (
              <option key={p} value={p} />
            ))}
          </datalist>
        </div>

        {error && <p className="mt-3 text-sm text-red-400">{error}</p>}

        <motion.button
          whileTap={{ scale: 0.97 }}
          disabled={saving}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-4 py-3 font-semibold text-[#2b0f05] disabled:opacity-60"
        >
          {saving ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
          Confirm booking
        </motion.button>
      </motion.form>
    </motion.div>
  )
}