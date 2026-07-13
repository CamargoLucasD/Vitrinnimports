import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { NavLink } from 'react-router-dom'

import { APP_NAME, APP_VERSION } from '@/constants/app'
import { SIDEBAR_ITEMS } from '@/constants/sidebar'
import useAuth from '@/hooks/useAuth'

function SidebarContent({ collapsed, onToggleCollapse, onNavigate, user }) {
  return (
    <>
      <div className="flex h-16 items-center gap-2 border-b border-gray-200 px-4">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gray-900 text-sm font-bold text-amber-400">
          V
        </div>
        {!collapsed && (
          <span className="truncate text-base font-semibold tracking-tight text-gray-900">
            Vitrinn <span className="text-amber-500">Imports</span>
          </span>
        )}
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-2 py-4" aria-label="Navegação principal">
        {SIDEBAR_ITEMS.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            onClick={onNavigate}
            title={collapsed ? label : undefined}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg border-l-2 px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'border-amber-500 bg-amber-50 text-amber-600'
                  : 'border-transparent text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`
            }
          >
            <Icon size={18} className="shrink-0" aria-hidden="true" />
            {!collapsed && <span className="truncate">{label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-gray-200 p-3">
        <div className={`flex items-center gap-3 rounded-lg px-1 py-2 ${collapsed ? 'justify-center' : ''}`}>
          <img src={user?.avatar} alt="" className="h-8 w-8 shrink-0 rounded-full object-cover" />
          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-gray-900">{user?.name}</p>
              <p className="truncate text-xs capitalize text-gray-500">{user?.role}</p>
            </div>
          )}
        </div>

        {!collapsed && (
          <p className="mt-2 px-1 text-xs text-gray-400">
            {APP_NAME} {APP_VERSION}
          </p>
        )}

        <button
          type="button"
          onClick={onToggleCollapse}
          className="mt-2 hidden w-full items-center justify-center rounded-lg py-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900 lg:flex"
          aria-label={collapsed ? 'Expandir menu' : 'Recolher menu'}
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>
    </>
  )
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'

function Sidebar({ collapsed, onToggleCollapse, mobileOpen, onCloseMobile }) {
  const { user } = useAuth()
  const drawerRef = useRef(null)

  useEffect(() => {
    if (!mobileOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const drawer = drawerRef.current
    const focusableEls = drawer ? Array.from(drawer.querySelectorAll(FOCUSABLE_SELECTOR)) : []
    const firstEl = focusableEls[0]
    const lastEl = focusableEls[focusableEls.length - 1]

    firstEl?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onCloseMobile()
        return
      }

      if (event.key !== 'Tab' || focusableEls.length === 0) return

      if (event.shiftKey && document.activeElement === firstEl) {
        event.preventDefault()
        lastEl?.focus()
      } else if (!event.shiftKey && document.activeElement === lastEl) {
        event.preventDefault()
        firstEl?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [mobileOpen, onCloseMobile])

  return (
    <>
      <motion.aside
        animate={{ width: collapsed ? 80 : 260 }}
        transition={{ duration: 0.2, ease: 'easeInOut' }}
        className="sticky top-0 hidden h-screen shrink-0 flex-col border-r border-gray-200 bg-white lg:flex"
      >
        <SidebarContent collapsed={collapsed} onToggleCollapse={onToggleCollapse} user={user} />
      </motion.aside>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              className="fixed inset-0 z-40 bg-gray-900/40 lg:hidden"
              aria-hidden="true"
            />
            <motion.aside
              ref={drawerRef}
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.2, ease: 'easeInOut' }}
              className="fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-white shadow-xl lg:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Menu de navegação"
            >
              <button
                type="button"
                onClick={onCloseMobile}
                className="absolute right-3 top-3 rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-900"
                aria-label="Fechar menu"
              >
                <X size={18} />
              </button>
              <SidebarContent collapsed={false} onToggleCollapse={onToggleCollapse} onNavigate={onCloseMobile} user={user} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default Sidebar
