import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, ChefHat, Leaf, Beef, Egg, IndianRupee } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

type DietType = 'veg' | 'non-veg' | 'egg'

export default function Nutrition() {
    const [dietType, setDietType] = useState<DietType>('veg')
    const [budget, setBudget] = useState('')

    return (
        <div className="relative min-h-screen pb-20 overflow-hidden">
            {/* Background Image & Overlay */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2070&auto=format&fit=crop')` }}
            />
            <div className="absolute inset-0 z-0 bg-black/80 backdrop-blur-sm" />

            {/* Background Accents */}
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-neon-green/10 rounded-full blur-[100px] animate-pulse-slow pointer-events-none z-0" />

            <div className="relative z-10 p-6 space-y-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-2"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-green/20 border border-neon-green/50 text-neon-green text-xs font-bold uppercase tracking-widest backdrop-blur-md">
                        <ChefHat className="size-3" />
                        <span>Smart Nutrition</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black tracking-tighter italic uppercase text-white drop-shadow-lg">
                        Fuel Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-neon-blue">Body</span>
                    </h1>
                    <p className="text-gray-400 font-medium max-w-xl">
                        Personalized meal plans tailored to your specific dietary preferences and budget.
                    </p>
                </motion.div>

                {/* Filters Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="glass-panel p-6 rounded-3xl border-white/5 space-y-6"
                >
                    {/* Diet Type Selector */}
                    <div className="space-y-3">
                        <label className="text-sm font-bold uppercase tracking-wider text-gray-400">Dietary Preference</label>
                        <div className="grid grid-cols-3 gap-3">
                            <button
                                onClick={() => setDietType('veg')}
                                className={cn(
                                    "flex flex-col items-center justify-center gap-2 p-4 rounded-2xl border transition-all duration-300",
                                    dietType === 'veg'
                                        ? "bg-green-500/20 border-green-500 text-green-400 shadow-[0_0_15px_rgba(34,197,94,0.3)]"
                                        : "bg-white/5 border-white/10 text-gray-500 hover:bg-white/10 hover:border-white/20"
                                )}
                            >
                                <Leaf className="size-6" />
                                <span className="font-bold text-xs uppercase">Veg</span>
                            </button>
                            <button
                                onClick={() => setDietType('egg')}
                                className={cn(
                                    "flex flex-col items-center justify-center gap-2 p-4 rounded-2xl border transition-all duration-300",
                                    dietType === 'egg'
                                        ? "bg-yellow-500/20 border-yellow-500 text-yellow-400 shadow-[0_0_15px_rgba(234,179,8,0.3)]"
                                        : "bg-white/5 border-white/10 text-gray-500 hover:bg-white/10 hover:border-white/20"
                                )}
                            >
                                <Egg className="size-6" />
                                <span className="font-bold text-xs uppercase">Egg</span>
                            </button>
                            <button
                                onClick={() => setDietType('non-veg')}
                                className={cn(
                                    "flex flex-col items-center justify-center gap-2 p-4 rounded-2xl border transition-all duration-300",
                                    dietType === 'non-veg'
                                        ? "bg-red-500/20 border-red-500 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.3)]"
                                        : "bg-white/5 border-white/10 text-gray-500 hover:bg-white/10 hover:border-white/20"
                                )}
                            >
                                <Beef className="size-6" />
                                <span className="font-bold text-xs uppercase">Non-Veg</span>
                            </button>
                        </div>
                    </div>

                    {/* Budget Input */}
                    <div className="space-y-3">
                        <label className="text-sm font-bold uppercase tracking-wider text-gray-400">Weekly Budget (INR)</label>
                        <div className="relative">
                            <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
                            <Input
                                type="number"
                                placeholder="2000"
                                value={budget}
                                onChange={(e) => setBudget(e.target.value)}
                                className="pl-12 h-14 bg-black/40 border-white/10 focus:border-neon-green/50 focus:ring-neon-green/20 text-lg font-bold rounded-xl"
                            />
                        </div>
                    </div>

                    <Button className="w-full h-14 bg-neon-green text-black hover:bg-neon-green/90 font-bold uppercase tracking-widest shadow-[0_0_20px_rgba(204,255,0,0.4)] rounded-xl text-lg">
                        Generate Meal Plan <Search className="ml-2 size-5" />
                    </Button>
                </motion.div>

                {/* Meal Cards Area (Placeholder) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Placeholder Content used to show off design */}
                </div>
            </div>
        </div>
    )
}
