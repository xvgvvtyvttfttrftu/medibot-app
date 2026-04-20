import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'Atom – the Medibot | AI-Powered Health Companion',
  description:
    'Describe your symptoms, predict conditions, and find the nearest hospital — powered by Atom, your intelligent AI Medibot.',
  keywords: ['AI health', 'medical chatbot', 'symptom checker', 'hospital finder', 'medibot'],
  authors: [{ name: 'Raj Tilak Singh' }],
  openGraph: {
    title: 'Atom – the Medibot',
    description: 'Where Artificial Intelligence Meets Healthcare',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-background text-slate-100 antialiased">{children}</body>
    </html>
  )
}
