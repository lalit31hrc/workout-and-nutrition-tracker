import { useEffect, useState } from 'react'
import { Trophy, Flame, Dumbbell } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/components/AuthProvider'
import { motion } from 'framer-motion'

export default function Milestones() {
    const { user } = useAuth()
    const [streak, setStreak] = useState(0)
    const [totalWorkouts, setTotalWorkouts] = useState(0)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (!user) return

        const fetchStats = async () => {
            setLoading(true)

            // Fetch all completed workouts sorted by date
            const { data, error } = await supabase
                .from('workouts')
                .select('scheduled_date')
                .eq('user_id', user.id)
                .eq('completed', true)
                .order('scheduled_date', { ascending: false })
                .returns<{ scheduled_date: string }[]>()

            if (error) {
                console.error('Error fetching stats:', error)
                setLoading(false)
                return
            }

            const workouts = data || []
            setTotalWorkouts(workouts.length)

            // Calculate Streak
            let currentStreak = 0
            if (workouts.length > 0) {
                // Simple daily streak logic
                // Check if last workout was today or yesterday
                const today = new Date().toDateString()
                const yesterday = new Date(Date.now() - 86400000).toDateString()
                const lastWorkoutDate = new Date(workouts[0].scheduled_date).toDateString()

                if (lastWorkoutDate === today || lastWorkoutDate === yesterday) {
                    currentStreak = 1
                    let prevDate = new Date(workouts[0].scheduled_date)

                    for (let i = 1; i < workouts.length; i++) {
                        const currDate = new Date(workouts[i].scheduled_date)
                        const diffTime = Math.abs(prevDate.getTime() - currDate.getTime())
                        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

                        if (diffDays === 1) {
                            currentStreak++
                            prevDate = currDate
                        } else if (diffDays === 0) {
                            // Same day, continue
                            continue
                        } else {
                            break
                        }
                    }
                }
            }
            setStreak(currentStreak)
            setLoading(false)
        }

        fetchStats()
    }, [user])

    return (
        <div className="grid grid-cols-2 gap-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05 }}
                className="glass-panel p-4 rounded-2xl flex flex-col items-center justify-center space-y-2 text-center relative overflow-hidden group"
            >
                <div className="absolute inset-0 bg-gradient-to-br from-neon-green/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="p-3 bg-neon-green/20 rounded-full neon-border z-10">
                    <Flame className="size-6 text-neon-green drop-shadow-[0_0_8px_rgba(204,255,0,0.8)]" />
                </div>
                <div className="z-10">
                    <span className="text-3xl font-black block text-white drop-shadow-md">{loading ? '-' : streak}</span>
                    <span className="text-[10px] text-neon-green uppercase tracking-widest font-bold">Day Streak</span>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="glass-panel p-4 rounded-2xl flex flex-col items-center justify-center space-y-2 text-center relative overflow-hidden group"
            >
                <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="p-3 bg-neon-blue/20 rounded-full neon-border z-10">
                    <Dumbbell className="size-6 text-neon-blue drop-shadow-[0_0_8px_rgba(0,240,255,0.8)]" />
                </div>
                <div className="z-10">
                    <span className="text-3xl font-black block text-white drop-shadow-md">{loading ? '-' : totalWorkouts}</span>
                    <span className="text-[10px] text-neon-blue uppercase tracking-widest font-bold">Workouts</span>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="col-span-2 glass-panel p-5 rounded-2xl relative"
            >
                <div className="flex items-center gap-3 mb-3">
                    <Trophy className="size-5 text-yellow-500 drop-shadow-[0_0_10px_rgba(234,179,8,0.5)]" />
                    <h3 className="font-bold text-lg">Next Milestone</h3>
                </div>
                <div className="space-y-3">
                    <div className="flex justify-between text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        <span>Iron Athlete</span>
                        <span>{totalWorkouts} / 10</span>
                    </div>
                    <div className="h-3 bg-black/50 rounded-full overflow-hidden border border-white/5">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.min((totalWorkouts / 10) * 100, 100)}%` }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="h-full bg-gradient-to-r from-neon-green to-neon-blue shadow-[0_0_15px_rgba(204,255,0,0.5)]"
                        />
                    </div>
                    <p className="text-xs text-muted-foreground pt-1">Complete 10 workouts to unlock the <span className="text-neon-green">Iron Badge</span>.</p>
                </div>
            </motion.div>
        </div>
    )
}
