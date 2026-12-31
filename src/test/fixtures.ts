import type { Charger } from '@/types/charger'

const baseCharger = {
  id: 'test-charger',
  name: 'Test Supercharger',
  location: { lat: 35.6627, lng: 139.7318 },
  address: '6-10-1 Roppongi, Minato-ku',
  city: 'Tokyo',
  state: 'Tokyo',
  country: 'Japan',
  stalls: 6,
  amenities: ['restaurants', 'shopping'],
  status: 'active',
} satisfies Charger

export function makeCharger(overrides: Partial<Charger> = {}): Charger {
  return { ...baseCharger, ...overrides }
}
