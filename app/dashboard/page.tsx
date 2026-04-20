import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import Link from 'next/link'
import { MessageCircle, MapPin, Pill, TrendingUp, Zap, Activity } from 'lucide-react'

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

export default async function DashboardPage() {
  const session = await auth()
  if (!session?.user?.id) redirect('/signin')

  const [messages, medications] = await Promise.all([
    prisma.chatMessage.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: 'desc' },
      take: 5,
    }),
    prisma.medication.findMany({
      where: { userId: session.user.id, active: true },
      orderBy: { createdAt: 'desc' },
      take: 3,
    }),
  ])

  const lastPrediction = messages.find((m) => m.prediction)
  const nextMed = medications[0]

  const stats = [
    {
      label: 'Last Prediction',
      value: lastPrediction?.prediction?.split('|')[0] || 'None yet',
      icon: TrendingUp,
      color: '#4f8ef7',
      href: '/chat',
    },
    {
      label: 'Next Medication',
      value: nextMed ? `${nextMed.name} at ${nextMed.time}` : 'No reminders',
      icon: Pill,
      color: '#00c9a7',
      href: '/medications',
    },
    {
      label: 'Chat Messages',
      value: `${messages.length} messages`,
      icon: MessageCircle,
      color: '#a78bfa',
      href: '/chat',
    },
    {
      label: 'Active Medications',
      value: `${medications.length} active`,
      icon: Activity,
      color: '#fb923c',
      href: '/medications',
    },
  ]

  return (
    <div>
      {/* Greeting */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">
          {getGreeting()}, {session.user.name?.split(' ')[0]}! 👋
        </h1>
        <p className="text-slate-400">How are you feeling today?</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="bg-[#12122a] border border-[#1e1e40] rounded-2xl p-5 card-glow transition-all duration-300 hover:-translate-y-0.5 group"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-slate-400 text-xs">{stat.label}</span>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${stat.color}20` }}>
                  <Icon className="w-4 h-4" style={{ color: stat.color }} />
                </div>
              </div>
              <p className="text-white font-semibold text-sm truncate">{stat.value}</p>
            </Link>
          )
        })}
      </div>

      {/* Quick actions */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link href="/chat" className="flex items-center gap-4 p-5 bg-gradient-to-br from-[#4f8ef7]/15 to-[#00c9a7]/10 border border-[#4f8ef7]/30 rounded-2xl hover:border-[#4f8ef7]/60 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#4f8ef7] to-[#00c9a7] flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="font-semibold text-white text-sm">Chat with Atom</p>
              <p className="text-slate-400 text-xs">Describe your symptoms</p>
            </div>
          </Link>

          <Link href="/hospitals" className="flex items-center gap-4 p-5 bg-[#12122a] border border-[#1e1e40] rounded-2xl hover:border-[#00c9a7]/40 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-[#00c9a7]/15 border border-[#00c9a7]/20 flex items-center justify-center">
              <MapPin className="w-6 h-6 text-[#00c9a7]" />
            </div>
            <div>
              <p className="font-semibold text-white text-sm">Find Hospital</p>
              <p className="text-slate-400 text-xs">Near your location</p>
            </div>
          </Link>

          <Link href="/medications" className="flex items-center gap-4 p-5 bg-[#12122a] border border-[#1e1e40] rounded-2xl hover:border-[#a78bfa]/40 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-[#a78bfa]/15 border border-[#a78bfa]/20 flex items-center justify-center">
              <Pill className="w-6 h-6 text-[#a78bfa]" />
            </div>
            <div>
              <p className="font-semibold text-white text-sm">Add Reminder</p>
              <p className="text-slate-400 text-xs">Medication schedule</p>
            </div>
          </Link>
        </div>
      </div>

      {/* Recent activity */}
      {messages.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {messages.slice(0, 5).map((msg) => (
              <div key={msg.id} className="flex items-start gap-3 p-4 bg-[#12122a] border border-[#1e1e40] rounded-xl">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-[#4f8ef7]/20' : 'bg-[#00c9a7]/20'}`}>
                  {msg.role === 'user' ? <Zap className="w-4 h-4 text-[#4f8ef7]" /> : <Activity className="w-4 h-4 text-[#00c9a7]" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm truncate">{msg.content.substring(0, 100)}{msg.content.length > 100 ? '...' : ''}</p>
                  {msg.prediction && (
                    <span className="text-xs text-[#00c9a7] mt-0.5 block">
                      Prediction: {msg.prediction.split('|')[0]}
                    </span>
                  )}
                  <p className="text-slate-600 text-xs mt-1">
                    {new Date(msg.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
