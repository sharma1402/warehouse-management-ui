import { useEffect, useState } from 'react'
import api from '../../lib/api'
import type { WarehouseLocation } from '../types'
import LocationCell from './LocationCell'

type WarehouseGridProps = {
  selectedLocation: WarehouseLocation | null
  onSelectLocation: (location: WarehouseLocation) => void
  onLocationsChange: (locations: WarehouseLocation[]) => void
}

function WarehouseGrid({
  selectedLocation,
  onSelectLocation,
  onLocationsChange,
}: WarehouseGridProps) {
  const [locations, setLocations] = useState<WarehouseLocation[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true

    const fetchLocations = async () => {
      try {
        const response = await api.get<WarehouseLocation[]>('/locations/')

        if (isMounted) {
          setLocations(response.data)
          onLocationsChange(response.data)
          setError('')
        }
      } catch {
        if (isMounted) {
          setError('Unable to load warehouse locations. Please try again.')
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      } 
    }

    fetchLocations()

    const interval = window.setInterval(fetchLocations, 5000)

    return () => {
      isMounted = false
      window.clearInterval(interval)
    }
  }, [onLocationsChange])

  const sortedLocations = [...locations].sort((a, b) => {
    if (a.row !== b.row) {
      return a.row - b.row
    }

    return a.column.localeCompare(b.column)
  })

  if (loading) {
    return <p>Loading warehouse locations...</p>
  }

  if (error && locations.length === 0) {
    return (
      <div className="warehouse-error">
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>
          Retry
        </button>
      </div>
    )
  }

  return (
    <div className="warehouse-grid-section">
      {error && <p className="warehouse-warning">{error}</p>}

      <div className="warehouse-grid">
        {sortedLocations.map((location) => (
          <LocationCell
            key={location.id}
            location={location}
            selected={selectedLocation?.id === location.id}
            onSelect={onSelectLocation}
          />
        ))}
      </div>

      <p className="warehouse-refresh-note">
        Warehouse status refreshes every 5 seconds.
      </p>
    </div>
  )
}

export default WarehouseGrid
