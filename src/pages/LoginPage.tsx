
import { useState, type FormEvent } from 'react'
import { Warehouse, LockKeyhole, User } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { loginUser } from '../services/authService'
import './LoginPage.css'

function LoginPage() {
  const { login } = useAuth()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const data = await loginUser(username, password)

      login(data.user, data.access, data.refresh)
    } catch {
      setError('Invalid username or password. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-icon">
          <Warehouse size={32} />
        </div>

        <h1>Warehouse Management</h1>
        <p className="login-subtitle">Sign in to access your warehouse</p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="username">Username</label>
          <div className="login-input">
            <User size={18} />
            <input
              id="username"
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              required
            />
          </div>

          <label htmlFor="password">Password</label>
          <div className="login-input">
            <LockKeyhole size={18} />
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          {error && <p className="login-error">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default LoginPage
