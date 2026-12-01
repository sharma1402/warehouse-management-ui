import { useCallback, useState } from 'react'
import WarehouseGrid from '../components/warehouse/WarehouseGrid'
import PalletDetails from '../components/warehouse/PalletDetails'
import WarehouseActions from '../components/warehouse/WarehouseActions'
import type { WarehouseLocation } from '../components/types'

export default function WarehousePage() {
  const [selectedLocation, setSelectedLocation] =
    useState<WarehouseLocation | null>(null)

  const [locations, setLocations] = useState<WarehouseLocation[]>([])
  const [refreshKey, setRefreshKey] = useState(0)

    const selectedLocationId = selectedLocation?.id

    const handleLocationsChange = useCallback(
      (updatedLocations: WarehouseLocation[]) => {
        setLocations(updatedLocations)

        if (selectedLocationId !== undefined) {
          const updatedSelection = updatedLocations.find(
            (location) => location.id === selectedLocationId
          )
          setSelectedLocation(updatedSelection ?? null)
        }
      },
      [selectedLocationId]
    )

  const refreshWarehouse = useCallback(() => {
    setRefreshKey((previous) => previous + 1)
  }, [])

  return (
    <div className="warehouse-page">
      <div className="page-heading">
        <div>
          <h1>Warehouse Map</h1>
          <p>Monitor storage locations and manage pallet operations.</p>
        </div>
      </div>

      <div className="warehouse-legend">
        <span><i className="legend-dot available" /> Available</span>
        <span><i className="legend-dot occupied" /> Occupied</span>
        <span><i className="legend-dot transfer" /> Transfer point</span>
      </div>

      <div className="warehouse-content">
        <div className="warehouse-grid-section card">
          <h2>Storage Locations</h2>
          <WarehouseGrid
            key={refreshKey}
            selectedLocation={selectedLocation}
            onSelectLocation={setSelectedLocation}
            onLocationsChange={handleLocationsChange}
          />
        </div>

        <PalletDetails location={selectedLocation} />
      </div>

      <WarehouseActions
        locations={locations}
        onSuccess={refreshWarehouse}
      />
    </div>
  )
}
