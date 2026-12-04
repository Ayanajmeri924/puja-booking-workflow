import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Check, CheckCheck, Loader2, RotateCcw, Save } from 'lucide-react'
import { getTemplates, updateTemplate } from './api'
import { STEPS } from './constants'

const SAMPLE = {
  devotee_name: 'Ramesh Sharma',
  puja_name: 'Satyanarayan Puja',
  booking_id: 'BK-2026-0001',
}
const CHIPS = Object.keys(SAMPLE)

const renderPreview = (text) =>
  text.replace(/\{\{(devotee_name|puja_name|booking_id)\}\}/g, (_, key) => SAMPLE[key])

function TemplateCard({ template, onSaved, index }) {
  const step = STEPS.find((s) => s.key === template.status)
  const Icon = step.icon
  const textareaRef = useRef(null)

  const [text, setText] = useState(template.messageTemplate)
  const [saving, setSaving] = useState(false)
  const [justSaved, setJustSaved] = useState(false)
  const [error, setError] = useState('')

  const dirty = text !== template.messageTemplate

  const insertChip = (name) => {
    const el = textareaRef.current
    const token = `{{${name}}}`
    const start = el.selectionStart
    const end = el.selectionEnd
    setText(text.slice(0, start) + token + text.slice(end))
    requestAnimationFrame(() => {
      el.focus()
      el.setSelectionRange(start + token.length, start + token.length)
    })
  }

  const save = async () => {
    setSaving(true)
    setError('')
    try {
      const updated = await updateTemplate(template.id, text)
      onSaved(updated)
      setJustSaved(true)
      setTimeout(() => setJustSaved(false), 2000)
    } catch (err) {
      setError(err.response?.data?.error || 'Could not save template')
    } finally {
      setSaving(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md"
    >
      <div className="mb-4 flex items-center gap-3">
        <div className="rounded-xl bg-amber-400/15 p-2.5 text-amber-300">
          <Icon size={20} />
        </div>
        <div>
          <h3 className="font-semibold text-white">{step.label}</h3>
          <p className="text-xs text-white/40">Sent when a booking reaches this status</p>
        </div>
        {dirty && (
          <span className="ml-auto rounded-full bg-amber-400/15 px-2.5 py-1 text-[11px] font-medium text-amber-300">
            unsaved changes
          </span>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* editor */}
        <div>
          <textarea
            ref={textareaRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={5}
            className="w-full resize-none rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-white outline-none transition focus:border-amber-400/60 focus:bg-white/10"
          />
          <div className="mt-2 flex flex-wrap gap-2">
            {CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => insertChip(chip)}
                className="rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs text-amber-300 transition hover:bg-amber-400/20"
              >
                + {chip}
              </button>
            ))}
          </div>
        </div>

        {/* live preview */}
        <div className="rounded-xl bg-black/30 p-3">
          <p className="mb-2 text-[11px] uppercase tracking-wide text-white/40">Live preview</p>
          <div className="ml-auto max-w-[95%] rounded-2xl rounded-tr-sm bg-[#005c4b] px-3 py-2 text-sm text-white shadow">
            <p className="whitespace-pre-wrap break-words">{renderPreview(text) || '…'}</p>
            <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-white/60">
              now <CheckCheck size={14} className="text-sky-300" />
            </div>
          </div>
        </div>
      </div>

      {error && <p className="mt-3 text-sm text-red-400">{error}</p>}

      <div className="mt-4 flex justify-end gap-2">
        <button
          onClick={() => setText(template.messageTemplate)}
          disabled={!dirty || saving}
          className="flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2 text-sm text-white/70 transition hover:bg-white/10 disabled:opacity-30"
        >
          <RotateCcw size={15} /> Reset
        </button>
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={save}
          disabled={!dirty || saving}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-5 py-2 text-sm font-semibold text-[#2b0f05] disabled:opacity-40"
        >
          {saving ? (
            <Loader2 size={15} className="animate-spin" />
          ) : justSaved ? (
            <Check size={15} />
          ) : (
            <Save size={15} />
          )}
          {justSaved ? 'Saved' : 'Save'}
        </motion.button>
      </div>
    </motion.div>
  )
}

export default function Templates() {
  const [templates, setTemplates] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getTemplates()
      .then(setTemplates)
      .catch(() => setError("Can't load templates. Is Spring Boot running?"))
      .finally(() => setLoading(false))
  }, [])

  const handleSaved = (updated) =>
    setTemplates((list) => list.map((t) => (t.id === updated.id ? updated : t)))

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 font-sans">
      <h1 className="font-display bg-gradient-to-r from-amber-200 via-amber-400 to-orange-500 bg-clip-text text-3xl font-bold text-transparent">
        Message Templates
      </h1>
      <p className="mb-8 mt-1 text-sm text-white/50">
        Edit the WhatsApp message for each status. Changes apply to notifications sent from now on.
      </p>

      {loading && <p className="text-white/50">Loading templates…</p>}
      {error && <p className="text-red-400">{error}</p>}

      <div className="space-y-5">
        {templates.map((t, i) => (
          <TemplateCard key={t.id} template={t} index={i} onSaved={handleSaved} />
        ))}
      </div>
    </div>
  )
}