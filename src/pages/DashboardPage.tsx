import { useEffect, useState } from 'react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts'
import api from '../lib/api'

interface DashboardData {
  current: {
    total_locations: number
    occupied_count: number
    free_count: number
  }
  history: {
    date: string
    occupied_count: number
    free_count: number
    is_sample: boolean
  }[]
  history_note: string
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    const fetchDashboard = async () => {
      try {
        const response = await api.get<DashboardData>('/dashboard/')
        if (active) {
          setData(response.data)
          setError('')
        }
      } catch {
        if (active) setError('Unable to load dashboard data.')
      }
    }

    fetchDashboard()
    const interval = window.setInterval(fetchDashboard, 10000)

    return () => {
      active = false
      window.clearInterval(interval)
    }
  }, [])

  if (error) return <p className="error-message">{error}</p>
  if (!data) return <p>Loading dashboard...</p>

  return (
    <section className="dashboard-page">
      <div className="page-heading">
        <h2>Warehouse Dashboard</h2>
        <p>Current warehouse occupancy and seven-day history</p>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <span>Total Storage Locations</span>
          <strong>{data.current.total_locations}</strong>
        </div>
        <div className="stat-card">
          <span>Occupied Locations</span>
          <strong>{data.current.occupied_count}</strong>
        </div>
        <div className="stat-card">
          <span>Free Locations</span>
          <strong>{data.current.free_count}</strong>
        </div>
      </div>

      <div className="chart-card">
        <h3>Seven-Day Occupancy History (Sample Data)</h3>
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={data.history}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="occupied_count" name="Occupied" fill="#ef4444" />
            <Bar dataKey="free_count" name="Free" fill="#22c55e" />
          </BarChart>
        </ResponsiveContainer>
        <p className="chart-note">{data.history_note}</p>
      </div>
    </section>
  )
}
