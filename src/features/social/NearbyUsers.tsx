import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, User, Loader2 } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/components/AuthProvider'
import { startLocationTracking } from '@/lib/location'

type NearbyUser = {
    username: string
    dist_meters: number
    avatar_url?: string // If we had this in the RPC return
}

export default function NearbyUsers() {
    const { user } = useAuth()
    const [nearby, setNearby] = useState<NearbyUser[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        if (!user) return

        // Start tracking location
        const stopTracking = startLocationTracking(user.id)

        // Poll for nearby users every 60 seconds (or less for demo)
        const fetchNearby = async () => {
            setLoading(true)
            // We need our current location to query nearby users? 
            // Actually the RPC function `nearby_collaborators` usually takes lat/long as args.
            // So we need to get current position once to call the RPC.

            navigator.geolocation.getCurrentPosition(async (position) => {
                const { latitude, longitude } = position.coords

                const { data, error } = await supabase.rpc('nearby_collaborators' as any, {
                    lat: latitude,
                    long: longitude,
                    radius_meters: 5000 // 5km radius
                })

                if (error) {
                    console.error('Error fetching nearby users:', error)
                    setError('Could not find nearby users.')
                } else {
                    // Filter out self if the RPC returns self (it likely won't if logic is correct, but safe to check)
                    // The RPC signature in types file returns { username, dist_meters }
                    setNearby(data || [])
                }
                setLoading(false)
            }, (err) => {
                console.error("Location error", err)
                setError("Location access denied or unavailable.")
                setLoading(false)
            })
        }

        fetchNearby()
        const interval = setInterval(fetchNearby, 60000)

        return () => {
            if (stopTracking) stopTracking()
            clearInterval(interval)
        }
    }, [user])

    return (
        <div className="h-full flex flex-col p-4 space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Nearby Athletes</h2>
                <MapPin className="size-6 text-muted-foreground" />
            </div>

            {loading && <div className="flex justify-center p-8"><Loader2 className="animate-spin" /></div>}

            {error && <p className="text-red-500 text-sm text-center">{error}</p>}

            <div className="flex-1 overflow-y-auto space-y-3">
                {nearby.length === 0 && !loading && !error && (
                    <div className="text-center text-muted-foreground p-8">
                        <p>No one is working out nearby.</p>
                        <p className="text-xs mt-2">Go to the park and be the first!</p>
                    </div>
                )}

                {nearby.map((buddy, i) => (
                    <motion.div
                        key={i} // Use username or unique ID if available
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center justify-between p-4 bg-card border border-border rounded-lg shadow-sm"
                    >
                        <div className="flex items-center gap-3">
                            <div className="size-10 bg-primary/10 rounded-full flex items-center justify-center">
                                <User className="size-5 text-primary" />
                            </div>
                            <div>
                                <h4 className="font-bold">{buddy.username || 'Anonymous Athlete'}</h4>
                                <span className="text-xs text-muted-foreground">Nearby</span>
                            </div>
                        </div>
                        <div className="text-right">
                            <span className="block font-mono font-bold text-lg">
                                {buddy.dist_meters < 1000
                                    ? `${Math.round(buddy.dist_meters)}m`
                                    : `${(buddy.dist_meters / 1000).toFixed(1)}km`
                                }
                            </span>
                            <span className="text-xs text-muted-foreground">away</span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}
