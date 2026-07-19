import { Link, useLocation } from 'react-router-dom'
import { Home, Dumbbell, Utensils, MapPin, Trophy, Menu } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export default function Navbar() {
    const location = useLocation()
    const isActive = (path: string) => location.pathname === path

    const navItems = [
        { name: 'Home', path: '/', icon: Home },
        { name: 'Workouts', path: '/workouts', icon: Dumbbell },
        { name: 'Nutrition', path: '/nutrition', icon: Utensils },
        { name: 'Social', path: '/social', icon: MapPin },
        { name: 'Dashboard', path: '/dashboard', icon: Trophy },
    ]

    return (
        <>
            {/* Mobile Bottom Navigation */}
            <nav className="md:hidden fixed bottom-0 left-0 right-0 border-t border-white/10 bg-black/80 backdrop-blur-xl p-2 flex justify-around items-center z-50 pb-safe">
                {navItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={cn(
                            "relative flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-300",
                            isActive(item.path) ? "text-neon-green" : "text-muted-foreground hover:text-white"
                        )}
                    >
                        {isActive(item.path) && (
                            <motion.div
                                layoutId="mobile-nav-indicator"
                                className="absolute inset-0 bg-white/5 rounded-xl"
                                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                            />
                        )}
                        <item.icon className={cn("size-6 z-10", isActive(item.path) && "drop-shadow-[0_0_8px_rgba(204,255,0,0.5)]")} />
                        <span className="text-[10px] font-medium z-10">{item.name}</span>
                    </Link>
                ))}
            </nav>

            {/* Desktop Side Navigation */}
            <nav className="hidden md:flex flex-col fixed left-0 top-0 bottom-0 w-64 border-r border-white/10 bg-black/40 backdrop-blur-xl p-6 z-50">
                <div className="flex items-center gap-3 mb-12">
                    <div className="size-10 rounded-full bg-gradient-to-tr from-neon-green to-neon-blue flex items-center justify-center">
                        <Dumbbell className="text-black size-6" />
                    </div>
                    <span className="text-xl font-bold bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
                        Flux<span className="text-neon-green">Fit</span>
                    </span>
                </div>

                <div className="flex flex-col gap-2">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={cn(
                                "relative flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group overflow-hidden",
                                isActive(item.path)
                                    ? "text-black font-semibold"
                                    : "text-muted-foreground hover:text-white hover:bg-white/5"
                            )}
                        >
                            {isActive(item.path) && (
                                <motion.div
                                    layoutId="desktop-nav-active"
                                    className="absolute inset-0 bg-neon-green"
                                    initial={false}
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}

                            <item.icon className={cn("size-5 z-10", isActive(item.path) ? "text-black" : "group-hover:scale-110 transition-transform")} />
                            <span className="z-10">{item.name}</span>
                        </Link>
                    ))}
                </div>

                <div className="mt-auto pt-6 border-t border-white/10">
                    <div className="text-xs text-muted-foreground text-center">
                        © 2026 Invisible Systems
                    </div>
                </div>
            </nav>
        </>
    )
}
