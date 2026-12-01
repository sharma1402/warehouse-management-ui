import type { WarehouseLocation } from '../types'

type PalletDetailsProps = {
  location: WarehouseLocation | null
}

function PalletDetails({ location }: PalletDetailsProps) {
  if (!location) {
    return (
      <div className="pallet-details empty-selection">
        <h3>Location Details</h3>
        <p>Select a warehouse location to view its details.</p>
      </div>
    )
  }

  if (location.is_transfer_point) {
    return (
      <div className="pallet-details">
        <h3>Location: <strong>{location.code}</strong></h3>
        <span className="detail-badge transfer-badge">
          Transfer Point
        </span>
        <p>A1 is the warehouse transfer point.</p>
      </div>
    )
  }

  if (!location.occupied || !location.pallet) {
    return (
      <div className="pallet-details">
        <h3>Location: {location.code}</h3>
        <span className="detail-badge available-badge">
          Available
        </span>
        <p>This location is currently empty.</p>
      </div>
    )
  }

  const pallet = location.pallet

  return (
    <div className="pallet-details">
      <h3>Location: {location.code}</h3>

      <span className="detail-badge occupied-badge">
        Occupied
      </span>

      <div className="pallet-information">
        <div className="detail-row">
          <span>Pallet Number: </span>
          <strong>{pallet.pallet_number}</strong>
        </div>

        <div className="detail-row">
          <span>Barcode: </span>
          <strong>{pallet.barcode}</strong>
        </div>

        <div className="detail-row">
          <span>Product Name: </span>
          <strong>{pallet.product_name}</strong>
        </div>

        <div className="detail-row">
          <span>Quantity: </span>
          <strong>{pallet.quantity}</strong>
        </div>

        <div className="detail-row">
          <span>Location: </span>
          <strong>{pallet.location_code}</strong>
        </div>
      </div>
    </div>
  )
}

export default PalletDetails
