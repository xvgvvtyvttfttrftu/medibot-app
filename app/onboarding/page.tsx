'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, ChevronLeft, Check } from 'lucide-react'

const conditions = ['Diabetes', 'Hypertension', 'Asthma', 'Heart Disease', 'Thyroid', 'GERD', 'None']
const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

export default function OnboardingPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState({
    height: '',
    weight: '',
    bloodGroup: '',
    allergies: '',
    conditions: [] as string[],
    medName: '',
    medDosage: '',
    medFrequency: 'daily',
    medTime: '',
  })

  const toggleCondition = (c: string) => {
    if (c === 'None') {
      setData({ ...data, conditions: ['None'] })
      return
    }
    const next = data.conditions.filter((x) => x !== 'None')
    setData({
      ...data,
      conditions: next.includes(c) ? next.filter((x) => x !== c) : [...next, c],
    })
  }

  const handleComplete = async () => {
    setLoading(true)
    try {
      await fetch('/api/user', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          onboarded: true,
          profile: {
            height: data.height ? parseFloat(data.height) : null,
            weight: data.weight ? parseFloat(data.weight) : null,
            bloodGroup: data.bloodGroup || null,
            allergies: data.allergies || null,
            conditions: data.conditions,
          },
        }),
      })

      if (data.medName && data.medTime) {
        await fetch('/api/medications', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: data.medName,
            dosage: data.medDosage || '1 tablet',
            frequency: data.medFrequency,
            time: data.medTime,
          }),
        })
      }

      router.push('/dashboard')
    } catch {
      router.push('/dashboard')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a1a] flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-white mb-2">Set Up Your Health Profile</h1>
          <p className="text-slate-400 text-sm">Help Atom understand you better for personalized care</p>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-2 mb-8">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2 flex-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all ${step > s ? 'bg-[#00c9a7] text-white' : step === s ? 'bg-gradient-to-br from-[#4f8ef7] to-[#00c9a7] text-white' : 'bg-[#1e1e40] text-slate-500'}`}>
                {step > s ? <Check className="w-4 h-4" /> : s}
              </div>
              {s < 3 && <div className={`flex-1 h-px transition-all ${step > s ? 'bg-[#00c9a7]' : 'bg-[#1e1e40]'}`} />}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }} className="bg-[#12122a] border border-[#1e1e40] rounded-2xl p-6">
            {step === 1 && (
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-white mb-1">Basic Health Info</h2>
                <p className="text-slate-400 text-sm mb-4">Used to personalize your health assessments</p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-slate-400 mb-1.5">Height (cm)</label>
                    <input type="number" value={data.height} onChange={(e) => setData({ ...data, height: e.target.value })} placeholder="170" className="w-full px-3 py-2.5 bg-[#0d0d20] border border-[#1e1e40] rounded-xl text-white text-sm focus:outline-none focus:border-[#4f8ef7]/60" />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1.5">Weight (kg)</label>
                    <input type="number" value={data.weight} onChange={(e) => setData({ ...data, weight: e.target.value })} placeholder="65" className="w-full px-3 py-2.5 bg-[#0d0d20] border border-[#1e1e40] rounded-xl text-white text-sm focus:outline-none focus:border-[#4f8ef7]/60" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Blood Group</label>
                  <div className="flex flex-wrap gap-2">
                    {bloodGroups.map((bg) => (
                      <button key={bg} onClick={() => setData({ ...data, bloodGroup: bg })} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${data.bloodGroup === bg ? 'bg-gradient-to-r from-[#4f8ef7] to-[#00c9a7] text-white' : 'bg-[#0d0d20] border border-[#1e1e40] text-slate-400 hover:border-[#4f8ef7]/40'}`}>
                        {bg}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Known Allergies</label>
                  <input type="text" value={data.allergies} onChange={(e) => setData({ ...data, allergies: e.target.value })} placeholder="e.g., Penicillin, Peanuts" className="w-full px-3 py-2.5 bg-[#0d0d20] border border-[#1e1e40] rounded-xl text-white text-sm focus:outline-none focus:border-[#4f8ef7]/60" />
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h2 className="text-lg font-semibold text-white mb-1">Existing Conditions</h2>
                <p className="text-slate-400 text-sm mb-4">Select all that apply</p>
                <div className="grid grid-cols-2 gap-3">
                  {conditions.map((c) => (
                    <button key={c} onClick={() => toggleCondition(c)} className={`flex items-center gap-2 px-3 py-3 rounded-xl text-sm text-left transition-all ${data.conditions.includes(c) ? 'bg-[#4f8ef7]/15 border border-[#4f8ef7]/40 text-white' : 'bg-[#0d0d20] border border-[#1e1e40] text-slate-400 hover:border-[#4f8ef7]/30'}`}>
                      <div className={`w-4 h-4 rounded flex items-center justify-center flex-shrink-0 ${data.conditions.includes(c) ? 'bg-gradient-to-br from-[#4f8ef7] to-[#00c9a7]' : 'border border-[#1e1e40]'}`}>
                        {data.conditions.includes(c) && <Check className="w-2.5 h-2.5 text-white" />}
                      </div>
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-white mb-1">Add a Medication (Optional)</h2>
                <p className="text-slate-400 text-sm mb-4">Set up your first medication reminder</p>
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Medication Name</label>
                  <input type="text" value={data.medName} onChange={(e) => setData({ ...data, medName: e.target.value })} placeholder="e.g., Metformin" className="w-full px-3 py-2.5 bg-[#0d0d20] border border-[#1e1e40] rounded-xl text-white text-sm focus:outline-none focus:border-[#4f8ef7]/60" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-slate-400 mb-1.5">Dosage</label>
                    <input type="text" value={data.medDosage} onChange={(e) => setData({ ...data, medDosage: e.target.value })} placeholder="500mg" className="w-full px-3 py-2.5 bg-[#0d0d20] border border-[#1e1e40] rounded-xl text-white text-sm focus:outline-none focus:border-[#4f8ef7]/60" />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1.5">Frequency</label>
                    <select value={data.medFrequency} onChange={(e) => setData({ ...data, medFrequency: e.target.value })} className="w-full px-3 py-2.5 bg-[#0d0d20] border border-[#1e1e40] rounded-xl text-slate-300 text-sm focus:outline-none">
                      <option value="daily">Daily</option>
                      <option value="twice">Twice daily</option>
                      <option value="weekly">Weekly</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Reminder Time</label>
                  <input type="time" value={data.medTime} onChange={(e) => setData({ ...data, medTime: e.target.value })} className="w-full px-3 py-2.5 bg-[#0d0d20] border border-[#1e1e40] rounded-xl text-white text-sm focus:outline-none focus:border-[#4f8ef7]/60" />
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex gap-3 mt-6">
          {step > 1 && (
            <button onClick={() => setStep(step - 1)} className="flex items-center gap-2 px-5 py-3 rounded-xl border border-[#1e1e40] text-slate-400 hover:text-white hover:border-[#4f8ef7]/30 transition-all text-sm">
              <ChevronLeft className="w-4 h-4" />
              Back
            </button>
          )}
          <div className="flex-1 flex gap-3">
            {step < 3 ? (
              <>
                <button onClick={() => setStep(step + 1)} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-white btn-gradient text-sm">
                  <span className="relative z-10">Continue</span>
                  <ChevronRight className="w-4 h-4 relative z-10" />
                </button>
                <button onClick={() => setStep(step + 1)} className="px-5 py-3 rounded-xl text-slate-500 text-sm hover:text-white transition-colors">
                  Skip
                </button>
              </>
            ) : (
              <button onClick={handleComplete} disabled={loading} className="flex-1 py-3 rounded-xl font-semibold text-white btn-gradient disabled:opacity-60 text-sm">
                <span className="relative z-10">{loading ? 'Setting up...' : 'Complete Setup'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
