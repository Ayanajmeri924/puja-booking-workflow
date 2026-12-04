import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, ClipboardList, Hourglass, Plus, WifiOff } from 'lucide-react'
import { advanceBooking, createBooking, getBookings, getNotifications } from './api'
import BookingCard from './components/BookingCard'
import NewBookingForm from './components/NewBookingForm'
import NotificationFeed from './components/NotificationFeed'

export default function App() {
  const [bookings, setBookings] = useState([])
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [busyId, setBusyId] = useState(null)
  const [showForm, setShowForm] = useState(false)

  const load = useCallback(async () => {
    try {
      const [b, n] = await Promise.all([getBookings(), getNotifications()])
      setBookings([...b].sort((x, y) => y.id - x.id))
      setLogs(n)
      setError('')
    } catch {
      setError("Can't reach the backend. Is Spring Boot running on port 8080?")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
    const timer = setInterval(load, 5000)
    return () => clearInterval(timer)
  }, [load])

  const handleAdvance = async (id) => {
    setBusyId(id)
    try {
      await advanceBooking(id)
      await load()
    } catch (e) {
      setError(e.response?.data?.error || 'Could not advance status')
    } finally {
      setBusyId(null)
    }
  }

  const handleCreate = async (form) => {
    await createBooking(form)
    setShowForm(false)
    await load()
  }

  const done = bookings.filter((b) => b.status === 'VIDEO_AVAILABLE').length
  const stats = [
    { label: 'Total bookings', value: bookings.length, icon: ClipboardList },
    { label: 'In progress', value: bookings.length - done, icon: Hourglass },
    { label: 'Completed', value: done, icon: CheckCircle2 },
  ]

  return (
    <div className="relative min-h-screen overflow-hidden font-sans">
      {/* floating glow orbs */}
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

      <div className="relative mx-auto max-w-7xl px-4 py-8">
        {/* header */}
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <motion.span
              className="text-4xl"
              animate={{ rotate: [-6, 6, -6], scale: [1, 1.1, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              🪔
            </motion.span>
            <div>
              <h1 className="font-display bg-gradient-to-r from-amber-200 via-amber-400 to-orange-500 bg-clip-text text-3xl font-bold text-transparent">
                Puja Booking Workflow
              </h1>
              <p className="text-sm text-white/50">Admin dashboard · status changes trigger WhatsApp messages</p>
            </div>
          </div>

{/*           <motion.button */}
{/*             whileHover={{ scale: 1.05 }} */}
{/*             whileTap={{ scale: 0.95 }} */}
{/*             onClick={() => setShowForm(true)} */}
{/*             className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-5 py-3 font-semibold text-[#2b0f05] shadow-lg shadow-orange-500/30" */}
{/*           > */}
{/*             <Plus size={18} /> New Booking */}
{/*           </motion.button> */}
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowForm(true)}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-5 py-3 font-semibold text-[#2b0f05] shadow-lg shadow-orange-500/30"
            >
              <Plus size={18} /> New Booking
            </motion.button>

{/*             <motion.button */}
{/*               whileHover={{ scale: 1.05 }} */}
{/*               whileTap={{ scale: 0.95 }} */}
{/*               onClick={onLogout} */}
{/*               className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-medium text-white/80 hover:bg-white/10" */}
{/*             > */}
{/*               <LogOut size={16} /> Logout */}
{/*             </motion.button> */}
          </div>
        </header>

        {/* error banner */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mb-6 flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
            >
              <WifiOff size={16} /> {error}
            </motion.div>
          )}
        </AnimatePresence>

        {/* stats */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {stats.map((s, i) => {
            const Icon = s.icon
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md"
              >
                <div className="rounded-xl bg-amber-400/15 p-3 text-amber-300">
                  <Icon size={22} />
                </div>
                <div>
                  <p className="text-2xl font-bold">{s.value}</p>
                  <p className="text-xs text-white/50">{s.label}</p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* main grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          <section className="space-y-5 lg:col-span-3">
            {loading && <p className="text-white/50">Loading bookings…</p>}

            {!loading && bookings.length === 0 && !error && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="rounded-2xl border border-dashed border-white/15 p-12 text-center text-white/50"
              >
                No bookings yet. Click <b className="text-amber-300">New Booking</b> to create the first one 🙏
              </motion.div>
            )}

            <AnimatePresence>
              {bookings.map((b) => (
                <BookingCard
                  key={b.id}
                  booking={b}
                  busy={busyId === b.id}
                  onAdvance={handleAdvance}
                />
              ))}
            </AnimatePresence>
          </section>

          <aside className="lg:col-span-2">
            <div className="lg:sticky lg:top-6">
              <NotificationFeed logs={logs} />
            </div>
          </aside>
        </div>
      </div>

      <AnimatePresence>
        {showForm && <NewBookingForm onClose={() => setShowForm(false)} onCreate={handleCreate} />}
      </AnimatePresence>
    </div>
  )
}