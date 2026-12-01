
import { useState } from 'react'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import { Outlet } from 'react-router-dom'

export default function MainLayout() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="app-layout">
      <div className={`sidebar-container ${menuOpen ? 'open' : ''}`}>
        <Sidebar onNavigate={() => setMenuOpen(false)} />
      </div>

      <main className="main-content">
        <Topbar onMenuClick={() => setMenuOpen(!menuOpen)} />
        <div className="page-content">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
