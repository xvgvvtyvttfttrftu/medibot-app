'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Play, Heart, Pill, Activity, Stethoscope, Plus, Zap } from 'lucide-react'

const floatingIcons = [
  { Icon: Heart, top: '15%', left: '8%', delay: 0, color: '#ef4444', anim: 'float-1' },
  { Icon: Pill, top: '70%', left: '5%', delay: 1, color: '#4f8ef7', anim: 'float-2' },
  { Icon: Activity, top: '30%', right: '7%', delay: 0.5, color: '#00c9a7', anim: 'float-3' },
  { Icon: Stethoscope, top: '65%', right: '6%', delay: 1.5, color: '#a78bfa', anim: 'float-4' },
  { Icon: Plus, top: '20%', right: '20%', delay: 2, color: '#fb923c', anim: 'float-1' },
  { Icon: Zap, top: '75%', left: '20%', delay: 0.8, color: '#fbbf24', anim: 'float-2' },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a1a] via-[#0a0f2a] to-[#0a0a1a]" />

      {/* Radial glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-[#4f8ef7]/8 to-[#00c9a7]/8 rounded-full blur-3xl" />

      {/* Floating medical icons */}
      {floatingIcons.map(({ Icon, top, left, right, delay, color, anim }, idx) => (
        <div
          key={idx}
          className="absolute opacity-20"
          style={{ top, left, right, animationName: anim, animationDuration: `${6 + idx}s`, animationTimingFunction: 'ease-in-out', animationIterationCount: 'infinite', animationDelay: `${delay}s` }}
        >
          <Icon size={32} color={color} />
        </div>
      ))}

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#4f8ef7 1px, transparent 1px), linear-gradient(90deg, #4f8ef7 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#4f8ef7]/30 bg-[#4f8ef7]/10 text-[#60a5fa] text-xs font-medium mb-8"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-[#00c9a7] animate-pulse" />
          AI-Powered Medical Assistant · VIT Vellore Capstone 2025
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight mb-6"
        >
          Your{' '}
          <span className="gradient-text">AI-Powered</span>
          <br />
          Health Companion
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Describe your symptoms, predict conditions, and find the nearest hospital — powered by{' '}
          <span className="text-[#2dd4bf] font-semibold">Atom</span>, your intelligent Medibot.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link
            href="/signup"
            className="group flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white btn-gradient shadow-2xl shadow-[#4f8ef7]/30 text-base relative overflow-hidden"
          >
            <span className="relative z-10">Start for Free</span>
            <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href="#how-it-works"
            className="flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-slate-300 border border-[#1e1e40] hover:border-[#4f8ef7]/50 hover:text-white transition-all duration-300 text-base"
          >
            <Play className="w-4 h-4" />
            See How It Works
          </a>
        </motion.div>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 flex flex-wrap justify-center gap-8 text-center"
        >
          {[
            { num: '40+', label: 'Diseases Detected' },
            { num: '10K+', label: 'Users Helped' },
            { num: '91%', label: 'Accuracy Rate' },
            { num: '24/7', label: 'Available' },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <span className="text-2xl font-bold gradient-text">{stat.num}</span>
              <span className="text-xs text-slate-500 mt-0.5">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
