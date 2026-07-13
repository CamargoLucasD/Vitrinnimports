import { useRef, useState } from 'react'
import { Outlet } from 'react-router-dom'

import Navbar from '@/components/layout/Navbar'
import Sidebar from '@/components/layout/Sidebar'

function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const menuButtonRef = useRef(null)

  function handleCloseMobile() {
    setMobileOpen(false)
    // Devolve o foco ao botão que abriu o drawer (boas práticas de a11y).
    requestAnimationFrame(() => menuButtonRef.current?.focus())
  }

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((prev) => !prev)}
        mobileOpen={mobileOpen}
        onCloseMobile={handleCloseMobile}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar onOpenMobileMenu={() => setMobileOpen(true)} menuButtonRef={menuButtonRef} />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AdminLayout
