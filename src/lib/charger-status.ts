import type { ChargerStatus } from '@/types/charger'

export function isChargerAvailable(status: ChargerStatus): boolean {
  return status === 'active'
}
