export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            profiles: {
                Row: {
                    id: string
                    updated_at: string | null
                    username: string | null
                    full_name: string | null
                    avatar_url: string | null
                    website: string | null
                    height_cm: number | null
                    weight_kg: number | null
                    fitness_level: 'beginner' | 'intermediate' | 'advanced' | null
                    dietary_budget_weekly: number | null
                    dietary_preferences: string[] | null
                }
                Insert: {
                    id: string
                    updated_at?: string | null
                    username?: string | null
                    full_name?: string | null
                    avatar_url?: string | null
                    website?: string | null
                    height_cm?: number | null
                    weight_kg?: number | null
                    fitness_level?: 'beginner' | 'intermediate' | 'advanced' | null
                    dietary_budget_weekly?: number | null
                    dietary_preferences?: string[] | null
                }
                Update: {
                    id?: string
                    updated_at?: string | null
                    username?: string | null
                    full_name?: string | null
                    avatar_url?: string | null
                    website?: string | null
                    height_cm?: number | null
                    weight_kg?: number | null
                    fitness_level?: 'beginner' | 'intermediate' | 'advanced' | null
                    dietary_budget_weekly?: number | null
                    dietary_preferences?: string[] | null
                }
            }
            user_locations: {
                Row: {
                    id: string
                    user_id: string
                    location: unknown // PostGIS types are tricky in raw JSON, usually returned as string or object
                    updated_at: string | null
                }
                Insert: {
                    id?: string
                    user_id: string
                    location: unknown
                    updated_at?: string | null
                }
                Update: {
                    id?: string
                    user_id?: string
                    location?: unknown
                    updated_at?: string | null
                }
            }
            exercises: {
                Row: {
                    id: string
                    name: string
                    muscle_group: string
                    equipment: string
                    difficulty: 'beginner' | 'intermediate' | 'advanced' | null
                    instructions: string | null
                    video_url: string | null
                }
                Insert: {
                    id?: string
                    name: string
                    muscle_group: string
                    equipment: string
                    difficulty?: 'beginner' | 'intermediate' | 'advanced' | null
                    instructions?: string | null
                    video_url?: string | null
                }
                Update: {
                    id?: string
                    name?: string
                    muscle_group?: string
                    equipment?: string
                    difficulty?: 'beginner' | 'intermediate' | 'advanced' | null
                    instructions?: string | null
                    video_url?: string | null
                }
            }
            workouts: {
                Row: {
                    id: string
                    user_id: string
                    name: string
                    scheduled_date: string
                    completed: boolean | null
                    created_at: string | null
                }
                Insert: {
                    id?: string
                    user_id: string
                    name: string
                    scheduled_date: string
                    completed?: boolean | null
                    created_at?: string | null
                }
                Update: {
                    id?: string
                    user_id?: string
                    name?: string
                    scheduled_date?: string
                    completed?: boolean | null
                    created_at?: string | null
                }
            }
            workout_items: {
                Row: {
                    id: string
                    workout_id: string
                    exercise_id: string
                    sets: number | null
                    reps: number | null
                    weight_kg: number | null
                    order_index: number | null
                }
                Insert: {
                    id?: string
                    workout_id: string
                    exercise_id: string
                    sets?: number | null
                    reps?: number | null
                    weight_kg?: number | null
                    order_index?: number | null
                }
                Update: {
                    id?: string
                    workout_id?: string
                    exercise_id?: string
                    sets?: number | null
                    reps?: number | null
                    weight_kg?: number | null
                    order_index?: number | null
                }
            }
            meals: {
                Row: {
                    id: string
                    user_id: string
                    title: string
                    spoonacular_id: number | null
                    ready_in_minutes: number | null
                    servings: number | null
                    price_per_serving: number | null
                    image_url: string | null
                    scheduled_date: string
                    meal_type: 'breakfast' | 'lunch' | 'dinner' | 'snack' | null
                    created_at: string | null
                }
                Insert: {
                    id?: string
                    user_id: string
                    title: string
                    spoonacular_id?: number | null
                    ready_in_minutes?: number | null
                    servings?: number | null
                    price_per_serving?: number | null
                    image_url?: string | null
                    scheduled_date: string
                    meal_type?: 'breakfast' | 'lunch' | 'dinner' | 'snack' | null
                    created_at?: string | null
                }
                Update: {
                    id?: string
                    user_id?: string
                    title?: string
                    spoonacular_id?: number | null
                    ready_in_minutes?: number | null
                    servings?: number | null
                    price_per_serving?: number | null
                    image_url?: string | null
                    scheduled_date?: string
                    meal_type?: 'breakfast' | 'lunch' | 'dinner' | 'snack' | null
                    created_at?: string | null
                }
            }
        }
        Views: {
            [_ in never]: never
        }
        Functions: {
            nearby_collaborators: {
                Args: {
                    lat: number
                    long: number
                    radius_meters?: number
                }
                Returns: {
                    username: string
                    dist_meters: number
                }[]
            }
        }
        Enums: {
            [_ in never]: never
        }
    }
}
