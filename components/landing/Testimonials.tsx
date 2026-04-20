'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Software Engineer, Bangalore',
    avatar: 'PS',
    content: 'Atom helped me identify tension-type headaches and suggested a Neurologist. Found nearby clinics at 2 AM. Incredibly helpful!',
    rating: 5,
  },
  {
    name: 'Rahul Mehta',
    role: 'Student, Delhi',
    avatar: 'RM',
    content: 'The voice feature is amazing — I described my symptoms out loud and Atom asked smart follow-up questions just like a real doctor.',
    rating: 5,
  },
  {
    name: 'Ananya Patel',
    role: 'Teacher, Ahmedabad',
    avatar: 'AP',
    content: "I use the medication reminder every day for my thyroid medicine. Simple, reliable, and the hospital finder is a lifesaver.",
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold text-[#a78bfa] uppercase tracking-widest mb-3 block">
            What Users Say
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Trusted by <span className="gradient-text">Thousands</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#12122a] border border-[#1e1e40] rounded-2xl p-6 card-glow transition-all duration-300"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-6">&ldquo;{t.content}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#4f8ef7] to-[#00c9a7] flex items-center justify-center text-white text-sm font-bold">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{t.name}</p>
                  <p className="text-slate-500 text-xs">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
