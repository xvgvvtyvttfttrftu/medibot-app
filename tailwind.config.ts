import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0a1a',
        card: '#12122a',
        sidebar: '#0d0d20',
        border: '#1e1e40',
        'primary-from': '#4f8ef7',
        'primary-to': '#00c9a7',
        accent: {
          teal: '#2dd4bf',
          blue: '#60a5fa',
        },
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #4f8ef7, #00c9a7)',
        'gradient-card': 'linear-gradient(135deg, #12122a, #1a1a3a)',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
      },
      animation: {
        'float-1': 'float1 6s ease-in-out infinite',
        'float-2': 'float2 8s ease-in-out infinite',
        'float-3': 'float3 7s ease-in-out infinite',
        'float-4': 'float4 9s ease-in-out infinite',
        'pulse-ring': 'pulseRing 1.5s ease-out infinite',
        'spin-slow': 'spin 8s linear infinite',
        'orbit': 'orbit 4s linear infinite',
        'wave-1': 'wave 1s ease-in-out infinite',
        'wave-2': 'wave 1s ease-in-out 0.1s infinite',
        'wave-3': 'wave 1s ease-in-out 0.2s infinite',
        'wave-4': 'wave 1s ease-in-out 0.3s infinite',
        'wave-5': 'wave 1s ease-in-out 0.4s infinite',
        'bounce-dot': 'bounceDot 1.2s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
      },
      keyframes: {
        float1: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(5deg)' },
        },
        float2: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-30px) rotate(-5deg)' },
        },
        float3: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-15px) rotate(10deg)' },
        },
        float4: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-25px) rotate(-8deg)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(1)', opacity: '1' },
          '100%': { transform: 'scale(2)', opacity: '0' },
        },
        orbit: {
          '0%': { transform: 'rotate(0deg) translateX(40px) rotate(0deg)' },
          '100%': { transform: 'rotate(360deg) translateX(40px) rotate(-360deg)' },
        },
        wave: {
          '0%, 100%': { height: '8px' },
          '50%': { height: '24px' },
        },
        bounceDot: {
          '0%, 100%': { transform: 'translateY(0)', opacity: '0.4' },
          '50%': { transform: 'translateY(-8px)', opacity: '1' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(79, 142, 247, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(0, 201, 167, 0.5)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
