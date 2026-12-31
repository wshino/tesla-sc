import type { Charger } from '../types/charger'
import chargersData from '../data/superchargers.json'
import { calculateDistance } from './location'

export type ChargerWithDistance = Charger & { distance: number | null }

type UserLocation = { latitude: number; longitude: number }

function withDistance(
  chargers: Charger[],
  userLocation?: UserLocation
): ChargerWithDistance[] {
  return chargers.map((charger) => ({
    ...charger,
    distance: userLocation
      ? calculateDistance(
          userLocation.latitude,
          userLocation.longitude,
          charger.location.lat,
          charger.location.lng
        )
      : null,
  }))
}

function compareByDistance(a: ChargerWithDistance, b: ChargerWithDistance) {
  if (a.distance === null || b.distance === null) return 0
  return a.distance - b.distance
}

export function sortChargersByDistance(
  chargers: Charger[],
  userLocation?: UserLocation
): ChargerWithDistance[] {
  return withDistance(chargers, userLocation).sort(compareByDistance)
}

/**
 * Load all chargers from the JSON data
 * @returns Array of all chargers
 */
export function loadAllChargers(): Charger[] {
  return chargersData as Charger[]
}

/**
 * Find nearest chargers given coordinates
 * @param lat Latitude
 * @param lng Longitude
 * @param limit Maximum number of chargers to return (default: 5)
 * @param chargers Optional array of chargers to search from (defaults to all chargers)
 * @returns Array of nearest chargers with distance
 */
export function findNearestChargers(
  lat: number,
  lng: number,
  limit: number = 5,
  chargers?: Charger[]
): Array<Charger & { distance: number }> {
  const chargersToSearch = chargers || loadAllChargers()

  const withDistances = withDistance(chargersToSearch, {
    latitude: lat,
    longitude: lng,
  }).filter(
    (charger): charger is Charger & { distance: number } =>
      charger.distance !== null
  )

  return withDistances.sort(compareByDistance).slice(0, limit)
}

/**
 * Filter chargers by amenities
 * @param amenities Array of amenities to filter by
 * @param matchAll If true, charger must have all amenities. If false, any amenity match is sufficient
 * @returns Array of chargers matching the amenity criteria
 */
export function filterChargersByAmenities(
  amenities: string[],
  matchAll: boolean = false
): Charger[] {
  const chargers = loadAllChargers()

  if (amenities.length === 0) {
    return chargers
  }

  return chargers.filter((charger) => {
    if (matchAll) {
      // Charger must have all specified amenities
      return amenities.every((amenity) => charger.amenities.includes(amenity))
    } else {
      // Charger must have at least one of the specified amenities
      return amenities.some((amenity) => charger.amenities.includes(amenity))
    }
  })
}

/**
 * Get chargers by status
 * @param status Status to filter by
 * @returns Array of chargers with the specified status
 */
export function getChargersByStatus(status: Charger['status']): Charger[] {
  const chargers = loadAllChargers()
  return chargers.filter((charger) => charger.status === status)
}

/**
 * Get chargers by country
 * @param country Country to filter by
 * @returns Array of chargers in the specified country
 */
export function getChargersByCountry(country: string): Charger[] {
  const chargers = loadAllChargers()
  return chargers.filter((charger) => charger.country === country)
}

/**
 * Get charger by ID
 * @param id Charger ID
 * @returns Charger or undefined if not found
 */
export function getChargerById(id: string): Charger | undefined {
  const chargers = loadAllChargers()
  return chargers.find((charger) => charger.id === id)
}
