'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { signIn } from 'next-auth/react'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Atom, Mail, Lock, AlertCircle } from 'lucide-react'

export default function SignInPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      })

      if (result?.error) {
        setError('Invalid email or password. Please try again.')
      } else {
        router.push('/dashboard')
      }
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleGoogle = () => signIn('google', { callbackUrl: '/dashboard' })

  return (
    <div className="min-h-screen bg-[#0a0a1a] flex">
      {/* Left panel */}
      <div className="hidden lg:flex flex-1 flex-col items-center justify-center bg-gradient-to-br from-[#0d0d20] to-[#0a0f2a] border-r border-[#1e1e40] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#4f8ef7]/5 to-[#00c9a7]/5" />

        {/* Atom orbit animation */}
        <div className="relative flex items-center justify-center mb-8">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#4f8ef7] to-[#00c9a7] flex items-center justify-center shadow-2xl shadow-[#4f8ef7]/30 z-10">
            <Atom className="w-12 h-12 text-white" />
          </div>
          {[50, 70, 90].map((size, i) => (
            <div key={i} className="absolute border border-[#4f8ef7]/20 rounded-full" style={{ width: size * 2, height: size * 2 }}>
              <div
                className="absolute w-3 h-3 rounded-full bg-gradient-to-br from-[#4f8ef7] to-[#00c9a7]"
                style={{
                  animation: `orbit ${3 + i}s linear infinite`,
                  animationDelay: `${i * -1}s`,
                }}
              />
            </div>
          ))}
        </div>

        <h2 className="text-3xl font-bold text-white mb-3 z-10">Welcome back</h2>
        <p className="text-slate-400 text-center max-w-xs z-10">
          Where Artificial Intelligence Meets Healthcare
        </p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          {/* Logo mobile */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 bg-gradient-to-br from-[#4f8ef7] to-[#00c9a7] rounded-full flex items-center justify-center">
              <Atom className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-white">Atom – the Medibot</span>
          </div>

          <h1 className="text-2xl font-bold text-white mb-2">Sign in to Atom</h1>
          <p className="text-slate-400 text-sm mb-8">
            Don&apos;t have an account?{' '}
            <Link href="/signup" className="text-[#4f8ef7] hover:text-[#60a5fa]">
              Sign up free
            </Link>
          </p>

          {/* Google */}
          <button
            onClick={handleGoogle}
            className="w-full flex items-center justify-center gap-3 py-3 border border-[#1e1e40] rounded-xl text-slate-300 text-sm hover:bg-white/5 hover:border-[#4f8ef7]/30 transition-all mb-6"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Continue with Google
          </button>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#1e1e40]" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-[#0a0a1a] px-3 text-xs text-slate-500">or continue with email</span>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="flex gap-2 p-3 bg-red-500/10 border border-red-500/30 rounded-xl mb-4">
              <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
              <p className="text-red-300 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-slate-400 mb-1.5">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-3 bg-[#12122a] border border-[#1e1e40] rounded-xl text-white text-sm placeholder-slate-600 focus:outline-none focus:border-[#4f8ef7]/60 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-slate-400 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-3 bg-[#12122a] border border-[#1e1e40] rounded-xl text-white text-sm placeholder-slate-600 focus:outline-none focus:border-[#4f8ef7]/60 transition-colors"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <div className="flex justify-end mt-1.5">
                <Link href="#" className="text-xs text-[#4f8ef7] hover:text-[#60a5fa]">
                  Forgot password?
                </Link>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl font-semibold text-white btn-gradient relative overflow-hidden disabled:opacity-60 mt-2"
            >
              <span className="relative z-10">{loading ? 'Signing in...' : 'Sign In'}</span>
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  )
}
