import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Dumbbell, Activity, Check, ChevronRight, ChevronLeft, Save } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useAuth } from '@/components/AuthProvider'
import { type Database } from '@/types/database.types'

type Step = 'equipment' | 'muscles' | 'review'
type Exercise = Database['public']['Tables']['exercises']['Row']

const EQUIPMENT_OPTIONS = [
    { id: 'bodyweight', label: 'Bodyweight', icon: Activity },
    { id: 'dumbbell', label: 'Dumbbells', icon: Dumbbell },
    { id: 'barbell', label: 'Barbell', icon: Dumbbell },
    { id: 'kettlebell', label: 'Kettlebell', icon: Dumbbell },
]

const MUSCLE_OPTIONS = [
    { id: 'full_body', label: 'Full Body' },
    { id: 'chest', label: 'Chest' },
    { id: 'back', label: 'Back' },
    { id: 'legs', label: 'Legs' },
    { id: 'core', label: 'Core' },
]

export default function WorkoutBuilder() {
    const navigate = useNavigate()
    const { user } = useAuth()
    const [step, setStep] = useState<Step>('equipment')
    const [selectedEquipment, setSelectedEquipment] = useState<string[]>([])
    const [selectedMuscles, setSelectedMuscles] = useState<string[]>([])
    const [generatedWorkout, setGeneratedWorkout] = useState<Exercise[]>([])

    const toggleSelection = (id: string, current: string[], set: (val: string[]) => void) => {
        if (current.includes(id)) {
            set(current.filter(i => i !== id))
        } else {
            set([...current, id])
        }
    }

    const [loading, setLoading] = useState(false)

    // ... (toggleSelection remains the same)

    const seedExercises = async () => {
        const { error } = await supabase.from('exercises').insert([
            { name: 'Push Up', muscle_group: 'chest', equipment: 'bodyweight', difficulty: 'beginner', instructions: 'Start in a plank position. Lower your body until your chest nearly touches the floor. Push back up.' },
            { name: 'Squat', muscle_group: 'legs', equipment: 'bodyweight', difficulty: 'beginner', instructions: 'Stand with feet hip-width apart. Lower your hips back and down as if sitting in a chair. Stand back up.' },
            { name: 'Pull Up', muscle_group: 'back', equipment: 'bodyweight', difficulty: 'intermediate', instructions: 'Hang from a bar with palms facing away. Pull your body up until your chin is over the bar.' },
            { name: 'Dumbbell Bench Press', muscle_group: 'chest', equipment: 'dumbbell', difficulty: 'intermediate', instructions: 'Lie on a bench. Press dumbbells up over your chest.' },
            { name: 'Dumbbell Row', muscle_group: 'back', equipment: 'dumbbell', difficulty: 'beginner', instructions: 'Bend over at the waist. Pull a dumbbell up to your hip.' },
            { name: 'Dumbbell Goblet Squat', muscle_group: 'legs', equipment: 'dumbbell', difficulty: 'beginner', instructions: 'Hold a dumbbell at your chest. Squat down.' },
            { name: 'Barbell Deadlift', muscle_group: 'back', equipment: 'barbell', difficulty: 'advanced', instructions: 'Lift a loaded barbell from the ground to hip level.' },
            { name: 'Barbell Squat', muscle_group: 'legs', equipment: 'barbell', difficulty: 'advanced', instructions: 'Squat with a barbell across your upper back.' },
            { name: 'Barbell Bench Press', muscle_group: 'chest', equipment: 'barbell', difficulty: 'intermediate', instructions: 'Press a barbell up from your chest while lying on a bench.' },
            { name: 'Burpee', muscle_group: 'full_body', equipment: 'bodyweight', difficulty: 'intermediate', instructions: 'Drop to a squat, kick feet back, do a push up, jump feet forward, jump up.' },
            { name: 'Plank', muscle_group: 'core', equipment: 'bodyweight', difficulty: 'beginner', instructions: 'Hold a top push-up position on your elbows.' },
            { name: 'Kettlebell Swing', muscle_group: 'full_body', equipment: 'kettlebell', difficulty: 'intermediate', instructions: 'Swing a kettlebell between your legs and up to chest height using your hips.' },
            { name: 'Kettlebell Snatch', muscle_group: 'full_body', equipment: 'kettlebell', difficulty: 'advanced', instructions: 'Lift a kettlebell from floor to overhead in one motion.' }
        ])

        if (error) {
            console.error('Error seeding exercises:', error)
        }
        return !error
    }

    const generateWorkout = async () => {
        setLoading(true)
        try {
            let query = supabase.from('exercises').select('*')

            if (selectedEquipment.length > 0) {
                query = query.in('equipment', selectedEquipment)
            }
            if (selectedMuscles.length > 0) {
                if (!selectedMuscles.includes('full_body')) {
                    query = query.in('muscle_group', selectedMuscles)
                }
            }

            // Explicitly cast the response to avoid 'never' issues if inference fails
            let { data, error } = await query.limit(10)

            // Auto-seed if empty and no specific filters (or generally if empty for now to help user)
            // In a real app we might only seed if the TABLE is empty, but here we can try to recover.
            if ((!data || data.length === 0) && !error) {
                // Check if table is truly empty or just no results
                const { count } = await supabase.from('exercises').select('*', { count: 'exact', head: true })

                if (count === 0) {
                    console.log('Exercises table empty, seeding...')
                    const seeded = await seedExercises()
                    if (seeded) {
                        // Retry fetch
                        const retry = await query.limit(10)
                        data = retry.data
                        error = retry.error
                    }
                }
            }

            if (error) {
                console.error('Error fetching exercises:', error)
                // Don't return, let it show empty state or error in UI
            }

            setGeneratedWorkout((data as Exercise[]) || [])
            setStep('review')
        } catch (e) {
            console.error(e)
        } finally {
            setLoading(false)
        }
    }

    const saveWorkout = async () => {
        if (!user) return

        // 1. Create Workout
        const { data: workoutData, error: workoutError } = await supabase
            .from('workouts')
            .insert({
                user_id: user.id,
                name: `Custom Workout ${new Date().toLocaleDateString()}`,
                scheduled_date: new Date().toISOString(),
                completed: false
            } as any)
            .select()
            .single()

        if (workoutError || !workoutData) {
            console.error('Error saving workout:', workoutError)
            return
        }

        // Explicitly cast workoutData to any to avoid 'never' type inference issues
        const workoutId = (workoutData as any).id

        // 2. Create Workout Items
        const items = generatedWorkout.map((ex, index) => ({
            workout_id: workoutId,
            exercise_id: ex.id,
            sets: 3,
            reps: 10,
            order_index: index,
            weight_kg: 0 // Default value
        }))

        const { error: itemsError } = await supabase
            .from('workout_items')
            .insert(items as any)

        if (itemsError) {
            console.error('Error saving items:', itemsError)
        } else {
            navigate('/dashboard')
        }
    }

    return (
        <div className="flex flex-col h-full space-y-6 text-white">
            {/* Header Steps */}
            <div className="flex items-center justify-between pointer-events-none">
                <h2 className="text-3xl font-black italic uppercase tracking-tighter drop-shadow-md">
                    {step === 'equipment' && <span>Select <span className="text-neon-green">Equipment</span></span>}
                    {step === 'muscles' && <span>Target <span className="text-neon-blue">Muscles</span></span>}
                    {step === 'review' && <span>Your <span className="text-purple-500">Workout</span></span>}
                </h2>
                <div className="text-sm font-bold bg-white/10 px-3 py-1 rounded-full backdrop-blur-md border border-white/5">
                    Step {step === 'equipment' ? 1 : step === 'muscles' ? 2 : 3}/3
                </div>
            </div>

            <AnimatePresence mode="wait">
                {step === 'equipment' && (
                    <motion.div
                        key="equipment"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="grid grid-cols-2 gap-4 flex-1 overflow-y-auto p-1"
                    >
                        {EQUIPMENT_OPTIONS.map((opt) => (
                            <div
                                key={opt.id}
                                onClick={() => toggleSelection(opt.id, selectedEquipment, setSelectedEquipment)}
                                className={cn(
                                    "flex flex-col items-center justify-center p-6 rounded-2xl cursor-pointer transition-all duration-300 aspect-square group relative overflow-hidden",
                                    selectedEquipment.includes(opt.id)
                                        ? "bg-neon-green/10 border-2 border-neon-green shadow-[0_0_20px_rgba(204,255,0,0.2)]"
                                        : "bg-white/5 border border-white/10 hover:bg-white/10 hover:scale-[1.02]"
                                )}
                            >
                                <opt.icon className={cn(
                                    "size-10 mb-3 transition-colors duration-300",
                                    selectedEquipment.includes(opt.id) ? "text-neon-green" : "text-gray-400 group-hover:text-white"
                                )} />
                                <span className={cn(
                                    "font-bold text-lg text-center tracking-wide uppercase",
                                    selectedEquipment.includes(opt.id) ? "text-white" : "text-gray-400 group-hover:text-white"
                                )}>{opt.label}</span>

                                {selectedEquipment.includes(opt.id) && (
                                    <div className="absolute top-2 right-2">
                                        <Check className="size-5 text-neon-green" />
                                    </div>
                                )}
                            </div>
                        ))}
                    </motion.div>
                )}

                {step === 'muscles' && (
                    <motion.div
                        key="muscles"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="grid grid-cols-1 gap-3 flex-1 overflow-y-auto p-1"
                    >
                        {MUSCLE_OPTIONS.map((opt) => (
                            <div
                                key={opt.id}
                                onClick={() => toggleSelection(opt.id, selectedMuscles, setSelectedMuscles)}
                                className={cn(
                                    "p-5 rounded-xl cursor-pointer transition-all duration-300 flex items-center justify-between group",
                                    selectedMuscles.includes(opt.id)
                                        ? "bg-neon-blue/10 border border-neon-blue shadow-[0_0_15px_rgba(0,240,255,0.2)]"
                                        : "bg-white/5 border border-white/10 hover:bg-white/10 hover:pl-6"
                                )}
                            >
                                <span className={cn(
                                    "font-bold text-lg tracking-wide uppercase",
                                    selectedMuscles.includes(opt.id) ? "text-white" : "text-gray-400 group-hover:text-white"
                                )}>{opt.label}</span>
                                {selectedMuscles.includes(opt.id) && <Check className="size-6 text-neon-blue drop-shadow-[0_0_5px_rgba(0,240,255,0.8)]" />}
                            </div>
                        ))}
                    </motion.div>
                )}

                {step === 'review' && (
                    <motion.div
                        key="review"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="flex-1 overflow-y-auto space-y-4 p-1"
                    >
                        {generatedWorkout.length === 0 ? (
                            <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                                <p className="text-gray-400 text-lg">No exercises found matching criteria.</p>
                                <Button onClick={() => setStep('equipment')} variant="outline" className="border-neon-green/50 text-neon-green hover:bg-neon-green/10">
                                    Try Different Options
                                </Button>
                                {/* Fallback for Empty DB - In real app, we'd seed or show specific error */}
                                <p className="text-xs text-red-400/80 max-w-xs">
                                    (Dev Note: Ensure 'exercises' table in Supabase has data. If empty, please run seed script.)
                                </p>
                            </div>
                        ) : (
                            generatedWorkout.map((ex, index) => (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    key={ex.id}
                                    className="p-4 rounded-xl bg-white/5 border border-white/10 flex justify-between items-center group hover:bg-white/10 transition-colors"
                                >
                                    <div>
                                        <h4 className="font-bold text-lg text-white group-hover:text-neon-green transition-colors">{ex.name}</h4>
                                        <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold mt-1">
                                            {ex.muscle_group} • <span className="text-neon-blue">{ex.equipment}</span>
                                        </p>
                                    </div>
                                    <div className="flex flex-col items-end gap-1">
                                        <div className="text-xs font-bold bg-black/40 text-gray-300 px-2 py-1 rounded border border-white/5">
                                            3 SETS
                                        </div>
                                        <div className="text-xs font-bold bg-black/40 text-gray-300 px-2 py-1 rounded border border-white/5">
                                            10 REPS
                                        </div>
                                    </div>
                                </motion.div>
                            ))
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="pt-4 flex justify-between items-center relative z-20">
                {step !== 'equipment' ? (
                    <Button variant="ghost" onClick={() => {
                        if (step === 'muscles') setStep('equipment')
                        if (step === 'review') setStep('muscles')
                    }} className="text-gray-400 hover:text-white hover:bg-white/10 uppercase tracking-wider font-bold">
                        <ChevronLeft className="mr-2 size-5" /> Back
                    </Button>
                ) : <div />}

                <div>
                    {step === 'equipment' && (
                        <Button
                            onClick={() => setStep('muscles')}
                            disabled={selectedEquipment.length === 0}
                            className="bg-neon-green text-black hover:bg-neon-green/90 font-bold uppercase tracking-widest shadow-[0_0_15px_rgba(204,255,0,0.4)] px-8 h-12 rounded-xl"
                        >
                            Next Step <ChevronRight className="ml-2 size-5" />
                        </Button>
                    )}
                    {step === 'muscles' && (
                        <Button
                            onClick={generateWorkout}
                            disabled={selectedMuscles.length === 0}
                            className="bg-neon-blue text-black hover:bg-neon-blue/90 font-bold uppercase tracking-widest shadow-[0_0_15px_rgba(0,240,255,0.4)] px-8 h-12 rounded-xl"
                        >
                            Generate Plan <Activity className="ml-2 size-5" />
                        </Button>
                    )}
                    {step === 'review' && (
                        <Button
                            onClick={saveWorkout}
                            disabled={generatedWorkout.length === 0}
                            className="bg-purple-600 text-white hover:bg-purple-500 font-bold uppercase tracking-widest shadow-[0_0_15px_rgba(147,51,234,0.4)] px-8 h-12 rounded-xl"
                        >
                            Save Routine <Save className="ml-2 size-5" />
                        </Button>
                    )}
                </div>
            </div>
        </div>
    )
}
