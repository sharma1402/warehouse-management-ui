import { useState } from 'react'
import api from '../../lib/api'
import type { WarehouseLocation } from '../types'
import { useAuth } from '../../context/AuthContext'

interface WarehouseActionsProps {
  locations: WarehouseLocation[]
  onSuccess: () => void
}

export default function WarehouseActions({
  locations,
  onSuccess,
}: WarehouseActionsProps) {
  const { user } = useAuth()
  const [mode, setMode] = useState<'load' | 'unload'>('load')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    pallet_number: '',
    barcode: '',
    product_name: '',
    quantity: '1',
    destination_code: '',
    location_code: '',
  })

  if (user?.role !== 'admin' && user?.role !== 'technician') {
    return null
  }
  
  const availableLocations = locations.filter(
    (location) => !location.is_transfer_point && !location.occupied
  )

  const occupiedLocations = locations.filter(
    (location) => !location.is_transfer_point && location.occupied
  )

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setLoading(true)
    setMessage('')
    setError('')

    try {
      if (mode === 'load') {
        await api.post('/operations/load/', {
          pallet_number: form.pallet_number,
          barcode: form.barcode,
          product_name: form.product_name,
          quantity: Number(form.quantity),
          destination_code: form.destination_code,
        })
        setMessage('Pallet loaded successfully.')
        setForm({
          pallet_number: '',
          barcode: '',
          product_name: '',
          quantity: '1',
          destination_code: '',
          location_code: '',
        })
      } else {
        await api.post('/operations/unload/', {
          location_code: form.location_code,
        })
        setMessage('Pallet unloaded successfully.')
        setForm((previous) => ({ ...previous, location_code: '' }))
      }

      onSuccess()
    } catch (err: any) {
      setError(
        err.response?.data?.detail ||
        'The operation failed. Please check the details and try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="warehouse-actions card">
      <h2>Warehouse Operations</h2>

      <div className="operation-tabs">
        <button
          type="button"
          className={mode === 'load' ? 'active' : ''}
          onClick={() => {
            setMode('load')
            setMessage('')
            setError('')
          }}
        >
          Load pallet
        </button>
        <button
          type="button"
          className={mode === 'unload' ? 'active' : ''}
          onClick={() => {
            setMode('unload')
            setMessage('')
            setError('')
          }}
        >
          Unload pallet
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        {mode === 'load' ? (
          <>
            <label>
              Pallet number
              <input
                required
                value={form.pallet_number}
                onChange={(e) => setForm({ ...form, pallet_number: e.target.value })}
              />
            </label>

            <label>
              Barcode
              <input
                required
                value={form.barcode}
                onChange={(e) => setForm({ ...form, barcode: e.target.value })}
              />
            </label>

            <label>
              Product name
              <input
                required
                value={form.product_name}
                onChange={(e) => setForm({ ...form, product_name: e.target.value })}
              />
            </label>

            <label>
              Quantity
              <input
                required
                type="number"
                min="1"
                value={form.quantity}
                onChange={(e) => setForm({ ...form, quantity: e.target.value })}
              />
            </label>

            <label>
              Destination
              <select
                required
                value={form.destination_code}
                onChange={(e) => setForm({ ...form, destination_code: e.target.value })}
              >
                <option value="">Select an available location</option>
                {availableLocations.map((location) => (
                  <option key={location.id} value={location.code}>
                    {location.code}
                  </option>
                ))}
              </select>
            </label>
          </>
        ) : (
          <label>
            Location containing pallet
            <select
              required
              value={form.location_code}
              onChange={(e) => setForm({ ...form, location_code: e.target.value })}
            >
              <option value="">Select an occupied location</option>
              {occupiedLocations.map((location) => (
                <option key={location.id} value={location.code}>
                  {location.code} — {location.pallet?.pallet_number}
                </option>
              ))}
            </select>
          </label>
        )}

        <button type="submit" disabled={loading}>
          {loading ? 'Processing...' : mode === 'load' ? 'Load pallet' : 'Unload pallet'}
        </button>
      </form>

      {message && <p className="success-message">{message}</p>}
      {error && <p className="error-message">{error}</p>}
    </section>
  )
}
