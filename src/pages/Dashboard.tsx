import { useState, useEffect } from 'react'
import WorkoutsCalendar from '@/features/calendar/WorkoutsCalendar'
import MealsCalendar from '@/features/calendar/MealsCalendar'
import Milestones from '@/features/dashboard/Milestones'
import { cn } from '@/lib/utils'
import { enableNotifications } from '@/lib/notifications'

export default function Dashboard() {
    const [activeTab, setActiveTab] = useState<'workouts' | 'meals'>('workouts')

    useEffect(() => {
        // Request notification permission quietly on load
        enableNotifications()
    }, [])

    return (
        <div className="p-4 pb-24 space-y-6">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-4xl font-black tracking-tighter italic uppercase text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50 drop-shadow-sm">
                    Dash<span className="text-neon-green">board</span>
                </h1>
            </div>

            {/* Milestones */}
            <div className="mb-8">
                <Milestones />
            </div>

            {/* Tabs */}
            <div className="glass-panel p-1 rounded-xl mb-6 w-fit mx-auto md:mx-0 flex gap-1">
                <button
                    onClick={() => setActiveTab('workouts')}
                    className={cn(
                        "px-6 py-2 text-sm font-bold rounded-lg transition-all duration-300 uppercase tracking-wide",
                        activeTab === 'workouts'
                            ? "bg-neon-green text-black shadow-[0_0_15px_rgba(204,255,0,0.4)]"
                            : "text-muted-foreground hover:text-white hover:bg-white/5"
                    )}
                >
                    Workouts
                </button>
                <button
                    onClick={() => setActiveTab('meals')}
                    className={cn(
                        "px-6 py-2 text-sm font-bold rounded-lg transition-all duration-300 uppercase tracking-wide",
                        activeTab === 'meals'
                            ? "bg-neon-blue text-black shadow-[0_0_15px_rgba(0,240,255,0.4)]"
                            : "text-muted-foreground hover:text-white hover:bg-white/5"
                    )}
                >
                    Meals
                </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto glass-panel rounded-2xl p-4 min-h-[400px]">
                {activeTab === 'workouts' ? (
                    <WorkoutsCalendar />
                ) : (
                    <MealsCalendar />
                )}
            </div>
        </div>
    )
}
