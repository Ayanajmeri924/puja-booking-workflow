import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, BellRing, CheckCheck } from 'lucide-react'

const formatTime = (iso) =>
  new Date(iso).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })

export default function NotificationFeed({ logs }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md">
      <div className="mb-4 flex items-center gap-2">
        <BellRing size={18} className="text-amber-300" />
        <h2 className="font-semibold text-white">Notification history</h2>
        <span className="ml-auto flex items-center gap-1.5 text-xs text-emerald-300">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> live
        </span>
      </div>

      <div className="max-h-[70vh] space-y-4 overflow-y-auto pr-1">
        {logs.length === 0 && (
          <p className="py-10 text-center text-sm text-white/40">
            No messages yet. Create a booking and watch them appear here.
          </p>
        )}

        <AnimatePresence initial={false}>
          {logs.map((log) => (
            <motion.div
              key={log.id}
              layout
              initial={{ opacity: 0, x: 40, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            >
              <div className="mb-1 flex items-center justify-between text-[11px] text-white/50">
                <span>
                  {log.bookingCode} · {log.devoteeName}
                </span>
                <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] uppercase tracking-wide">
                  {log.channel}
                </span>
              </div>

              <div className="ml-auto max-w-[92%] rounded-2xl rounded-tr-sm bg-[#005c4b] px-3 py-2 text-sm text-white shadow">
                <p className="whitespace-pre-wrap">{log.message}</p>
                <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-white/60">
                  {formatTime(log.sentAt)}
                  {log.success ? (
                    <CheckCheck size={14} className="text-sky-300" />
                  ) : (
                    <AlertCircle size={14} className="text-red-300" />
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}