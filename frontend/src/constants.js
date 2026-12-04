import { CalendarCheck, Flame, Sparkles, Video } from 'lucide-react'

export const STEPS = [
  { key: 'BOOKING_CONFIRMED', label: 'Booking Confirmed', icon: CalendarCheck },
  { key: 'PUJA_STARTED', label: 'Puja Started', icon: Flame },
  { key: 'PUJA_COMPLETED', label: 'Puja Completed', icon: Sparkles },
  { key: 'VIDEO_AVAILABLE', label: 'Video Available', icon: Video },
]

export const stepIndex = (status) => STEPS.findIndex((s) => s.key === status)