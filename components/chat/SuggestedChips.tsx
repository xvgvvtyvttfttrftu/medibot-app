'use client'

interface SuggestedChipsProps {
  onSelect: (text: string) => void
}

const chips = [
  'I have a headache',
  'Chest pain',
  'Fever since 2 days',
  'Feeling dizzy',
  'Stomach ache',
  'Show nearby hospitals',
]

export default function SuggestedChips({ onSelect }: SuggestedChipsProps) {
  return (
    <div className="flex flex-col items-center py-8 px-4">
      {/* Atom greeting */}
      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#4f8ef7] to-[#00c9a7] flex items-center justify-center mb-4 shadow-2xl shadow-[#4f8ef7]/30 relative">
        <span className="text-white text-2xl font-bold">A</span>
        <div className="absolute inset-0 rounded-full border-2 border-[#4f8ef7]/30 animate-ping" />
      </div>

      <h2 className="text-lg font-semibold text-white mb-1">Hello! I&apos;m Atom 👋</h2>
      <p className="text-sm text-slate-400 mb-6 text-center max-w-xs">
        Your AI health companion. Describe your symptoms or pick a suggestion to get started.
      </p>

      {/* Chips */}
      <div className="flex flex-wrap gap-2 justify-center max-w-md">
        {chips.map((chip) => (
          <button
            key={chip}
            onClick={() => onSelect(chip)}
            className="px-4 py-2 rounded-full text-sm border border-[#4f8ef7]/40 text-[#60a5fa] hover:bg-[#4f8ef7]/10 hover:border-[#4f8ef7]/70 transition-all duration-200 hover:text-white"
          >
            {chip}
          </button>
        ))}
      </div>
    </div>
  )
}
