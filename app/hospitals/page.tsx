'use client'

import { useState, useEffect, Suspense, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import { useGeolocation } from '@/hooks/useGeolocation'
import { MapPin, Star, Navigation, Loader2, RefreshCw } from 'lucide-react'

interface Hospital {
  id: string
  name: string
  vicinity: string
  lat: number
  lng: number
  rating?: number
  distance?: number
  types?: string[]
}

const specialties = ['All', 'General', 'Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'Gynecology', 'Dermatology', 'Ophthalmology']

function HospitalsContent() {
  const searchParams = useSearchParams()
  const { coordinates, loading: geoLoading } = useGeolocation()
  const [hospitals, setHospitals] = useState<Hospital[]>([])
  const [loading, setLoading] = useState(false)
  const [specialty, setSpecialty] = useState(searchParams.get('specialty') || 'All')
  const [radius, setRadius] = useState(5)
  const [sortBy, setSortBy] = useState<'distance' | 'rating'>('distance')
  const [selected, setSelected] = useState<Hospital | null>(null)

  const fetchHospitals = useCallback(async () => {
    if (!coordinates) return
    setLoading(true)
    try {
      const keyword = specialty !== 'All' ? specialty : 'hospital'
      const res = await fetch(
        `/api/hospitals?lat=${coordinates.lat}&lng=${coordinates.lng}&radius=${radius * 1000}&keyword=${keyword}`
      )
      const data = await res.json()
      setHospitals(data.hospitals || [])
    } catch {
      setHospitals([])
    } finally {
      setLoading(false)
    }
  }, [coordinates, specialty, radius])

  useEffect(() => {
    if (!coordinates) return
    fetchHospitals()
  }, [coordinates, radius, fetchHospitals])

  const sorted = [...hospitals].sort((a, b) => {
    if (sortBy === 'distance') return (a.distance ?? 999) - (b.distance ?? 999)
    return (b.rating ?? 0) - (a.rating ?? 0)
  })

  const openDirections = (h: Hospital) => {
    const url = `https://www.openstreetmap.org/directions?from=&to=${h.lat},${h.lng}`
    window.open(url, '_blank')
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white mb-1">Hospital Finder</h1>
        <p className="text-slate-400 text-sm">Find nearby hospitals and medical facilities</p>
      </div>

      {/* Filters */}
      <div className="bg-[#12122a] border border-[#1e1e40] rounded-2xl p-4 mb-6">
        <div className="flex flex-wrap gap-4 items-end">
          <div className="flex-1 min-w-40">
            <label className="block text-xs text-slate-400 mb-1.5">Specialty</label>
            <select value={specialty} onChange={(e) => setSpecialty(e.target.value)} className="w-full px-3 py-2.5 bg-[#0d0d20] border border-[#1e1e40] rounded-xl text-slate-300 text-sm focus:outline-none focus:border-[#4f8ef7]/60">
              {specialties.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="flex-1 min-w-40">
            <label className="block text-xs text-slate-400 mb-1.5">Radius: {radius} km</label>
            <input type="range" min="1" max="20" value={radius} onChange={(e) => setRadius(parseInt(e.target.value))} className="w-full accent-[#4f8ef7]" />
          </div>
          <div className="flex-1 min-w-40">
            <label className="block text-xs text-slate-400 mb-1.5">Sort by</label>
            <div className="flex">
              <button onClick={() => setSortBy('distance')} className={`flex-1 py-2 rounded-l-xl text-xs font-medium transition-all ${sortBy === 'distance' ? 'bg-gradient-to-r from-[#4f8ef7] to-[#00c9a7] text-white' : 'bg-[#0d0d20] border border-[#1e1e40] text-slate-400'}`}>
                Nearest
              </button>
              <button onClick={() => setSortBy('rating')} className={`flex-1 py-2 rounded-r-xl text-xs font-medium transition-all ${sortBy === 'rating' ? 'bg-gradient-to-r from-[#4f8ef7] to-[#00c9a7] text-white' : 'bg-[#0d0d20] border border-[#1e1e40] text-slate-400'}`}>
                Top Rated
              </button>
            </div>
          </div>
          <button onClick={fetchHospitals} disabled={loading || geoLoading} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#4f8ef7] to-[#00c9a7] text-white text-sm font-medium disabled:opacity-50">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
            Search
          </button>
        </div>
      </div>

      {/* Location info */}
      {coordinates && (
        <div className="flex items-center gap-2 mb-4 text-xs text-slate-500">
          <MapPin className="w-3 h-3 text-[#4f8ef7]" />
          <span>Using your current location ({coordinates.lat.toFixed(4)}, {coordinates.lng.toFixed(4)})</span>
        </div>
      )}

      {/* Loading */}
      {(loading || geoLoading) && (
        <div className="flex items-center justify-center py-16">
          <div className="flex flex-col items-center gap-3">
            <Loader2 className="w-8 h-8 animate-spin text-[#4f8ef7]" />
            <p className="text-slate-400 text-sm">{geoLoading ? 'Getting your location...' : 'Searching hospitals...'}</p>
          </div>
        </div>
      )}

      {/* No results message */}
      {!loading && !geoLoading && hospitals.length === 0 && coordinates && (
        <div className="bg-[#12122a] border border-[#1e1e40] rounded-2xl p-8 text-center">
          <MapPin className="w-12 h-12 text-[#4f8ef7]/40 mx-auto mb-4" />
          <h3 className="text-white font-semibold mb-2">No hospitals found</h3>
          <p className="text-slate-400 text-sm max-w-md mx-auto">
            Try increasing your search radius or changing the specialty filter to find medical facilities near you.
          </p>
        </div>
      )}

      {/* Hospital list */}
      {!loading && sorted.length > 0 && (
        <div className="space-y-3">
          <p className="text-slate-400 text-sm">{sorted.length} hospitals found</p>
          {sorted.map((hospital) => (
            <div
              key={hospital.id}
              onClick={() => setSelected(selected?.id === hospital.id ? null : hospital)}
              className={`bg-[#12122a] border rounded-2xl p-4 cursor-pointer transition-all duration-200 ${selected?.id === hospital.id ? 'border-[#4f8ef7]/50 shadow-lg shadow-[#4f8ef7]/10' : 'border-[#1e1e40] hover:border-[#4f8ef7]/30'}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4f8ef7]/15 to-[#00c9a7]/15 border border-[#4f8ef7]/20 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-[#4f8ef7]" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-white font-semibold text-sm truncate">{hospital.name}</h3>
                    <p className="text-slate-400 text-xs mt-0.5 truncate">{hospital.vicinity}</p>
                    <div className="flex items-center gap-3 mt-1.5">
                      {hospital.rating && (
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                          <span className="text-amber-400 text-xs font-medium">{hospital.rating}</span>
                        </div>
                      )}
                      {hospital.distance !== undefined && (
                        <span className="text-[#00c9a7] text-xs font-medium">
                          {hospital.distance < 1 ? `${(hospital.distance * 1000).toFixed(0)}m` : `${hospital.distance.toFixed(1)}km`}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); openDirections(hospital) }}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-[#4f8ef7] to-[#00c9a7] text-white text-xs font-semibold flex-shrink-0 hover:opacity-90 transition-opacity"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  Directions
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function HospitalsPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center py-16"><Loader2 className="w-8 h-8 animate-spin text-[#4f8ef7]" /></div>}>
      <HospitalsContent />
    </Suspense>
  )
}
