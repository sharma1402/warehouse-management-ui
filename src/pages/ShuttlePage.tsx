import { useEffect, useState } from 'react'
import api from '../lib/api'
import type { Shuttle } from '../components/types'

export default function ShuttlePage() {
  const [shuttle, setShuttle] = useState<Shuttle | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    const fetchShuttle = async () => {
      try {
        const response = await api.get<Shuttle>('/shuttle/')
        if (active) {
          setShuttle(response.data)
          setError('')
        }
      } catch {
        if (active) setError('Unable to load shuttle status.')
      } finally {
        if (active) setLoading(false)
      }
    }

    fetchShuttle()
    const interval = window.setInterval(fetchShuttle, 5000)

    return () => {
      active = false
      window.clearInterval(interval)
    }
  }, [])

  if (loading) return <p>Loading shuttle status...</p>
  if (error) return <p className="error-message">{error}</p>
  if (!shuttle) return <p>No shuttle information available.</p>

  return (
    <section className="shuttle-page">
      <div className="page-heading">
        <h2>Shuttle Status</h2>
        <p>Live warehouse shuttle information</p>
      </div>

      <div className="shuttle-card">
        <h3>{shuttle.shuttle_id}</h3>

        <div className="shuttle-detail">
          <span>Status</span>
          <strong className={`shuttle-status ${shuttle.status}`}>
            {shuttle.status.toUpperCase()}
          </strong>
        </div>

        <div className="shuttle-detail">
          <span>Battery Level</span>
          <strong>{shuttle.battery_level}%</strong>
        </div>

        <div className="battery-track">
          <div
            className="battery-fill"
            style={{ width: `${shuttle.battery_level}%` }}
          />
        </div>

        <div className="shuttle-detail">
          <span>Last Updated</span>
          <strong>{new Date(shuttle.updated_at).toLocaleString()}</strong>
        </div>
      </div>
    </section>
  )
}