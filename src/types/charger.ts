export const CHARGER_STATUSES = [
  'active',
  'maintenance',
  'coming_soon',
] as const

export type ChargerStatus = (typeof CHARGER_STATUSES)[number]

export interface Charger {
  id: string
  name: string
  location: {
    lat: number
    lng: number
  }
  address: string
  city: string
  state: string
  country: string
  stalls: number
  amenities: string[]
  status: ChargerStatus
}

export type ChargerAmenity =
  | 'restaurants'
  | 'shopping'
  | 'restrooms'
  | 'wifi'
  | 'hotels'
  | 'parking'
  | 'ev_charging'
  | 'coffee'
  | 'convenience_store'
  | 'gas_station'
