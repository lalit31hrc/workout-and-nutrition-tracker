import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Trophy, User, Activity, Wallet, ChevronRight, ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { onboardingSchema, type OnboardingData } from '@/lib/validations/onboarding'
import { cn } from '@/lib/utils'

const STEPS = [
    { id: 1, title: 'Your Goal', icon: Trophy },
    { id: 2, title: 'Physiology', icon: User },
    { id: 3, title: 'Experience', icon: Activity },
    { id: 4, title: 'Budget', icon: Wallet },
]

export default function Onboarding() {
    const navigate = useNavigate()
    const [step, setStep] = useState(1)
    const [direction, setDirection] = useState(0)

    const { register, formState: { errors }, trigger, setValue, watch } = useForm<OnboardingData>({
        resolver: zodResolver(onboardingSchema),
        defaultValues: {
            fitness_level: 'beginner',
            goal: 'build_muscle',
            gender: 'male'
        }
    })

    // Watch values for conditional styling or logic
    const selectedGoal = watch('goal')
    const selectedLevel = watch('fitness_level')

    const nextStep = async () => {
        let fieldsToValidate: (keyof OnboardingData)[] = []

        if (step === 1) fieldsToValidate = ['goal']
        if (step === 2) fieldsToValidate = ['age', 'gender', 'height_cm', 'weight_kg']
        if (step === 3) fieldsToValidate = ['fitness_level']
        if (step === 4) fieldsToValidate = ['dietary_budget_weekly']

        const isValid = await trigger(fieldsToValidate)
        if (isValid) {
            if (step < STEPS.length) {
                setDirection(1)
                setStep(s => s + 1)
            } else {
                await onSubmit(watch())
            }
        }
    }

    const prevStep = () => {
        if (step > 1) {
            setDirection(-1)
            setStep(s => s - 1)
        }
    }

    const onSubmit = async (data: OnboardingData) => {
        console.log('Onboarding Complete:', data)
        // TODO: Submit to Supabase
        // await supabase.from('profiles').insert(...)
        navigate('/')
    }

    const slideVariants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 50 : -50,
            opacity: 0
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1
        },
        exit: (direction: number) => ({
            zIndex: 0,
            x: direction < 0 ? 50 : -50,
            opacity: 0
        })
    }

    return (
        <div className="flex flex-col items-center justify-between min-h-screen relative overflow-hidden bg-black text-white">
            {/* Background Image & Overlay */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1552674605-db6ffd4facb5?q=80&w=1920&auto=format&fit=crop')` }}
            />
            <div className="absolute inset-0 z-0 bg-black/85 backdrop-blur-[2px]" />

            {/* Background Accents */}
            <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-neon-green/10 rounded-full blur-[100px] animate-pulse-slow pointer-events-none z-0" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-neon-blue/10 rounded-full blur-[100px] animate-pulse-slow pointer-events-none z-0" />

            {/* Progress Header */}
            <div className="w-full p-6 pt-12 relative z-10">
                <div className="flex justify-between items-center mb-6">
                    <Button variant="ghost" size="icon" onClick={prevStep} disabled={step === 1} className={cn("hover:bg-white/10 text-white", step === 1 ? 'opacity-0' : '')}>
                        <ChevronLeft className="size-6" />
                    </Button>
                    <div className="flex gap-2">
                        {STEPS.map((s) => (
                            <div
                                key={s.id}
                                className={cn(
                                    "h-1.5 w-8 rounded-full transition-all duration-300",
                                    step >= s.id ? "bg-neon-green shadow-[0_0_10px_rgba(204,255,0,0.5)]" : "bg-white/10"
                                )}
                            />
                        ))}
                    </div>
                    <div className="w-10" /> {/* Spacer */}
                </div>
                <h1 className="text-3xl font-black tracking-tighter uppercase italic text-center drop-shadow-md">
                    {STEPS[step - 1].title}
                </h1>
            </div>

            {/* Main Content */}
            <div className="flex-1 w-full max-w-md p-6 flex flex-col justify-center relative z-10">
                <AnimatePresence initial={false} custom={direction} mode="wait">
                    <motion.div
                        key={step}
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        className="w-full glass-panel p-6 rounded-3xl border-white/5"
                    >
                        {/* Step 1: Goal */}
                        {step === 1 && (
                            <div className="grid grid-cols-1 gap-4">
                                {['lose_weight', 'build_muscle', 'improve_endurance', 'maintain'].map((goal) => (
                                    <div
                                        key={goal}
                                        onClick={() => setValue('goal', goal as any)}
                                        className={cn(
                                            "p-5 rounded-xl border border-transparent cursor-pointer transition-all hover:scale-[1.02] flex items-center justify-between group",
                                            selectedGoal === goal
                                                ? "bg-neon-green/10 border-neon-green/50 shadow-[0_0_15px_rgba(204,255,0,0.1)]"
                                                : "bg-white/5 hover:bg-white/10"
                                        )}
                                    >
                                        <h3 className={cn("text-lg font-bold capitalize tracking-wide", selectedGoal === goal ? "text-neon-green" : "text-gray-300 group-hover:text-white")}>
                                            {goal.replace('_', ' ')}
                                        </h3>
                                        {selectedGoal === goal && <div className="size-3 rounded-full bg-neon-green shadow-[0_0_8px_#CCFF00]" />}
                                    </div>
                                ))}
                                {errors.goal && <p className="text-red-500 text-sm mt-2">{errors.goal.message}</p>}
                            </div>
                        )}

                        {/* Step 2: Physio */}
                        {step === 2 && (
                            <div className="space-y-6">
                                <div className="space-y-3">
                                    <label className="text-sm font-medium text-gray-400 uppercase tracking-wider">Gender</label>
                                    <div className="flex gap-4">
                                        {['male', 'female', 'other'].map((g) => (
                                            <button
                                                key={g}
                                                type="button"
                                                onClick={() => setValue('gender', g as any)}
                                                className={cn(
                                                    "flex-1 py-3 rounded-xl capitalize font-bold transition-all",
                                                    watch('gender') === g
                                                        ? "bg-neon-blue text-black shadow-[0_0_15px_rgba(0,240,255,0.4)]"
                                                        : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10"
                                                )}
                                            >
                                                {g}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-400 uppercase tracking-wider">Age</label>
                                        <Input
                                            type="number"
                                            {...register('age', { valueAsNumber: true })}
                                            placeholder="25"
                                            className="bg-black/50 border-white/10 focus:border-neon-blue focus:ring-neon-blue/20 text-white placeholder:text-gray-600 rounded-xl"
                                        />
                                        {errors.age && <p className="text-red-500 text-sm">{errors.age.message}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-400 uppercase tracking-wider">Height (cm)</label>
                                        <Input
                                            type="number"
                                            {...register('height_cm', { valueAsNumber: true })}
                                            placeholder="175"
                                            className="bg-black/50 border-white/10 focus:border-neon-blue focus:ring-neon-blue/20 text-white placeholder:text-gray-600 rounded-xl"
                                        />
                                        {errors.height_cm && <p className="text-red-500 text-sm">{errors.height_cm.message}</p>}
                                    </div>
                                    <div className="space-y-2 col-span-2">
                                        <label className="text-sm font-medium text-gray-400 uppercase tracking-wider">Weight (kg)</label>
                                        <Input
                                            type="number"
                                            {...register('weight_kg', { valueAsNumber: true })}
                                            placeholder="70"
                                            className="bg-black/50 border-white/10 focus:border-neon-blue focus:ring-neon-blue/20 text-white placeholder:text-gray-600 rounded-xl"
                                        />
                                        {errors.weight_kg && <p className="text-red-500 text-sm">{errors.weight_kg.message}</p>}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 3: Experience */}
                        {step === 3 && (
                            <div className="grid grid-cols-1 gap-4">
                                {['beginner', 'intermediate', 'advanced'].map((level) => (
                                    <div
                                        key={level}
                                        onClick={() => setValue('fitness_level', level as any)}
                                        className={cn(
                                            "p-5 rounded-xl border border-transparent cursor-pointer transition-all hover:scale-[1.02] group",
                                            selectedLevel === level
                                                ? "bg-neon-green/10 border-neon-green/50 shadow-[0_0_15px_rgba(204,255,0,0.1)]"
                                                : "bg-white/5 hover:bg-white/10"
                                        )}
                                    >
                                        <h3 className={cn("text-lg font-bold capitalize tracking-wide", selectedLevel === level ? "text-neon-green" : "text-gray-300 group-hover:text-white")}>
                                            {level}
                                        </h3>
                                        <p className="text-sm text-gray-400 mt-1">
                                            {level === 'beginner' && "I'm new to fitness"}
                                            {level === 'intermediate' && "I train consistently"}
                                            {level === 'advanced' && "I push my limits daily"}
                                        </p>
                                    </div>
                                ))}
                                {errors.fitness_level && <p className="text-red-500 text-sm mt-2">{errors.fitness_level.message}</p>}
                            </div>
                        )}

                        {/* Step 4: Budget */}
                        {step === 4 && (
                            <div className="space-y-8 py-4">
                                <div className="text-center space-y-2">
                                    <h2 className="text-7xl font-black tracking-tighter text-neon-green drop-shadow-[0_0_10px_rgba(204,255,0,0.4)]">
                                        ${watch('dietary_budget_weekly') || 0}
                                    </h2>
                                    <p className="text-gray-400 font-medium uppercase tracking-wide text-xs">per week for groceries</p>
                                </div>

                                <div className="space-y-6">
                                    <label className="text-sm font-medium text-gray-400 uppercase tracking-wider block text-center">Adjust your budget</label>
                                    <input
                                        type="range"
                                        min="20"
                                        max="500"
                                        step="10"
                                        className="w-full accent-neon-green h-2 bg-white/20 rounded-lg appearance-none cursor-pointer"
                                        {...register('dietary_budget_weekly', { valueAsNumber: true })}
                                    />
                                    <div className="flex justify-between text-xs text-gray-500 font-mono">
                                        <span>$20</span>
                                        <span>$500+</span>
                                    </div>
                                </div>
                                {errors.dietary_budget_weekly && <p className="text-red-500 text-sm">{errors.dietary_budget_weekly.message}</p>}
                            </div>
                        )}

                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Footer Actions */}
            <div className="w-full p-6 pb-safe relative z-10">
                <Button
                    size="lg"
                    className="w-full text-lg h-14 bg-white text-black hover:bg-gray-200 rounded-xl font-bold uppercase tracking-widest transition-transform hover:scale-105"
                    onClick={nextStep}
                >
                    {step === STEPS.length ? 'Start Journey' : 'Next'}
                    <ChevronRight className="ml-2 size-5" />
                </Button>
            </div>
        </div>
    )
}
