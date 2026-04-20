import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import Sidebar from '@/components/shared/Sidebar'

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()

  if (!session?.user) {
    redirect('/signin')
  }

  return (
    <div className="min-h-screen bg-[#0a0a1a] flex">
      <Sidebar
        userName={session.user.name || 'User'}
        userImage={session.user.image || undefined}
        userEmail={session.user.email || undefined}
      />
      <main className="flex-1 lg:pl-64 min-h-screen">
        <div className="p-4 sm:p-6 lg:p-8 pt-16 lg:pt-6">{children}</div>
      </main>
    </div>
  )
}
