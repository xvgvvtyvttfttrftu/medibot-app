export function haversine(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371
  const dlat = ((lat2 - lat1) * Math.PI) / 180
  const dlon = ((lon2 - lon1) * Math.PI) / 180
  const a =
    Math.sin(dlat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dlon / 2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

export interface Hospital {
  id: string
  name: string
  vicinity: string
  lat: number
  lng: number
  rating?: number
  userRatingsTotal?: number
  types?: string[]
  distance?: number
  placeId: string
}

export function sortByDistance(hospitals: Hospital[]): Hospital[] {
  return [...hospitals].sort((a, b) => (a.distance ?? 0) - (b.distance ?? 0))
}

export function sortByRating(hospitals: Hospital[]): Hospital[] {
  return [...hospitals].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
}
