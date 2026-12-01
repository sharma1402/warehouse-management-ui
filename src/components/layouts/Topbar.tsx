
import { Menu } from 'lucide-react'
import { useLocation } from 'react-router-dom'

type TopbarProps = {
  onMenuClick: () => void
}

function Topbar({ onMenuClick }: TopbarProps) {
  const location = useLocation()

  const pageTitles: Record<string, string> = {
    '/warehouse': 'Warehouse',
    '/shuttle': 'Shuttle',
    '/dashboard': 'Dashboard',
    '/users': 'User Management',
  }

  const title = pageTitles[location.pathname] || 'Warehouse'

  return (
    <header className="topbar">
      <button
        className="mobile-menu-button"
        onClick={onMenuClick}
        aria-label="Toggle navigation"
      >
        <Menu size={22} />
      </button>

      <div>
        <h1>{title}</h1>
        <p>Warehouse Management System</p>
      </div>
    </header>
  )
}

export default Topbar
