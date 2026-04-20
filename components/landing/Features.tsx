'use client'

import { motion } from 'framer-motion'
import { Brain, Mic, TrendingUp, MapPin, Bell, User } from 'lucide-react'

const features = [
  {
    icon: Brain,
    title: 'AI Symptom Analysis',
    description: 'Describe your symptoms in plain English. Atom uses Claude AI to understand context, ask follow-up questions, and analyze your health concerns.',
    color: '#4f8ef7',
  },
  {
    icon: Mic,
    title: 'Voice Assistant',
    description: 'Talk to Atom hands-free using your device microphone. Natural language understanding in Indian English for a truly conversational experience.',
    color: '#00c9a7',
  },
  {
    icon: TrendingUp,
    title: 'Disease Prediction',
    description: 'AI-powered preliminary assessment across 40+ disease categories with confidence scores and recommended specialist types.',
    color: '#a78bfa',
  },
  {
    icon: MapPin,
    title: 'Hospital Locator',
    description: 'GPS-powered hospital finder using Google Maps. Filter by specialty, sort by distance or rating, and get turn-by-turn directions instantly.',
    color: '#fb923c',
  },
  {
    icon: Bell,
    title: 'Medication Reminders',
    description: 'Smart medication schedules with browser push notifications. Never miss a dose with customizable reminders and frequency settings.',
    color: '#f43f5e',
  },
  {
    icon: User,
    title: 'Health Profile',
    description: 'Personalized and persistent health history including blood group, allergies, chronic conditions, and past AI predictions.',
    color: '#fbbf24',
  },
]

export default function Features() {
  return (
    <section id="features" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold text-[#4f8ef7] uppercase tracking-widest mb-3 block">
            Everything You Need
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Intelligent Healthcare,{' '}
            <span className="gradient-text">Simplified</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-lg">
            Six powerful features working together to give you comprehensive healthcare support, anytime, anywhere.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-[#12122a] border border-[#1e1e40] rounded-2xl p-6 cursor-pointer card-glow transition-all duration-300 hover:-translate-y-1"
              >
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all duration-300"
                  style={{ backgroundColor: `${feature.color}15`, border: `1px solid ${feature.color}30` }}
                >
                  <Icon className="w-6 h-6" style={{ color: feature.color }} />
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>

                {/* Corner accent */}
                <div
                  className="absolute top-0 right-0 w-20 h-20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: `radial-gradient(circle at top right, ${feature.color}15, transparent)` }}
                />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
