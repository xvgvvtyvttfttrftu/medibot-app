import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import { Droplet, Weight, Ruler, AlertTriangle, Heart } from 'lucide-react'

export default async function ProfilePage() {
  const session = await auth()
  if (!session?.user?.id) redirect('/signin')

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: { profile: true },
  })

  const profile = user?.profile
  let conditions: string[] = []
  if (profile?.conditions) {
    try {
      conditions = JSON.parse(profile.conditions)
    } catch {
      conditions = [profile.conditions]
    }
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white mb-1">Health Profile</h1>
        <p className="text-slate-400 text-sm">Your personal health information and vitals</p>
      </div>

      {/* User card */}
      <div className="bg-gradient-to-br from-[#12122a] to-[#0d1428] border border-[#1e1e40] rounded-2xl p-6 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#4f8ef7] to-[#00c9a7] flex items-center justify-center text-white text-2xl font-bold shadow-lg flex-shrink-0 overflow-hidden">
            {user?.image ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={user.image} alt={user.name!} className="w-full h-full object-cover" />
              </>
            ) : (
              user?.name?.charAt(0).toUpperCase()
            )}
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">{user?.name}</h2>
            <p className="text-slate-400 text-sm">{user?.email}</p>
            {user?.gender && <p className="text-slate-500 text-xs mt-0.5 capitalize">{user.gender}</p>}
          </div>
        </div>
      </div>

      {/* Vitals grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Height', value: profile?.height ? `${profile.height} cm` : 'Not set', icon: Ruler, color: '#4f8ef7' },
          { label: 'Weight', value: profile?.weight ? `${profile.weight} kg` : 'Not set', icon: Weight, color: '#00c9a7' },
          { label: 'Blood Group', value: profile?.bloodGroup || 'Not set', icon: Droplet, color: '#f43f5e' },
          { label: 'BMI', value: profile?.height && profile?.weight ? (profile.weight / ((profile.height / 100) ** 2)).toFixed(1) : 'N/A', icon: Heart, color: '#a78bfa' },
        ].map((item) => {
          const Icon = item.icon
          return (
            <div key={item.label} className="bg-[#12122a] border border-[#1e1e40] rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Icon className="w-4 h-4" style={{ color: item.color }} />
                <span className="text-slate-400 text-xs">{item.label}</span>
              </div>
              <p className="text-white font-semibold">{item.value}</p>
            </div>
          )
        })}
      </div>

      {/* Conditions */}
      <div className="bg-[#12122a] border border-[#1e1e40] rounded-2xl p-5 mb-4">
        <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
          <Heart className="w-4 h-4 text-[#f43f5e]" />
          Medical Conditions
        </h3>
        {conditions.length === 0 || conditions[0] === 'None' ? (
          <p className="text-slate-500 text-sm">No conditions recorded</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {conditions.map((c) => (
              <span key={c} className="px-3 py-1.5 bg-[#4f8ef7]/10 border border-[#4f8ef7]/20 rounded-lg text-sm text-[#60a5fa]">{c}</span>
            ))}
          </div>
        )}
      </div>

      {/* Allergies */}
      <div className="bg-[#12122a] border border-[#1e1e40] rounded-2xl p-5">
        <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-400" />
          Known Allergies
        </h3>
        {profile?.allergies ? (
          <p className="text-slate-300 text-sm">{profile.allergies}</p>
        ) : (
          <p className="text-slate-500 text-sm">No allergies recorded</p>
        )}
      </div>

      <div className="mt-6 p-4 bg-[#4f8ef7]/10 border border-[#4f8ef7]/20 rounded-2xl">
        <p className="text-slate-400 text-sm">
          To update your profile information, go through the <span className="text-[#4f8ef7]">onboarding flow</span> again or edit directly in the database. Profile editing UI coming soon.
        </p>
      </div>
    </div>
  )
}
