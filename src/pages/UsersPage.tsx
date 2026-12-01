import { useEffect, useState, type FormEvent } from 'react'
import api from '../lib/api'

interface User {
  id: number
  username: string
  email: string
  first_name: string
  last_name: string
  role: string
  is_active: boolean
}

const emptyForm = {
  username: '',
  email: '',
  password: '',
  first_name: '',
  last_name: '',
  role: 'technician',
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [editingUser, setEditingUser] = useState<User | null>(null)

  const [form, setForm] = useState(emptyForm)
  const currentUsername = JSON.parse(localStorage.getItem('user') || '{}').username
  const isSelf = (user: User) => user.username === currentUsername

  const fetchUsers = async () => {
    try {
      const response = await api.get<User[]>('/auth/users/')
      setUsers(response.data)
      setError('')
    } catch {
      setError('Could not load users. Please log in as Admin.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const handleCreate = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setMessage('')

    try {
      await api.post('/auth/users/', form)
      setMessage('User created successfully.')
      setForm(emptyForm)
      await fetchUsers()
    } catch (err: any) {
      setError(
        JSON.stringify(err.response?.data || 'Unable to create user.')
      )
    }
  }

  const startEditing = (user: User) => {
    setEditingUser(user)
    setForm({
      username: user.username,
      email: user.email,
      password: '',
      first_name: user.first_name || '',
      last_name: user.last_name || '',
      role: user.role,
    })
    setMessage('')
    setError('')
  }

  const handleUpdate = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!editingUser) return

    setError('')
    setMessage('')

    const updateData: Record<string, string | boolean> = {
      email: form.email,
      first_name: form.first_name,
      last_name: form.last_name,
      // role: form.role,
    }

    if (editingUser.role !== 'admin') {
      updateData.role = form.role
    }

    if (form.password.trim()) {
      updateData.password = form.password
    }

    try {
      await api.patch(`/auth/users/${editingUser.id}/`, updateData)
      setMessage('User updated successfully.')
      setEditingUser(null)
      setForm(emptyForm)
      await fetchUsers()
    } catch (err: any) {
      setError(
        JSON.stringify(err.response?.data || 'Unable to update user.')
      )
    }
  }

  const handleDeactivate = async (user: User) => {
    const confirmed = window.confirm(
      `Are you sure you want to deactivate ${user.username}?`
    )

    if (!confirmed) return

    setError('')
    setMessage('')

    try {
      await api.patch(`/auth/users/${user.id}/`, {
        is_active: false,
      })
      setMessage(`${user.username} has been deactivated.`)
      await fetchUsers()
    } catch (err: any) {
      setError(
        JSON.stringify(err.response?.data || 'Unable to deactivate user.')
      )
    }
  }

  const handleReactivate = async (user: User) => {
    setError('')
    setMessage('')

    try {
      await api.patch(`/auth/users/${user.id}/`, {
        is_active: true,
      })
      setMessage(`${user.username} has been reactivated.`)
      await fetchUsers()
    } catch (err: any) {
      setError(
        JSON.stringify(err.response?.data || 'Unable to reactivate user.')
      )
    }
  }

  return (
    <section className="users-page">
      <div className="page-heading">
        <h2>User Management</h2>
        <p>Create, edit and manage warehouse user accounts.</p>
      </div>

      {message && <p className="success-message">{message}</p>}
      {error && <p className="error-message">{error}</p>}

      <form className="user-form" onSubmit={handleCreate}>
        <h3>Create New User</h3>

        <input
          placeholder="Username"
          required
          value={form.username}
          onChange={(e) =>
            setForm({ ...form, username: e.target.value })
          }
        />

        <input
          type="email"
          placeholder="Email"
          required
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          placeholder="First name"
          value={form.first_name}
          onChange={(e) =>
            setForm({ ...form, first_name: e.target.value })
          }
        />

        <input
          placeholder="Last name"
          value={form.last_name}
          onChange={(e) =>
            setForm({ ...form, last_name: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password (minimum 8 characters)"
          minLength={8}
          required
          value={form.password}
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <select
          value={form.role}
          onChange={(e) =>
            setForm({ ...form, role: e.target.value })
          }
        >
          <option value="technician">Technician</option>
          <option value="auditor">Auditor</option>
        </select>

        <button type="submit">Create User</button>
      </form>

      {editingUser && (
        <form className="user-form edit-user-form" onSubmit={handleUpdate}>
          <h3>Edit User: {editingUser.username}</h3>

          <input
            value={form.email}
            type="email"
            placeholder="Email"
            required
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <input
            value={form.first_name}
            placeholder="First name"
            onChange={(e) =>
              setForm({ ...form, first_name: e.target.value })
            }
          />

          <input
            value={form.last_name}
            placeholder="Last name"
            onChange={(e) =>
              setForm({ ...form, last_name: e.target.value })
            }
          />

          <input
            value={form.password}
            type="password"
            minLength={8}
            placeholder="New password (leave blank to keep current)"
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <select
            value={form.role}
            disabled={editingUser.role === 'admin'}
            onChange={(e) =>
              setForm({ ...form, role: e.target.value })
            }
          >
            {editingUser.role === 'admin' && <option value="admin">Admin</option>}
            <option value="technician">Technician</option>
            <option value="auditor">Auditor</option>
          </select>

          <button type="submit">Save Changes</button>

          <button
            type="button"
            className="cancel-button"
            onClick={() => {
              setEditingUser(null)
              setForm(emptyForm)
            }}
          >
            Cancel
          </button>
        </form>
      )}

      <div className="users-table-section">
        <h3>Registered Users</h3>

        {loading ? (
          <p>Loading users...</p>
        ) : (
          <div className="table-scroll">
            <table className="users-table">
              <thead>
                <tr>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>
                      {user.username} {isSelf(user) && <strong>(you)</strong>}
                    </td>
                    <td>{user.email}</td>
                    <td>{user.role}</td>
                    <td>
                      {user.is_active ? 'Active' : 'Inactive'}
                    </td>
                    <td>
                      <div className="user-actions">
                        <button
                          type="button"
                          onClick={() => startEditing(user)}
                        >
                          Edit
                        </button>

                        {user.is_active ? (
                          !isSelf(user) && (
                            <button
                              type="button"
                              className="deactivate-button"
                              onClick={() => handleDeactivate(user)}
                            >
                              Deactivate
                            </button>
                          )
                        ) : (
                          <button
                            type="button"
                            className="reactivate-button"
                            onClick={() => handleReactivate(user)}
                          >
                            Reactivate
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  )
}
