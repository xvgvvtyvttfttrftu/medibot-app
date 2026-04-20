'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface VoiceButtonProps {
  onFinalTranscript: (text: string) => void
  disabled?: boolean
}

export default function VoiceButton({ onFinalTranscript, disabled }: VoiceButtonProps) {
  const [status, setStatus] = useState<'idle' | 'listening' | 'processing' | 'error'>('idle')
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [error, setError] = useState<string | null>(null)
  const [isSupported, setIsSupported] = useState(false)

  useEffect(() => {
    setIsSupported(
      'SpeechRecognition' in window || 'webkitSpeechRecognition' in window
    )
  }, [])

  const startListening = () => {
    if (!isSupported) {
      setError('Voice not supported. Use Chrome/Edge.')
      return
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    const recognition = new SpeechRecognition()
    recognition.lang = 'en-IN'
    recognition.interimResults = false
    recognition.continuous = false

    setStatus('listening')
    setError(null)

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recognition.onresult = (e: any) => {
      const transcript = e.results[0][0].transcript
      setStatus('processing')
      setTimeout(() => {
        onFinalTranscript(transcript)
        setStatus('idle')
      }, 500)
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recognition.onerror = (e: any) => {
      setError(e.error === 'not-allowed' ? 'Mic denied' : 'Try again')
      setStatus('error')
      setTimeout(() => setStatus('idle'), 2000)
    }

    recognition.onend = () => {
      if (status === 'listening') setStatus('idle')
    }

    recognition.start()
  }

  return (
    <div className="relative flex items-center justify-center">
      {/* Pulse rings when listening */}
      {status === 'listening' && (
        <>
          <div className="absolute w-12 h-12 rounded-full border-2 border-red-500 animate-ping opacity-30" />
          <div className="absolute w-10 h-10 rounded-full border border-red-400 animate-ping opacity-20" style={{ animationDelay: '0.2s' }} />
        </>
      )}

      <button
        onClick={startListening}
        disabled={disabled || status === 'processing'}
        title={!isSupported ? 'Voice not supported in this browser' : 'Click to speak'}
        className={`relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 ${
          status === 'listening'
            ? 'bg-red-500 text-white shadow-lg shadow-red-500/30'
            : status === 'processing'
            ? 'bg-[#4f8ef7]/20 text-[#4f8ef7] cursor-not-allowed'
            : status === 'error'
            ? 'bg-red-500/20 text-red-400'
            : 'bg-[#1e1e40] text-slate-400 hover:bg-[#4f8ef7]/20 hover:text-[#4f8ef7]'
        }`}
      >
        {status === 'processing' ? (
          <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        ) : (
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
          </svg>
        )}
      </button>

      {/* Status label */}
      <AnimatePresence>
        {status === 'listening' && (
          <motion.span
            initial={{ opacity: 0, x: 5 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            className="absolute -top-7 left-1/2 -translate-x-1/2 text-xs text-red-400 whitespace-nowrap bg-[#0d0d20] px-2 py-0.5 rounded"
          >
            Listening...
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  )
}
