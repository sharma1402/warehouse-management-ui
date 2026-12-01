
import {
  Warehouse,
  LayoutDashboard,
  Truck,
  Users,
  LogOut,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

type SidebarProps = {
  onNavigate: () => void
}

export default function Sidebar({ onNavigate }: SidebarProps) {
  const { user, logout } = useAuth()

  const navigation = [
    { name: 'Warehouse', path: '/warehouse', icon: Warehouse },
    { name: 'Shuttle', path: '/shuttle', icon: Truck },
    ...(user?.role === 'admin' || user?.role === 'auditor'
      ? [{ name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard }]
      : []),
    ...(user?.role === 'admin'
      ? [{ name: 'User Management', path: '/users', icon: Users }]
      : []),
  ]

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <Warehouse size={28} />
        <span>Warehouse WMS</span>
      </div>

      <nav className="sidebar-nav">
        {navigation.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onNavigate}
              className={({ isActive }) =>
                `nav-item ${isActive ? 'active' : ''}`
              }
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </NavLink>
          )
        })}
      </nav>

      <div className="sidebar-user">
        <div>
          <strong>{user?.username}</strong>
          <span>{user?.role}</span>
        </div>

        <button
          type="button"
          className="logout-button"
          onClick={logout}
          title="Logout"
          aria-label="Logout"
        >
          <LogOut size={19} />
        </button>
      </div>
    </aside>
  )
}
