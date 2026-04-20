import Navbar from '@/components/landing/Navbar'
import Footer from '@/components/landing/Footer'
import { Mail, Atom, Code, Brain, Globe, Award, BookOpen } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About – Atom the Medibot | Raj Tilak Singh | VIT Vellore',
  description: 'Learn about Atom – the Medibot and its founder Raj Tilak Singh, a B.Tech ECE student at VIT Vellore.',
}

const skills = ['Python', 'Next.js', 'NLP', 'Machine Learning', 'Flask', 'Google Maps API', 'PostgreSQL', 'TypeScript']

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#0a0a1a]">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f2a] to-[#0a0a1a]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-[#4f8ef7]/6 to-[#00c9a7]/6 rounded-full blur-3xl" />
        <div className="relative z-10 max-w-3xl mx-auto">
          {/* Atom CSS illustration */}
          <div className="relative flex items-center justify-center mb-8 mx-auto w-32 h-32">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#4f8ef7] to-[#00c9a7] flex items-center justify-center shadow-2xl shadow-[#4f8ef7]/30 z-10">
              <Atom className="w-10 h-10 text-white" />
            </div>
            {[40, 55, 65].map((r, i) => (
              <div key={i} className="absolute border border-[#4f8ef7]/20 rounded-full" style={{ width: r * 2, height: r * 2, animation: `spin ${5 + i * 2}s linear infinite ${i % 2 === 0 ? '' : 'reverse'}` }} />
            ))}
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            The Story Behind <span className="gradient-text">Atom</span>
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed">
            A B.Tech capstone project born from the vision of making intelligent healthcare accessible to everyone.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-[#12122a] to-[#0d1428] border border-[#1e1e40] rounded-3xl p-8 sm:p-12 mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">Our Mission</h2>
            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              Atom was built to bridge the gap between patients and healthcare. Using AI, NLP, and GPS technology, we give users the power to understand their symptoms, predict conditions, and reach the right care — fast.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { title: 'Accessible', desc: 'Available 24/7 from any device, for anyone, anywhere in India and beyond.', color: '#4f8ef7' },
                { title: 'Intelligent', desc: 'Powered by Claude AI for nuanced, empathetic medical conversations.', color: '#00c9a7' },
                { title: 'Empowering', desc: 'Giving patients the information they need to make informed health decisions.', color: '#a78bfa' },
              ].map((p) => (
                <div key={p.title} className="text-center p-4">
                  <div className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center" style={{ background: `${p.color}15`, border: `1px solid ${p.color}30` }}>
                    <Brain className="w-6 h-6" style={{ color: p.color }} />
                  </div>
                  <h3 className="text-white font-semibold mb-2">{p.title}</h3>
                  <p className="text-slate-400 text-sm">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Founder Card */}
          <div className="bg-[#12122a] border border-[#1e1e40] rounded-3xl p-8 mb-8">
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              {/* Avatar */}
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#4f8ef7] to-[#00c9a7] flex items-center justify-center text-white text-3xl font-extrabold flex-shrink-0 shadow-xl shadow-[#4f8ef7]/20">
                RTS
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-xl font-bold text-white">Raj Tilak Singh</h3>
                  <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-[#4f8ef7]/20 to-[#00c9a7]/20 border border-[#4f8ef7]/30 text-xs text-[#4f8ef7] font-medium">Founder</span>
                </div>
                <p className="text-[#2dd4bf] font-medium text-sm mb-1">Founder & Full-Stack Developer</p>
                <div className="space-y-1 mb-4 text-sm text-slate-400">
                  <p>🎓 Vellore Institute of Technology (VIT), Vellore</p>
                  <p>📐 Electronics and Communication Engineering (B.Tech)</p>
                  <p>🆔 Reg. No: 22BEC283 | Batch: 2022–2026</p>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-5">
                  Raj is a final-year ECE student at VIT Vellore with a deep passion for the intersection of AI and healthcare. Atom – the Medibot is his B.Tech capstone project, combining NLP, machine learning, and real-time mapping to create a unified health companion. When not building, he explores robotics and embedded systems.
                </p>
                {/* Skills */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {skills.map((s) => (
                    <span key={s} className="px-3 py-1 bg-[#4f8ef7]/10 border border-[#4f8ef7]/20 rounded-lg text-xs text-[#60a5fa]">{s}</span>
                  ))}
                </div>
                {/* Links */}
                <div className="flex gap-3">
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3 py-2 bg-[#1e1e40] rounded-lg text-slate-400 hover:text-white text-xs transition-colors">
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg> GitHub
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3 py-2 bg-[#1e1e40] rounded-lg text-slate-400 hover:text-[#4f8ef7] text-xs transition-colors">
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg> LinkedIn
                  </a>
                  <a href="mailto:raj713687@gmail.com" className="flex items-center gap-1.5 px-3 py-2 bg-[#1e1e40] rounded-lg text-slate-400 hover:text-[#00c9a7] text-xs transition-colors">
                    <Mail className="w-3.5 h-3.5" /> raj713687@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Guide Card */}
          <div className="bg-[#12122a] border border-[#1e1e40] rounded-3xl p-8 mb-8">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#a78bfa]/20 to-[#00c9a7]/20 border border-[#a78bfa]/30 flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-8 h-8 text-[#a78bfa]" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-0.5">Prof. Sriharipriya</h3>
                <p className="text-[#a78bfa] text-sm font-medium mb-1">Project Guide & Mentor</p>
                <p className="text-slate-400 text-sm mb-3">School of Electronics Engineering (SELECT), VIT Vellore</p>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Prof. Sriharipriya guided the research, design and development of Atom, providing invaluable expertise in AI and healthcare systems.
                </p>
              </div>
            </div>
          </div>

          {/* Project details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <div className="bg-[#12122a] border border-[#1e1e40] rounded-2xl p-5">
              <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                <Award className="w-4 h-4 text-[#4f8ef7]" /> Project Details
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-slate-400">Timeline</span><span className="text-white">Dec 2024 – Apr 2025</span></div>
                <div className="flex justify-between"><span className="text-slate-400">Type</span><span className="text-white">B.Tech Capstone</span></div>
                <div className="flex justify-between"><span className="text-slate-400">Institution</span><span className="text-white">VIT Vellore</span></div>
                <div className="flex justify-between"><span className="text-slate-400">Batch</span><span className="text-white">Class of 2026</span></div>
              </div>
            </div>
            <div className="bg-[#12122a] border border-[#1e1e40] rounded-2xl p-5">
              <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#00c9a7]" /> SDG Alignment
              </h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                  <span className="text-emerald-400 font-bold text-sm">SDG 3</span>
                  <span className="text-slate-300 text-xs">Good Health and Well-Being</span>
                </div>
                <div className="flex items-center gap-3 p-2 bg-violet-500/10 border border-violet-500/20 rounded-xl">
                  <span className="text-violet-400 font-bold text-sm">SDG 10</span>
                  <span className="text-slate-300 text-xs">Reduced Inequalities</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="bg-[#12122a] border border-[#1e1e40] rounded-2xl p-5">
            <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
              <Code className="w-4 h-4 text-[#4f8ef7]" /> Technology Stack
            </h4>
            <div className="flex flex-wrap gap-3">
              {['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Claude AI', 'PostgreSQL', 'Prisma', 'Google Maps', 'ElevenLabs', 'NextAuth', 'Framer Motion'].map((tech) => (
                <span key={tech} className="px-3 py-1.5 bg-[#0d0d20] border border-[#1e1e40] rounded-lg text-xs text-slate-300">{tech}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
