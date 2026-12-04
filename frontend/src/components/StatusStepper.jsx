import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { STEPS, stepIndex } from '../constants'

export default function StatusStepper({ status }) {
  const current = stepIndex(status)
  const last = STEPS.length - 1
  const progress = (current / last) * 100

  return (
    <div className="relative pb-2 pt-1">
      {/* track */}
      <div className="absolute left-10 right-10 top-7 h-1 rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-500"
          initial={false}
          animate={{ width: `${progress}%` }}
          transition={{ type: 'spring', stiffness: 70, damping: 18 }}
        />
      </div>

      <div className="relative flex justify-between">
        {STEPS.map((step, i) => {
          const Icon = step.icon
          const done = i < current || current === last
          const active = i === current && current !== last

          return (
            <div key={step.key} className="flex w-20 flex-col items-center text-center">
              <div className="relative">
                {active && (
                  <span className="absolute inset-0 animate-ping rounded-full bg-amber-400/40" />
                )}
                <motion.div
                  initial={false}
                  animate={{ scale: active ? 1.12 : 1 }}
                  className={`relative flex h-14 w-14 items-center justify-center rounded-full border-2 transition-colors duration-500 ${
                    done
                      ? 'border-amber-300 bg-gradient-to-br from-amber-400 to-orange-500 text-[#2b0f05]'
                      : active
                        ? 'border-amber-300 bg-[#3a1608] text-amber-300 shadow-[0_0_25px_rgba(251,191,36,0.55)]'
                        : 'border-white/15 bg-white/5 text-white/40'
                  }`}
                >
                  {done ? <Check size={24} strokeWidth={3} /> : <Icon size={22} />}
                </motion.div>
              </div>
              <span
                className={`mt-2 text-[11px] font-medium leading-tight ${
                  done || active ? 'text-amber-200' : 'text-white/40'
                }`}
              >
                {step.label}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}