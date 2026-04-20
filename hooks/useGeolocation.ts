'use client'

import { useState, useEffect } from 'react'

interface Coordinates {
  lat: number
  lng: number
}

interface UseGeolocationReturn {
  coordinates: Coordinates | null
  error: string | null
  loading: boolean
  refresh: () => void
}

export function useGeolocation(): UseGeolocationReturn {
  const [coordinates, setCoordinates] = useState<Coordinates | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [trigger, setTrigger] = useState(0)

  useEffect(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.')
      setLoading(false)
      return
    }

    setLoading(true)
    setError(null)

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoordinates({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        })
        setLoading(false)
      },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) {
          setError('Location access denied. Please enable location permissions.')
        } else if (err.code === err.POSITION_UNAVAILABLE) {
          setError('Location information is unavailable.')
        } else {
          setError('Could not determine your location. Please try again.')
        }
        // Fallback to a default location (VIT Vellore)
        setCoordinates({ lat: 12.9716, lng: 79.1591 })
        setLoading(false)
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      }
    )
  }, [trigger])

  const refresh = () => setTrigger((t) => t + 1)

  return { coordinates, error, loading, refresh }
}
