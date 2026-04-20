'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Atom, Menu, X } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0a0a1a]/90 backdrop-blur-xl border-b border-[#1e1e40] shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="relative w-9 h-9 bg-gradient-to-br from-[#4f8ef7] to-[#00c9a7] rounded-full flex items-center justify-center shadow-lg shadow-[#4f8ef7]/30">
            <Atom className="w-4 h-4 text-white" />
          </div>
          <div>
            <span className="font-bold text-white text-base leading-none">Atom</span>
            <span className="text-slate-400 text-xs block leading-none">the Medibot</span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {['Features', 'How It Works', 'About'].map((item) => (
            <a
              key={item}
              href={item === 'About' ? '/about' : `#${item.toLowerCase().replace(' ', '-')}`}
              className="text-sm text-slate-400 hover:text-white transition-colors duration-200"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* CTA buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/signin"
            className="px-4 py-2 rounded-lg border border-[#1e1e40] text-slate-300 text-sm font-medium hover:border-[#4f8ef7]/50 hover:text-white transition-all duration-200"
          >
            Sign In
          </Link>
          <Link
            href="/signup"
            className="px-5 py-2 rounded-full text-sm font-semibold text-white btn-gradient shadow-lg shadow-[#4f8ef7]/25 relative overflow-hidden"
          >
            <span className="relative z-10">Get Started</span>
          </Link>
        </div>

        {/* Mobile menu */}
        <button
          className="md:hidden text-slate-400 hover:text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0d0d20] border-b border-[#1e1e40] px-4 py-4 space-y-3">
          <a href="#features" className="block text-slate-400 hover:text-white text-sm py-2">Features</a>
          <a href="#how-it-works" className="block text-slate-400 hover:text-white text-sm py-2">How It Works</a>
          <Link href="/about" className="block text-slate-400 hover:text-white text-sm py-2">About</Link>
          <div className="flex gap-3 pt-2">
            <Link href="/signin" className="flex-1 text-center py-2 border border-[#1e1e40] rounded-lg text-sm text-slate-300">Sign In</Link>
            <Link href="/signup" className="flex-1 text-center py-2 rounded-full text-sm font-semibold text-white btn-gradient">Get Started</Link>
          </div>
        </div>
      )}
    </header>
  )
}
