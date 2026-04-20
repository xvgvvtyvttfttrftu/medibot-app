'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut } from 'next-auth/react'
import {
  LayoutDashboard,
  MessageCircle,
  MapPin,
  Pill,
  User,
  Settings,
  LogOut,
  Atom,
  Menu,
  X,
  ChevronRight,
  Info,
} from 'lucide-react'

interface SidebarProps {
  userName?: string
  userImage?: string
  userEmail?: string
}

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/chat', label: 'Chat with Atom', icon: MessageCircle },
  { href: '/hospitals', label: 'Hospital Finder', icon: MapPin },
  { href: '/medications', label: 'Medications', icon: Pill },
  { href: '/profile', label: 'Health Profile', icon: User },
  { href: '/settings', label: 'Settings', icon: Settings },
  { href: '/about', label: 'About Atom', icon: Info },
]

export default function Sidebar({ userName, userImage, userEmail }: SidebarProps) {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  const NavContent = () => (
    <>
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-[#1e1e40]">
        <div className="relative w-10 h-10 bg-gradient-to-br from-[#4f8ef7] to-[#00c9a7] rounded-full flex items-center justify-center shadow-lg">
          <Atom className="w-5 h-5 text-white" />
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#4f8ef7] to-[#00c9a7] animate-pulse opacity-20" />
        </div>
        <div>
          <p className="font-bold text-white text-sm leading-none">Atom</p>
          <p className="text-[10px] text-slate-400 leading-none mt-1">the Medibot</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-2 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive =
            pathname === item.href || pathname.startsWith(item.href + '/')
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all duration-200 group ${
                isActive
                  ? 'bg-gradient-to-r from-[#4f8ef7]/20 to-[#00c9a7]/20 text-white border border-[#4f8ef7]/30'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon
                className={`w-4 h-4 flex-shrink-0 ${
                  isActive ? 'text-[#4f8ef7]' : 'group-hover:text-[#4f8ef7]'
                } transition-colors`}
              />
              <span>{item.label}</span>
              {isActive && (
                <ChevronRight className="w-3 h-3 ml-auto text-[#4f8ef7]" />
              )}
            </Link>
          )
        })}
      </nav>

      {/* User section */}
      <div className="border-t border-[#1e1e40] p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#4f8ef7] to-[#00c9a7] flex items-center justify-center text-white text-sm font-bold flex-shrink-0 overflow-hidden">
            {userImage ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={userImage} alt={userName} className="w-full h-full object-cover" />
              </>
            ) : (
              userName?.charAt(0).toUpperCase() || 'U'
            )}
          </div>
          <div className="overflow-hidden flex-1">
            <p className="text-sm font-medium text-white truncate">{userName || 'User'}</p>
            <p className="text-xs text-slate-500 truncate">{userEmail || ''}</p>
          </div>
        </div>
        <button
          onClick={() => signOut({ callbackUrl: '/' })}
          className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm text-slate-400 hover:text-red-400 hover:bg-red-400/10 transition-all duration-200"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </>
  )

  return (
    <>
      {/* Mobile hamburger */}
      <button
        onClick={() => setMobileOpen(true)}
        className="fixed top-4 left-4 z-50 lg:hidden w-10 h-10 bg-[#12122a] border border-[#1e1e40] rounded-xl flex items-center justify-center text-slate-400 hover:text-white"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile sidebar drawer */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#0d0d20] border-r border-[#1e1e40] flex flex-col transform transition-transform duration-300 lg:hidden ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <button
          onClick={() => setMobileOpen(false)}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-slate-400 hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>
        <NavContent />
      </aside>

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-[#0d0d20] border-r border-[#1e1e40] fixed inset-y-0 left-0 z-30">
        <NavContent />
      </aside>
    </>
  )
}
