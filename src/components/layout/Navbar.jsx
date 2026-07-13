import { AnimatePresence, motion } from 'framer-motion'
import { Bell, ChevronDown, ChevronRight, LogOut, Menu, Search, Settings, User } from 'lucide-react'
import { useState } from 'react'
import { useLocation } from 'react-router-dom'

import useAuth from '@/hooks/useAuth'

function Breadcrumb() {
  const { pathname } = useLocation()
  const segments = pathname.split('/').filter(Boolean)

  if (segments.length === 0) return null

  return (
    <nav aria-label="Breadcrumb" className="hidden items-center gap-1 text-sm text-gray-500 md:flex">
      {segments.map((segment, index) => (
        <span key={segment + index} className="flex items-center gap-1">
          {index > 0 && <ChevronRight size={14} className="text-gray-300" aria-hidden="true" />}
          <span className={index === segments.length - 1 ? 'font-medium text-gray-900' : 'capitalize'}>
            {segment}
          </span>
        </span>
      ))}
    </nav>
  )
}

function Navbar({ onOpenMobileMenu, menuButtonRef }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { user } = useAuth()

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b border-gray-200 bg-white px-4 sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          ref={menuButtonRef}
          onClick={onOpenMobileMenu}
          className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900 lg:hidden"
          aria-label="Abrir menu"
        >
          <Menu size={20} />
        </button>

        <Breadcrumb />
      </div>

      <div className="relative hidden max-w-sm flex-1 sm:block">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" aria-hidden="true" />
        <input
          type="text"
          placeholder="Buscar..."
          aria-label="Buscar"
          className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2 pl-9 pr-3 text-sm text-gray-700 placeholder:text-gray-400 focus:border-amber-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-100"
        />
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <button
          type="button"
          className="relative rounded-full p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900"
          aria-label="Notificações"
        >
          <Bell size={18} />
          <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-amber-500" />
        </button>

        <div className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex items-center gap-2 rounded-lg py-1.5 pl-1.5 pr-2 transition-colors hover:bg-gray-100"
            aria-haspopup="menu"
            aria-expanded={menuOpen}
          >
            <img src={user?.avatar} alt="" className="h-8 w-8 rounded-full object-cover" />
            <span className="hidden text-sm font-medium text-gray-700 sm:inline">{user?.name}</span>
            <ChevronDown size={14} className="text-gray-400" aria-hidden="true" />
          </button>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.97 }}
                transition={{ duration: 0.15 }}
                role="menu"
                className="absolute right-0 mt-2 w-48 rounded-lg border border-gray-200 bg-white py-1 shadow-lg"
              >
                <button role="menuitem" className="flex w-full items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
                  <User size={16} /> Perfil
                </button>
                <button role="menuitem" className="flex w-full items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
                  <Settings size={16} /> Configurações
                </button>
                <div className="my-1 border-t border-gray-100" />
                <button role="menuitem" className="flex w-full items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50">
                  <LogOut size={16} /> Sair
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  )
}

export default Navbar
