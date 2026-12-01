import type { WarehouseLocation } from '../types'

type LocationCellProps = {
  location: WarehouseLocation
  selected: boolean
  onSelect: (location: WarehouseLocation) => void
}

function LocationCell({
  location,
  selected,
  onSelect,
}: LocationCellProps) {
  const isTransferPoint = location.is_transfer_point

  const status = isTransferPoint
    ? 'Transfer Point'
    : location.occupied
      ? 'Occupied'
      : 'Available'

  const statusClass = isTransferPoint
    ? 'transfer'
    : location.occupied
      ? 'occupied'
      : 'available'

  return (
    <button
      type="button"
      className={`location-cell ${statusClass} ${
        selected ? 'selected' : ''
      }`}
      onClick={() => onSelect(location)}
      aria-label={`${location.code}: ${status}`}
      aria-pressed={selected}
    >
      <strong>{location.code}</strong>

      <span className="location-status">
        {status}
      </span>

      {location.occupied && location.pallet && (
        <span className="location-pallet">
          {location.pallet.pallet_number}
        </span>
      )}
    </button>
  )
}

export default LocationCell
