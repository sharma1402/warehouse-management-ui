import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom'

import { AuthProvider, useAuth } from './context/AuthContext'
import LoginPage from './pages/LoginPage'
import WarehousePage from './pages/WarehousePage'
import ShuttlePage from './pages/ShuttlePage'
import DashboardPage from './pages/DashboardPage'
import UsersPage from './pages/UsersPage'
import MainLayout from './components/layouts/MainLayout'

import './App.css'

function ProtectedRoute() {
  const { isAuthenticated } = useAuth()

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />
}

function AdminRoute() {
  const { user } = useAuth()

  return user?.role === 'admin'
    ? <Outlet />
    : <Navigate to="/warehouse" replace />
}

function AppRoutes() {
  const { isAuthenticated } = useAuth()

  return (
    <Routes>
      <Route
        path="/login"
        element={
          isAuthenticated
            ? <Navigate to="/warehouse" replace />
            : <LoginPage />
        }
      />

      <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
          <Route path="/" element={<Navigate to="/warehouse" replace />} />
          <Route path="/warehouse" element={<WarehousePage />} />
          <Route path="/shuttle" element={<ShuttlePage />} />
          <Route path="/dashboard" element={<DashboardPage />} />

          <Route element={<AdminRoute />}>
            <Route path="/users" element={<UsersPage />} />
          </Route>
        </Route>
      </Route>

      <Route
        path="*"
        element={
          <Navigate
            to={isAuthenticated ? '/warehouse' : '/login'}
            replace
          />
        }
      />
    </Routes>
  )
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
