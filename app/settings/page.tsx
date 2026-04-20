'use client'

import { useState } from 'react'
import { Volume2, Mic, Globe, Gauge, Save } from 'lucide-react'

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    voiceEnabled: true,
    speakEnabled: true,
    voiceGender: 'female',
    voiceSpeed: 'normal',
    voiceLang: 'en-IN',
  })
  const [saved, setSaved] = useState(false)

  const handleSave = async () => {
    await fetch('/api/user', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ profile: settings }),
    })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const toggle = (key: keyof typeof settings) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key as 'voiceEnabled' | 'speakEnabled'] }))
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white mb-1">Settings</h1>
        <p className="text-slate-400 text-sm">Configure voice and app preferences</p>
      </div>

      <div className="space-y-4 max-w-2xl">
        {/* Voice Input */}
        <div className="bg-[#12122a] border border-[#1e1e40] rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#4f8ef7]/15 flex items-center justify-center">
                <Mic className="w-4 h-4 text-[#4f8ef7]" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm">Voice Input</h3>
                <p className="text-slate-500 text-xs">Use microphone to talk to Atom</p>
              </div>
            </div>
            <button
              onClick={() => toggle('voiceEnabled')}
              className={`relative w-12 h-6 rounded-full transition-colors ${settings.voiceEnabled ? 'bg-gradient-to-r from-[#4f8ef7] to-[#00c9a7]' : 'bg-[#1e1e40]'}`}
            >
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all shadow ${settings.voiceEnabled ? 'left-7' : 'left-1'}`} />
            </button>
          </div>
        </div>

        {/* Voice Output */}
        <div className="bg-[#12122a] border border-[#1e1e40] rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#00c9a7]/15 flex items-center justify-center">
                <Volume2 className="w-4 h-4 text-[#00c9a7]" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm">Atom Speaks Responses</h3>
                <p className="text-slate-500 text-xs">Atom reads answers aloud</p>
              </div>
            </div>
            <button
              onClick={() => toggle('speakEnabled')}
              className={`relative w-12 h-6 rounded-full transition-colors ${settings.speakEnabled ? 'bg-gradient-to-r from-[#4f8ef7] to-[#00c9a7]' : 'bg-[#1e1e40]'}`}
            >
              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all shadow ${settings.speakEnabled ? 'left-7' : 'left-1'}`} />
            </button>
          </div>

          {settings.speakEnabled && (
            <div className="space-y-4 pt-4 border-t border-[#1e1e40]">
              <div>
                <label className="block text-xs text-slate-400 mb-2">Voice Gender</label>
                <div className="flex gap-2">
                  {['female', 'male'].map((g) => (
                    <button key={g} onClick={() => setSettings({ ...settings, voiceGender: g })} className={`flex-1 py-2 rounded-xl text-sm font-medium capitalize transition-all ${settings.voiceGender === g ? 'bg-gradient-to-r from-[#4f8ef7] to-[#00c9a7] text-white' : 'bg-[#0d0d20] border border-[#1e1e40] text-slate-400'}`}>
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-2 flex items-center gap-1">
                  <Gauge className="w-3 h-3" /> Voice Speed
                </label>
                <div className="flex gap-2">
                  {['slow', 'normal', 'fast'].map((s) => (
                    <button key={s} onClick={() => setSettings({ ...settings, voiceSpeed: s })} className={`flex-1 py-2 rounded-xl text-sm font-medium capitalize transition-all ${settings.voiceSpeed === s ? 'bg-gradient-to-r from-[#4f8ef7] to-[#00c9a7] text-white' : 'bg-[#0d0d20] border border-[#1e1e40] text-slate-400'}`}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-2 flex items-center gap-1">
                  <Globe className="w-3 h-3" /> Language
                </label>
                <div className="flex gap-2">
                  {[{ value: 'en-IN', label: 'English (India)' }, { value: 'en-US', label: 'English (US)' }].map((l) => (
                    <button key={l.value} onClick={() => setSettings({ ...settings, voiceLang: l.value })} className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all ${settings.voiceLang === l.value ? 'bg-gradient-to-r from-[#4f8ef7] to-[#00c9a7] text-white' : 'bg-[#0d0d20] border border-[#1e1e40] text-slate-400'}`}>
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Save */}
        <button onClick={handleSave} className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white btn-gradient">
          <span className="relative z-10 flex items-center gap-2">
            <Save className="w-4 h-4" />
            {saved ? 'Saved!' : 'Save Settings'}
          </span>
        </button>
      </div>
    </div>
  )
}
