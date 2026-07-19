import WorkoutBuilder from '@/features/workouts/WorkoutBuilder'
import { motion } from 'framer-motion'

export default function Workouts() {
    return (
        <div className="relative h-full min-h-screen overflow-hidden">
            {/* Background Image & Overlay */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop')` }}
            />
            <div className="absolute inset-0 z-0 bg-black/80 backdrop-blur-sm" />

            {/* Background Accents */}
            <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-neon-green/10 rounded-full blur-[100px] animate-pulse-slow pointer-events-none z-0" />

            <div className="relative z-10 h-full overflow-y-auto pb-20">
                <div className="p-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8"
                    >
                        <h1 className="text-4xl font-black tracking-tighter italic uppercase text-white drop-shadow-lg mb-2">
                            Browse <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-neon-blue">Workouts</span>
                        </h1>
                        <p className="text-gray-400 font-medium">Select a program to construct your perfect routine.</p>
                    </motion.div>

                    <div className="glass-panel p-6 rounded-2xl border-white/5">
                        <WorkoutBuilder />
                    </div>
                </div>
            </div>
        </div>
    )
}
