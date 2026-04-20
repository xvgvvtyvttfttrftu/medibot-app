'use client'

import { useState, useRef, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Send, Trash2 } from 'lucide-react'
import MessageBubble from '@/components/chat/MessageBubble'
import TypingIndicator from '@/components/chat/TypingIndicator'
import SuggestedChips from '@/components/chat/SuggestedChips'
import VoiceButton from '@/components/voice/VoiceButton'
import AtomSpeakingIndicator from '@/components/voice/AtomSpeakingIndicator'
import { useTextToSpeech } from '@/hooks/useTextToSpeech'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  prediction?: string | null
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isInitialized, setIsInitialized] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const { isSpeaking, speak } = useTextToSpeech()

  // Load existing messages
  useEffect(() => {
    fetch('/api/chat')
      .then((r) => r.json())
      .then((data) => {
        if (data.messages?.length) {
          setMessages(
            data.messages.map((m: { id: string; role: 'user' | 'assistant'; content: string; createdAt: string; prediction?: string | null }) => ({
              id: m.id,
              role: m.role,
              content: m.content,
              timestamp: new Date(m.createdAt),
              prediction: m.prediction,
            }))
          )
        }
      })
      .finally(() => setIsInitialized(true))
  }, [])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  const sendMessage = async (text: string) => {
    const trimmed = text.trim()
    if (!trimmed || isLoading) return

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: trimmed,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setIsLoading(true)

    const history = [...messages, userMsg].map((m) => ({
      role: m.role,
      content: m.content,
    }))

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history }),
      })

      if (!response.ok) {
        let errMsg = 'Failed to get response'
        try {
          const errData = await response.json()
          errMsg = errData.error || errMsg
        } catch {}
        throw new Error(errMsg)
      }

      const reader = response.body?.getReader()
      const decoder = new TextDecoder()

      let fullContent = ''
      const assistantId = (Date.now() + 1).toString()

      // Add empty assistant message
      setMessages((prev) => [
        ...prev,
        { id: assistantId, role: 'assistant', content: '', timestamp: new Date() },
      ])

      if (reader) {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          const chunk = decoder.decode(value)
          const lines = chunk.split('\n')

          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const data = line.slice(6).trim()
              if (data === '[DONE]') break
              try {
                const parsed = JSON.parse(data)
                if (parsed.text) {
                  fullContent += parsed.text
                  setMessages((prev) =>
                    prev.map((m) =>
                      m.id === assistantId ? { ...m, content: fullContent } : m
                    )
                  )
                }
              } catch {}
            }
          }
        }
      }

      // Extract prediction
      const predMatch = fullContent.match(
        /PREDICTION:\s*([^|]+)\s*\|\s*CONFIDENCE:\s*([^|]+)\s*\|\s*SPECIALIST:\s*(.+?)(?:\n|$)/i
      )
      if (predMatch) {
        const prediction = `${predMatch[1].trim()}|${predMatch[2].trim()}|${predMatch[3].trim()}`
        setMessages((prev) =>
          prev.map((m) => (m.id === assistantId ? { ...m, prediction } : m))
        )
      }

      // Speak response (first 200 chars)
      const speakText = fullContent.replace(/PREDICTION:[\s\S]*$/gi, '').substring(0, 200)
      if (speakText) speak(speakText)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 2).toString(),
          role: 'assistant',
          content: `Error: ${err.message || 'I encountered an error.'} Please check your API key or network connection.`,
          timestamp: new Date(),
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage(input)
    }
  }

  const clearChat = () => {
    if (confirm('Clear all chat history?')) setMessages([])
  }

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] lg:h-[calc(100vh-3rem)]">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 flex-shrink-0">
        <div>
          <h1 className="text-xl font-bold text-white">Chat with Atom</h1>
          <p className="text-slate-400 text-sm">AI-powered medical assistant</p>
        </div>
        <div className="flex items-center gap-2">
          <AtomSpeakingIndicator isSpeaking={isSpeaking} />
          {messages.length > 0 && (
            <button onClick={clearChat} className="w-8 h-8 rounded-lg bg-[#1e1e40] text-slate-400 hover:text-red-400 flex items-center justify-center transition-colors" title="Clear chat">
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Chat area */}
      <div className="flex-1 overflow-y-auto rounded-2xl bg-[#0d0d20] border border-[#1e1e40] p-4">
        {!isInitialized ? (
          <div className="flex items-center justify-center h-full">
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-[#4f8ef7] rounded-full animate-bounce" />
              <div className="w-2 h-2 bg-[#4f8ef7] rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
              <div className="w-2 h-2 bg-[#4f8ef7] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
            </div>
          </div>
        ) : messages.length === 0 ? (
          <SuggestedChips onSelect={(text) => { setInput(text); sendMessage(text) }} />
        ) : (
          <>
            <AnimatePresence>
              {messages.map((msg) => (
                <MessageBubble
                  key={msg.id}
                  role={msg.role}
                  content={msg.content}
                  timestamp={msg.timestamp}
                  prediction={msg.prediction}
                />
              ))}
            </AnimatePresence>
            <AnimatePresence>
              {isLoading && <TypingIndicator />}
            </AnimatePresence>
          </>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input bar */}
      <div className="mt-3 flex-shrink-0">
        <div className="flex items-end gap-2 p-3 bg-[#12122a] border border-[#1e1e40] rounded-2xl focus-within:border-[#4f8ef7]/40 transition-colors">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Describe your symptoms... (Enter to send, Shift+Enter for new line)"
            rows={1}
            className="flex-1 bg-transparent text-white text-sm placeholder-slate-600 resize-none focus:outline-none max-h-32 leading-relaxed"
            style={{ height: 'auto' }}
            onInput={(e) => {
              const t = e.target as HTMLTextAreaElement
              t.style.height = 'auto'
              t.style.height = Math.min(t.scrollHeight, 128) + 'px'
            }}
          />
          <div className="flex items-center gap-2 pb-0.5">
            <VoiceButton
              onFinalTranscript={(text) => { setInput(text); sendMessage(text) }}
              disabled={isLoading}
            />
            <button
              onClick={() => sendMessage(input)}
              disabled={!input.trim() || isLoading}
              className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#4f8ef7] to-[#00c9a7] flex items-center justify-center text-white disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
        <p className="text-center text-xs text-slate-600 mt-2">
          Atom provides preliminary health insights only. Always consult a qualified doctor.
        </p>
      </div>
    </div>
  )
}
