
export interface Pallet {
  id: number
  pallet_number: string
  barcode: string
  product_name: string
  quantity: number
  location_code: string
  created_at: string
  updated_at: string
}

export interface WarehouseLocation {
  id: number
  row: number
  column: string
  code: string
  is_transfer_point: boolean
  occupied: boolean
  pallet: Pallet | null
}

export interface Shuttle {
  id: number
  shuttle_id: string
  status: 'idle' | 'maintenance' | 'offline'
  battery_level: number
  updated_at: string
}