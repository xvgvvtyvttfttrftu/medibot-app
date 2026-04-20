'use client'

export default function AtomSpeakingIndicator({ isSpeaking }: { isSpeaking: boolean }) {
  if (!isSpeaking) return null

  return (
    <div className="flex items-center gap-1 px-2">
      <div className="relative flex items-center justify-center">
        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#4f8ef7] to-[#00c9a7] flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-white" />
        </div>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="absolute rounded-full border border-[#4f8ef7]/60"
            style={{
              width: `${(i + 1) * 16 + 8}px`,
              height: `${(i + 1) * 16 + 8}px`,
              animation: `speakRing 1.5s ease-out ${i * 0.5}s infinite`,
              opacity: 0,
            }}
          />
        ))}
      </div>
      <span className="text-xs text-[#4f8ef7] animate-pulse ml-2">Atom is speaking...</span>
    </div>
  )
}
