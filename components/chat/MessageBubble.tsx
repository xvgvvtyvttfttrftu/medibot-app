'use client'

import { motion } from 'framer-motion'
import PredictionCard from './PredictionCard'
import { Atom } from 'lucide-react'

interface MessageBubbleProps {
  role: 'user' | 'assistant'
  content: string
  timestamp?: Date
  prediction?: string | null
}

function parsePrediction(content: string, prediction?: string | null) {
  if (prediction) {
    const parts = prediction.split('|')
    if (parts.length === 3) {
      return { disease: parts[0].trim(), confidence: parts[1].trim(), specialist: parts[2].trim() }
    }
  }

  // Try parsing from content
  const match = content.match(
    /PREDICTION:\s*([^|]+)\s*\|\s*CONFIDENCE:\s*([^|]+)\s*\|\s*SPECIALIST:\s*(.+?)(?:\n|$)/i
  )
  if (match) {
    return {
      disease: match[1].trim(),
      confidence: match[2].trim(),
      specialist: match[3].trim(),
    }
  }
  return null
}

function cleanContent(content: string) {
  return content
    .replace(/PREDICTION:.*?(?:\n|$)/gi, '')
    .replace(/CONFIDENCE:.*?(?:\n|$)/gi, '')
    .replace(/SPECIALIST:.*?(?:\n|$)/gi, '')
    .trim()
}

export default function MessageBubble({ role, content, timestamp, prediction }: MessageBubbleProps) {
  const isUser = role === 'user'
  const pred = !isUser ? parsePrediction(content, prediction) : null
  const displayContent = pred ? cleanContent(content) : content

  const formatTime = (date?: Date) => {
    if (!date) return ''
    return new Intl.DateTimeFormat('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
    }).format(date)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex items-end gap-3 mb-4 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
    >
      {/* Avatar */}
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#4f8ef7] to-[#00c9a7] flex items-center justify-center flex-shrink-0 shadow-lg">
          <Atom className="w-4 h-4 text-white" />
        </div>
      )}

      <div className={`max-w-[75%] ${isUser ? 'items-end' : 'items-start'} flex flex-col`}>
        {/* Bubble */}
        <div
          className={`px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
            isUser
              ? 'bg-gradient-to-br from-[#4f8ef7] to-[#3b7de8] text-white rounded-br-sm shadow-lg shadow-[#4f8ef7]/20'
              : 'bg-[#1a1a3a] border border-[#1e2d5a] text-slate-200 rounded-bl-sm'
          }`}
        >
          {displayContent}
        </div>

        {/* Prediction card */}
        {pred && (
          <div className="w-full max-w-sm">
            <PredictionCard
              disease={pred.disease}
              confidence={pred.confidence}
              specialist={pred.specialist}
            />
          </div>
        )}

        {/* Timestamp */}
        {timestamp && (
          <span className="text-[10px] text-slate-600 mt-1 px-1">
            {formatTime(timestamp)}
          </span>
        )}
      </div>
    </motion.div>
  )
}
