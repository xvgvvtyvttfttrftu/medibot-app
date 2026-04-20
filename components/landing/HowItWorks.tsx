'use client'

import { motion } from 'framer-motion'
import { UserPlus, MessageSquare, Building2 } from 'lucide-react'

const steps = [
  {
    icon: UserPlus,
    number: '01',
    title: 'Sign Up & Build Your Profile',
    description: 'Create your account in seconds. Complete a 3-step health profile setup with your vitals, medical conditions, and preferences.',
    color: '#4f8ef7',
  },
  {
    icon: MessageSquare,
    number: '02',
    title: 'Describe Your Symptoms',
    description: 'Chat with Atom in plain English or use voice input. Atom asks smart follow-up questions to understand your condition better.',
    color: '#00c9a7',
  },
  {
    icon: Building2,
    number: '03',
    title: 'Get AI Insights & Find Care',
    description: 'Receive AI-powered preliminary assessment with confidence scores, specialist recommendations, and directions to the nearest hospital.',
    color: '#a78bfa',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold text-[#00c9a7] uppercase tracking-widest mb-3 block">
            Simple Process
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            How <span className="gradient-text">Atom</span> Works
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto">
            From symptoms to care in three simple steps
          </p>
        </motion.div>

        <div className="relative">
          {/* Connector line */}
          <div className="absolute top-16 left-1/2 -translate-x-1/2 hidden lg:block">
            <div className="w-[600px] h-px bg-gradient-to-r from-[#4f8ef7]/0 via-[#4f8ef7]/40 to-[#a78bfa]/0" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="flex flex-col items-center text-center"
                >
                  {/* Step number + Icon */}
                  <div className="relative mb-6">
                    <div
                      className="w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg"
                      style={{
                        background: `linear-gradient(135deg, ${step.color}20, ${step.color}10)`,
                        border: `1px solid ${step.color}30`,
                      }}
                    >
                      <Icon className="w-9 h-9" style={{ color: step.color }} />
                    </div>
                    <div
                      className="absolute -top-3 -right-3 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
                      style={{ background: step.color }}
                    >
                      {step.number}
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold text-white mb-3">{step.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed max-w-xs">{step.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
