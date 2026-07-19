import { motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Link } from 'react-router-dom'

export default function Home() {
    return (
        <div className="relative min-h-screen pb-24 md:pb-0 overflow-hidden">
            {/* Hero Section */}
            <div className="relative h-[70vh] w-full overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: `url('https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1920&auto=format&fit=crop')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-black/60 to-transparent" />

                <div className="absolute bottom-0 left-0 p-6 w-full max-w-3xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4"
                    >
                        <span className="inline-block px-3 py-1 bg-neon-green/20 border border-neon-green/50 text-neon-green text-xs font-bold uppercase tracking-widest rounded-full backdrop-blur-md">
                            Daily Motivation
                        </span>
                        <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white uppercase italic leading-none drop-shadow-xl">
                            Train <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-neon-blue">Insane</span><br />
                            Or Remain <span className="text-gray-500">Same.</span>
                        </h1>
                        <p className="text-gray-300 max-w-md text-sm md:text-base font-medium">
                            Your body can stand almost anything. It’s your mind that you have to convince. Start your workout today.
                        </p>

                        <div className="flex gap-3 pt-2">
                            <Link to="/workouts">
                                <Button className="bg-neon-green text-black hover:bg-neon-green/90 font-bold uppercase tracking-wider rounded-xl h-12 px-8 shadow-[0_0_20px_rgba(204,255,0,0.4)]">
                                    Start Workout
                                </Button>
                            </Link>
                            <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 rounded-xl h-12 px-6">
                                <Play className="size-5 mr-2" />
                                Watch Tutorial
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Quick Stats / Today's Plan */}
            <div className="p-6 space-y-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold uppercase tracking-tight">Today's <span className="text-neon-blue">Focus</span></h2>
                    <Link to="/dashboard" className="text-xs text-gray-400 hover:text-white flex items-center">
                        View All <ArrowRight className="size-3 ml-1" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Card 1 */}
                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="glass-panel p-5 rounded-2xl border-white/5 relative overflow-hidden group"
                    >
                        <div className="absolute inset-0 bg-cover bg-center opacity-20 group-hover:opacity-30 transition-opacity" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1000')` }} />
                        <div className="relative z-10">
                            <h3 className="text-2xl font-black italic uppercase">Push Day</h3>
                            <p className="text-sm text-gray-400">Chest, Shoulders, Triceps</p>
                            <div className="mt-4 flex items-center gap-2">
                                <span className="text-xs font-bold bg-white/10 px-2 py-1 rounded">45 MIN</span>
                                <span className="text-xs font-bold bg-neon-blue/20 text-neon-blue px-2 py-1 rounded">INTENSE</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Card 2 */}
                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="glass-panel p-5 rounded-2xl border-white/5 relative overflow-hidden group"
                    >
                        <div className="absolute inset-0 bg-cover bg-center opacity-20 group-hover:opacity-30 transition-opacity" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1000')` }} />
                        <div className="relative z-10">
                            <h3 className="text-2xl font-black italic uppercase">Meal Prep</h3>
                            <p className="text-sm text-gray-400">High Protein Plan</p>
                            <div className="mt-4 flex items-center gap-2">
                                <span className="text-xs font-bold bg-white/10 px-2 py-1 rounded">2400 KCAL</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}
