import { motion } from 'framer-motion'
import { LayoutDashboard, LogOut, MessageSquareText } from 'lucide-react'

const TABS = [
  { key: 'dashboard', label: 'Bookings', icon: LayoutDashboard },
  { key: 'templates', label: 'Templates', icon: MessageSquareText },
]

export default function NavBar({ view, onChange, onLogout }) {
  return (
    <nav className="sticky top-0 z-40 border-b border-white/10 bg-[#120808]/80 font-sans backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2">
        <div className="flex gap-1">
          {TABS.map((tab) => {
            const Icon = tab.icon
            const active = view === tab.key
            return (
              <button
                key={tab.key}
                onClick={() => onChange(tab.key)}
                className={`relative rounded-lg px-4 py-2 text-sm font-medium transition ${
                  active ? 'text-amber-300' : 'text-white/50 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-lg border border-amber-400/20 bg-amber-400/10"
                  />
                )}
                <span className="relative flex items-center gap-2">
                  <Icon size={16} /> {tab.label}
                </span>
              </button>
            )
          })}
        </div>

        <button
          onClick={onLogout}
          className="flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-white/80 hover:bg-white/10"
        >
          <LogOut size={16} /> Logout
        </button>
      </div>
    </nav>
  )
}