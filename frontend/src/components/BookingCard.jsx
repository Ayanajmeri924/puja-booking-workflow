import { motion } from 'framer-motion'
import { ChevronRight, Loader2, PartyPopper, Phone } from 'lucide-react'
import { STEPS, stepIndex } from '../constants'
import StatusStepper from './StatusStepper'

export default function BookingCard({ booking, onAdvance, busy }) {
  const idx = stepIndex(booking.status)
  const isLast = idx === STEPS.length - 1
  const next = STEPS[idx + 1]

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -3 }}
      className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-xl backdrop-blur-md"
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-white">{booking.devoteeName}</h3>
          <p className="text-sm text-amber-300">{booking.pujaName}</p>
          <p className="mt-1 flex items-center gap-1 text-xs text-white/50">
            <Phone size={12} /> +{booking.phone}
          </p>
        </div>
        <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold tracking-wide text-amber-300">
          {booking.bookingCode}
        </span>
      </div>

      <StatusStepper status={booking.status} />

      <motion.button
        whileTap={{ scale: 0.97 }}
        whileHover={isLast || busy ? {} : { scale: 1.02 }}
        disabled={isLast || busy}
        onClick={() => onAdvance(booking.id)}
        className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
          isLast
            ? 'cursor-default bg-emerald-500/15 text-emerald-300'
            : 'bg-gradient-to-r from-amber-400 to-orange-500 text-[#2b0f05] shadow-lg shadow-orange-500/20 disabled:opacity-60'
        }`}
      >
        {busy ? (
          <Loader2 size={18} className="animate-spin" />
        ) : isLast ? (
          <>
            <PartyPopper size={18} /> Workflow complete
          </>
        ) : (
          <>
            Move to: {next.label} <ChevronRight size={18} />
          </>
        )}
      </motion.button>
    </motion.div>
  )
}