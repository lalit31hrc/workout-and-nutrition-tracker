import * as z from 'zod'

export const onboardingSchema = z.object({
    // Step 1: Goal
    goal: z.enum(['lose_weight', 'build_muscle', 'improve_endurance', 'maintain']),

    // Step 2: Physio
    gender: z.enum(['male', 'female', 'other']),
    age: z.number().min(13).max(100),
    height_cm: z.number().min(50).max(300),
    weight_kg: z.number().min(20).max(300),

    // Step 3: Experience
    fitness_level: z.enum(['beginner', 'intermediate', 'advanced']),

    // Step 4: Budget
    dietary_budget_weekly: z.number().min(0),
    dietary_preferences: z.array(z.string()).optional(),
})

export type OnboardingData = z.infer<typeof onboardingSchema>
