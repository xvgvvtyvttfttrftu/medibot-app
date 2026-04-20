'use client'

import { motion } from 'framer-motion'

export default function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="flex items-end gap-3 mb-4"
    >
      {/* Atom avatar */}
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#4f8ef7] to-[#00c9a7] flex items-center justify-center flex-shrink-0 shadow-lg">
        <span className="text-white text-xs font-bold">A</span>
      </div>

      <div className="bg-[#1a1a3a] border border-[#1e2d5a] rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5">
        <div className="typing-dot" />
        <div className="typing-dot" />
        <div className="typing-dot" />
      </div>
    </motion.div>
  )
}
