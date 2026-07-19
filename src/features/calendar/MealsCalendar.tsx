import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import Calendar, { type CalendarEvent } from '@/components/Calendar'
import { useAuth } from '@/components/AuthProvider'

export default function MealsCalendar() {
    const { user } = useAuth()
    const [events, setEvents] = useState<CalendarEvent[]>([])

    useEffect(() => {
        if (!user) return

        const fetchMeals = async () => {
            const { data, error } = await supabase
                .from('meals')
                .select('*')
                .eq('user_id', user.id)

            if (error) {
                console.error('Error fetching meals:', error)
                return
            }

            const mappedEvents = (data as any[] || []).map((meal) => {
                // Set specific times for meal types for the Week/Day view
                const date = new Date(meal.scheduled_date)
                let startHour = 12
                if (meal.meal_type === 'breakfast') startHour = 8
                if (meal.meal_type === 'lunch') startHour = 13
                if (meal.meal_type === 'dinner') startHour = 19
                if (meal.meal_type === 'snack') startHour = 16

                date.setHours(startHour, 0, 0, 0)
                const end = new Date(date)
                end.setHours(startHour + 1)

                return {
                    id: meal.id,
                    title: `${meal.meal_type?.toUpperCase()}: ${meal.title}`,
                    start: date,
                    end: end,
                    allDay: false,
                    resource: meal
                }
            })

            setEvents(mappedEvents)
        }

        fetchMeals()
    }, [user])

    return (
        <div className="space-y-4">
            <h3 className="text-xl font-semibold">Meal Plan</h3>
            <Calendar events={events} />
        </div>
    )
}
