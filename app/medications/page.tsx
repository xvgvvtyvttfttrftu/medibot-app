'use client'

import { useState, useEffect, useCallback } from 'react'
import { Plus, Pill, Trash2, Check, X, Clock } from 'lucide-react'

interface Medication {
  id: string
  name: string
  dosage: string
  frequency: string
  time: string
  active: boolean
  createdAt: string
}

function getStatus(time: string): 'active' | 'due-soon' | 'missed' {
  if (!time) return 'active'
  const [h, m] = time.split(':').map(Number)
  const now = new Date()
  const medTime = new Date()
  medTime.setHours(h, m, 0, 0)
  const diff = (medTime.getTime() - now.getTime()) / 60000
  if (diff < 0 && diff > -60) return 'missed'
  if (diff >= 0 && diff <= 60) return 'due-soon'
  return 'active'
}

const statusColors = {
  'active': 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
  'due-soon': 'bg-amber-500/15 text-amber-400 border-amber-500/20',
  'missed': 'bg-red-500/15 text-red-400 border-red-500/20',
}

export default function MedicationsPage() {
  const [medications, setMedications] = useState<Medication[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '', dosage: '', frequency: 'daily', time: '' })
  const [saving, setSaving] = useState(false)

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/medications')
      const data = await res.json()
      setMedications(data.medications || [])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
    // Request notification permission
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission()
    }
  }, [load])

  // Schedule notifications
  useEffect(() => {
    const timers: NodeJS.Timeout[] = []
    medications.filter((m) => m.active).forEach((med) => {
      const [h, m] = med.time.split(':').map(Number)
      const now = new Date()
      const fireAt = new Date()
      fireAt.setHours(h, m, 0, 0)
      if (fireAt <= now) fireAt.setDate(fireAt.getDate() + 1)
      const delay = fireAt.getTime() - now.getTime()
      const timer = setTimeout(() => {
        if (Notification.permission === 'granted') {
          new Notification(`💊 Medication Reminder`, {
            body: `Time to take ${med.name} — ${med.dosage}`,
            icon: '/favicon.ico',
          })
        }
      }, delay)
      timers.push(timer)
    })
    return () => timers.forEach(clearTimeout)
  }, [medications])

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.time) return
    setSaving(true)
    try {
      const res = await fetch('/api/medications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (data.medication) {
        setMedications((prev) => [data.medication, ...prev])
        setForm({ name: '', dosage: '', frequency: 'daily', time: '' })
        setShowForm(false)
      }
    } finally {
      setSaving(false)
    }
  }

  const toggleActive = async (id: string, active: boolean) => {
    const res = await fetch('/api/medications', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, active: !active }),
    })
    const data = await res.json()
    if (data.medication) {
      setMedications((prev) => prev.map((m) => m.id === id ? data.medication : m))
    }
  }

  const deleteMed = async (id: string) => {
    if (!confirm('Delete this medication?')) return
    await fetch(`/api/medications?id=${id}`, { method: 'DELETE' })
    setMedications((prev) => prev.filter((m) => m.id !== id))
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Medications</h1>
          <p className="text-slate-400 text-sm">Manage your medication schedule and reminders</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm font-semibold btn-gradient">
          <span className="relative z-10 flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Add Medication
          </span>
        </button>
      </div>

      {/* Add form */}
      {showForm && (
        <div className="bg-[#12122a] border border-[#4f8ef7]/30 rounded-2xl p-5 mb-6">
          <h2 className="text-white font-semibold mb-4">New Medication</h2>
          <form onSubmit={handleAdd} className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-slate-400 mb-1.5">Drug Name *</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required placeholder="e.g., Metformin" className="w-full px-3 py-2.5 bg-[#0d0d20] border border-[#1e1e40] rounded-xl text-white text-sm focus:outline-none focus:border-[#4f8ef7]/60" />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1.5">Dosage</label>
                <input value={form.dosage} onChange={(e) => setForm({ ...form, dosage: e.target.value })} placeholder="e.g., 500mg" className="w-full px-3 py-2.5 bg-[#0d0d20] border border-[#1e1e40] rounded-xl text-white text-sm focus:outline-none focus:border-[#4f8ef7]/60" />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1.5">Frequency</label>
                <select value={form.frequency} onChange={(e) => setForm({ ...form, frequency: e.target.value })} className="w-full px-3 py-2.5 bg-[#0d0d20] border border-[#1e1e40] rounded-xl text-slate-300 text-sm focus:outline-none">
                  <option value="daily">Daily</option>
                  <option value="twice">Twice daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="as-needed">As needed</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1.5">Reminder Time *</label>
                <input type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} required className="w-full px-3 py-2.5 bg-[#0d0d20] border border-[#1e1e40] rounded-xl text-white text-sm focus:outline-none focus:border-[#4f8ef7]/60" />
              </div>
            </div>
            <div className="flex gap-3 pt-1">
              <button type="submit" disabled={saving} className="px-5 py-2.5 rounded-xl text-white text-sm font-semibold btn-gradient disabled:opacity-50">
                <span className="relative z-10">{saving ? 'Saving...' : 'Save Medication'}</span>
              </button>
              <button type="button" onClick={() => setShowForm(false)} className="px-5 py-2.5 rounded-xl text-slate-400 text-sm border border-[#1e1e40] hover:text-white">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Medications list */}
      {loading ? (
        <div className="flex justify-center py-16">
          <div className="w-8 h-8 border-2 border-[#4f8ef7] border-t-transparent rounded-full animate-spin" />
        </div>
      ) : medications.length === 0 ? (
        <div className="text-center py-16">
          <Pill className="w-12 h-12 text-slate-600 mx-auto mb-4" />
          <h3 className="text-white font-semibold mb-2">No medications yet</h3>
          <p className="text-slate-400 text-sm">Add your first medication to get reminders</p>
        </div>
      ) : (
        <div className="space-y-3">
          {medications.map((med) => {
            const status = med.active ? getStatus(med.time) : 'active'
            return (
              <div key={med.id} className={`bg-[#12122a] border rounded-2xl p-4 transition-all ${med.active ? 'border-[#1e1e40]' : 'border-[#1e1e40] opacity-60'}`}>
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${med.active ? 'bg-gradient-to-br from-[#4f8ef7]/20 to-[#00c9a7]/20' : 'bg-[#1e1e40]'}`}>
                    <Pill className={`w-5 h-5 ${med.active ? 'text-[#4f8ef7]' : 'text-slate-600'}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-white font-semibold text-sm">{med.name}</h3>
                      {med.active && status !== 'active' && (
                        <span className={`text-[10px] px-2 py-0.5 rounded-full border ${statusColors[status]}`}>
                          {status === 'due-soon' ? 'Due soon' : 'Missed'}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 mt-0.5">
                      <span className="text-slate-400 text-xs">{med.dosage}</span>
                      <span className="text-slate-500 text-xs">•</span>
                      <span className="text-slate-400 text-xs capitalize">{med.frequency}</span>
                      <span className="text-slate-500 text-xs">•</span>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#4f8ef7]" />
                        <span className="text-slate-400 text-xs">{med.time}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => toggleActive(med.id, med.active)} className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${med.active ? 'bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25' : 'bg-[#1e1e40] text-slate-500 hover:text-white'}`}>
                      {med.active ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
                    </button>
                    <button onClick={() => deleteMed(med.id)} className="w-8 h-8 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 flex items-center justify-center transition-all">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
