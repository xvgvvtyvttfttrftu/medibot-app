'use client'

import { useState, useCallback } from 'react'

interface UseTextToSpeechReturn {
  isSpeaking: boolean
  speak: (text: string, options?: SpeakOptions) => Promise<void>
  stop: () => void
}

interface SpeakOptions {
  rate?: number
  pitch?: number
  lang?: string
  useElevenLabs?: boolean
}

export function useTextToSpeech(): UseTextToSpeechReturn {
  const [isSpeaking, setIsSpeaking] = useState(false)
  const audioRef = { current: null as HTMLAudioElement | null }

  const speak = useCallback(async (text: string, options: SpeakOptions = {}) => {
    if (!text) return

    const {
      rate = 0.95,
      pitch = 1.0,
      lang = 'en-IN',
    } = options

    // Clean text for speech (remove markdown)
    const cleanText = text
      .replace(/PREDICTION:.*?(?:\n|$)/gi, '')
      .replace(/\*\*/g, '')
      .replace(/\*/g, '')
      .replace(/#{1,6}\s/g, '')
      .replace(/`/g, '')
      .substring(0, 500)

    setIsSpeaking(true)

    try {
      // Try browser TTS as primary (ElevenLabs would require server-side call)
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel()

        const utterance = new SpeechSynthesisUtterance(cleanText)
        utterance.rate = rate
        utterance.pitch = pitch
        utterance.lang = lang

        // Try to find a good voice
        const voices = window.speechSynthesis.getVoices()
        const preferredVoice = voices.find(
          (v) =>
            v.lang.includes('en') &&
            (v.name.includes('Google') || v.name.includes('Natural'))
        )
        if (preferredVoice) utterance.voice = preferredVoice

        utterance.onend = () => setIsSpeaking(false)
        utterance.onerror = () => setIsSpeaking(false)

        window.speechSynthesis.speak(utterance)
      }
    } catch {
      setIsSpeaking(false)
    }
  }, [])

  const stop = useCallback(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }
    if (audioRef.current) {
      audioRef.current.pause()
    }
    setIsSpeaking(false)
  }, [])

  return { isSpeaking, speak, stop }
}
