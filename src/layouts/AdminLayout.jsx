import { Outlet } from 'react-router-dom'

import Navbar from '@/components/layout/Navbar'
import Sidebar from '@/components/layout/Sidebar'

function AdminLayout() {
  return (
    <div>
      <Sidebar />
      <div>
        <Navbar />
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AdminLayout
