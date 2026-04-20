'use client'

export default function VoiceWaveform({ active }: { active: boolean }) {
  if (!active) return null

  return (
    <div className="flex items-end gap-0.5 h-6">
      {[1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className="w-1 bg-red-400 rounded-full wave-bar"
          style={{ height: '8px' }}
        />
      ))}
    </div>
  )
}
