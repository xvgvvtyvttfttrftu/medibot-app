'use client'

import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { TrendingUp, Stethoscope, AlertCircle, Navigation } from 'lucide-react'

interface PredictionCardProps {
  disease: string
  confidence: string
  specialist: string
}

export default function PredictionCard({ disease, confidence, specialist }: PredictionCardProps) {
  const router = useRouter()
  const confidenceNum = parseInt(confidence.replace('%', '')) || 75

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="mt-3 rounded-2xl border border-[#4f8ef7]/30 bg-gradient-to-br from-[#0d1428] to-[#0d1f1f] p-4 shadow-lg shadow-[#4f8ef7]/10"
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-3">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#4f8ef7] to-[#00c9a7] flex items-center justify-center">
          <TrendingUp className="w-3.5 h-3.5 text-white" />
        </div>
        <span className="text-xs font-semibold text-[#4f8ef7] uppercase tracking-wider">
          AI Prediction
        </span>
      </div>

      {/* Disease Name */}
      <h3 className="text-xl font-bold text-[#2dd4bf] mb-1">{disease}</h3>

      {/* Confidence bar */}
      <div className="mb-3">
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs text-slate-400">Confidence</span>
          <span className="text-sm font-semibold text-white">{confidence}</span>
        </div>
        <div className="w-full h-2 bg-[#1e1e40] rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${confidenceNum}%` }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
            className="h-full rounded-full bg-gradient-to-r from-[#4f8ef7] to-[#00c9a7]"
          />
        </div>
      </div>

      {/* Specialist */}
      <div className="flex items-center gap-2 mb-4">
        <Stethoscope className="w-4 h-4 text-[#4f8ef7]" />
        <span className="text-sm text-slate-300">
          Recommended: <span className="text-white font-medium">{specialist}</span>
        </span>
      </div>

      {/* Disclaimer */}
      <div className="flex gap-2 p-2.5 bg-amber-500/10 border border-amber-500/20 rounded-xl mb-3">
        <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-amber-300">
          This is not a medical diagnosis. Please consult a qualified doctor for proper evaluation.
        </p>
      </div>

      {/* CTA */}
      <button
        onClick={() =>
          router.push(
            `/hospitals?specialty=${encodeURIComponent(specialist)}`
          )
        }
        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-[#4f8ef7] to-[#00c9a7] text-white text-sm font-semibold hover:opacity-90 transition-opacity"
      >
        <Navigation className="w-4 h-4" />
        Find {specialist}s nearby
      </button>
    </motion.div>
  )
}
