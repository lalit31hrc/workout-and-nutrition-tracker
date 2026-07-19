import { useState } from 'react'
import { motion } from 'framer-motion'
import { Utensils, DollarSign, Save } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { searchRecipesByBudget, type Recipe } from '@/lib/spoonacular'
import { useAuth } from '@/components/AuthProvider'

export default function NutritionPlanner() {
    const { user } = useAuth()
    const navigate = useNavigate()
    const [budget, setBudget] = useState(100)
    const [recipes, setRecipes] = useState<Recipe[]>([])
    const [loading, setLoading] = useState(false)

    const handleGenerate = async () => {
        setLoading(true)
        // Heuristic: Divide weekly budget by 21 meals (3 per day * 7) to get approx cost per serving target?
        // Or just fetch cheap recipes.
        // Spoonacular's complexSearch isn't a full meal planner, but we can search for affordable recipes.
        const results = await searchRecipesByBudget(budget)
        setRecipes(results)
        setLoading(false)
    }

    const saveMealPlan = async () => {
        if (!user || recipes.length === 0) return

        // Save each recipe as a meal for the next few days
        // Simple logic: Assign 3 recipes per day starting tomorrow
        const tomorrow = new Date()
        tomorrow.setDate(tomorrow.getDate() + 1)

        const mealsToInsert = recipes.map((recipe, index) => {
            const mealDate = new Date(tomorrow)
            mealDate.setDate(tomorrow.getDate() + Math.floor(index / 3)) // 3 meals per day

            let type: 'breakfast' | 'lunch' | 'dinner' = 'dinner'
            if (index % 3 === 0) type = 'breakfast'
            if (index % 3 === 1) type = 'lunch'

            return {
                user_id: user.id,
                title: recipe.title,
                spoonacular_id: recipe.id,
                ready_in_minutes: recipe.readyInMinutes,
                servings: recipe.servings,
                price_per_serving: recipe.pricePerServing / 100, // Convert cents to dollars
                image_url: recipe.image,
                scheduled_date: mealDate.toISOString(),
                meal_type: type
            }
        })

        const { error } = await supabase.from('meals').insert(mealsToInsert as any)

        if (error) {
            console.error('Error saving meal plan:', error)
        } else {
            navigate('/dashboard')
        }
    }

    return (
        <div className="flex flex-col h-full p-4 space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Nutrition Planner</h2>
                <Utensils className="size-6 text-muted-foreground" />
            </div>

            {/* Budget Input */}
            <div className="space-y-4">
                <label className="text-sm font-medium">Weekly Budget ($)</label>
                <div className="flex items-center gap-4">
                    <DollarSign className="size-5 text-muted-foreground" />
                    <Input
                        type="number"
                        value={budget}
                        onChange={(e) => setBudget(Number(e.target.value))}
                        className="text-lg font-bold"
                    />
                </div>
                <input
                    type="range"
                    min="50"
                    max="500"
                    step="10"
                    value={budget}
                    onChange={(e) => setBudget(Number(e.target.value))}
                    className="w-full accent-primary h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer dark:bg-slate-700"
                />
            </div>

            <Button onClick={handleGenerate} disabled={loading} size="lg" className="w-full">
                {loading ? 'Generating...' : 'Generate Plan'}
            </Button>

            {/* Results */}
            <div className="flex-1 overflow-y-auto space-y-4 mt-4">
                {recipes.map((recipe) => (
                    <motion.div
                        key={recipe.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 rounded-lg bg-card border border-border flex gap-4"
                    >
                        <img src={recipe.image} alt={recipe.title} className="w-20 h-20 rounded-md object-cover bg-muted" />
                        <div className="flex-1 min-w-0">
                            <h4 className="font-bold truncate">{recipe.title}</h4>
                            <p className="text-sm text-muted-foreground">{recipe.readyInMinutes} min • {recipe.servings} servings</p>
                            <p className="text-sm font-mono text-green-600 dark:text-green-400 mt-1">
                                ${(recipe.pricePerServing / 100).toFixed(2)} / serving
                            </p>
                        </div>
                    </motion.div>
                ))}
                {recipes.length > 0 && (
                    <div className="pb-4">
                        <Button onClick={saveMealPlan} className="w-full" variant="outline">
                            <Save className="mr-2 size-4" /> Save Plan
                        </Button>
                    </div>
                )}
            </div>
        </div>
    )
}
