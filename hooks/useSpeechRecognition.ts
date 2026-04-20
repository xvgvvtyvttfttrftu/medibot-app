'use client'

import { useState, useRef, useCallback } from 'react'

type Status = 'idle' | 'listening' | 'processing' | 'error'

interface UseSpeechRecognitionReturn {
  status: Status
  interimTranscript: string
  finalTranscript: string
  error: string | null
  startListening: () => void
  stopListening: () => void
  resetTranscript: () => void
  isSupported: boolean
}

export function useSpeechRecognition(onFinal?: (text: string) => void): UseSpeechRecognitionReturn {
  const [status, setStatus] = useState<Status>('idle')
  const [interimTranscript, setInterimTranscript] = useState('')
  const [finalTranscript, setFinalTranscript] = useState('')
  const [error, setError] = useState<string | null>(null)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null)
  const autoSendTimer = useRef<NodeJS.Timeout | null>(null)

  const isSupported =
    typeof window !== 'undefined' &&
    ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)

  const startListening = useCallback(() => {
    if (!isSupported) {
      setError('Speech recognition is not supported. Please use Chrome or Edge.')
      setStatus('error')
      return
    }

    setError(null)
    setInterimTranscript('')

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition

    const recognition = new SpeechRecognition()
    recognition.lang = 'en-IN'
    recognition.interimResults = true
    recognition.continuous = false

    recognition.onstart = () => {
      setStatus('listening')
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recognition.onresult = (event: any) => {
      let interim = ''
      let final = ''

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript
        if (event.results[i].isFinal) {
          final += transcript
        } else {
          interim += transcript
        }
      }

      setInterimTranscript(interim)

      if (final) {
        setFinalTranscript(final)
        setStatus('processing')

        if (autoSendTimer.current) clearTimeout(autoSendTimer.current)
        autoSendTimer.current = setTimeout(() => {
          onFinal?.(final)
          setStatus('idle')
          setInterimTranscript('')
        }, 1500)
      }
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recognition.onerror = (event: any) => {
      if (event.error === 'no-speech') {
        setError('No speech detected. Please try again.')
      } else if (event.error === 'not-allowed') {
        setError('Microphone access denied. Please allow mic permissions.')
      } else {
        setError(`Error: ${event.error}. Try using Chrome.`)
      }
      setStatus('error')
    }

    recognition.onend = () => {
      if (status !== 'processing') {
        setStatus('idle')
      }
    }

    recognitionRef.current = recognition
    recognition.start()
  }, [isSupported, onFinal, status])

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop()
    setStatus('idle')
    if (autoSendTimer.current) clearTimeout(autoSendTimer.current)
  }, [])

  const resetTranscript = useCallback(() => {
    setInterimTranscript('')
    setFinalTranscript('')
    setError(null)
  }, [])

  return {
    status,
    interimTranscript,
    finalTranscript,
    error,
    startListening,
    stopListening,
    resetTranscript,
    isSupported,
  }
}
