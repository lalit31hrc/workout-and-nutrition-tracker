import { supabase } from '@/lib/supabase'

const UPDATE_INTERVAL_MS = 30000 // 30 seconds
const MIN_DISTANCE_METERS = 50 // Only update if moved 50m

interface Coordinates {
    latitude: number
    longitude: number
}

let lastUpdate: number = 0
let lastCoords: Coordinates | null = null

function calculateDistance(c1: Coordinates, c2: Coordinates): number {
    const R = 6371e3 // metres
    const φ1 = c1.latitude * Math.PI / 180
    const φ2 = c2.latitude * Math.PI / 180
    const Δφ = (c2.latitude - c1.latitude) * Math.PI / 180
    const Δλ = (c2.longitude - c1.longitude) * Math.PI / 180

    const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
        Math.cos(φ1) * Math.cos(φ2) *
        Math.sin(Δλ / 2) * Math.sin(Δλ / 2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))

    return R * c
}

// function startLocationTracking(userId: string) {
// For Supabase RLS, the user is authenticated via the client. 
// We generally don't need to pass userId explicitly if the RPC uses auth.uid(), 
// but our previous design might have passed it. The current RPC `update_user_location` takes lat/long.
// The policy allows update for own rows.
export function startLocationTracking(_userId?: string) {
    if (!navigator.geolocation) {
        console.error('Geolocation is not supported by this browser.')
        return
    }

    const id = navigator.geolocation.watchPosition(
        async (position) => {
            const now = Date.now()
            const currentCoords = {
                latitude: position.coords.latitude,
                longitude: position.coords.longitude
            }

            // Check throttling conditions
            const timeDiff = now - lastUpdate
            const distDiff = lastCoords ? calculateDistance(lastCoords, currentCoords) : Infinity

            if (timeDiff > UPDATE_INTERVAL_MS || distDiff > MIN_DISTANCE_METERS) {
                lastUpdate = now
                lastCoords = currentCoords

                try {
                    // PostGIS point format: 'POINT(long lat)'
                    // const point = `POINT(${currentCoords.longitude} ${currentCoords.latitude})`

                    const { error } = await supabase.rpc('update_user_location' as any, {
                        lat: currentCoords.latitude,
                        long: currentCoords.longitude
                    })

                    if (error) {
                        console.error('Error updating location:', error)
                    } else {
                        console.log('Location updated', currentCoords)
                    }

                } catch (err) {
                    console.error('Unexpected error updating location:', err)
                }
            }
        },
        (error) => {
            console.error('Error watching position:', error)
        },
        {
            enableHighAccuracy: true,
            timeout: 20000,
            maximumAge: 5000
        }
    )

    return () => navigator.geolocation.clearWatch(id)
}
