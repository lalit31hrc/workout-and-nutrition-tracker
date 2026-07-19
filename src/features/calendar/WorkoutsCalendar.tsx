import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import Calendar, { type CalendarEvent } from '@/components/Calendar'
import { useAuth } from '@/components/AuthProvider'

export default function WorkoutsCalendar() {
    const { user } = useAuth()
    const [events, setEvents] = useState<CalendarEvent[]>([])

    useEffect(() => {
        if (!user) return

        const fetchWorkouts = async () => {
            const { data, error } = await supabase
                .from('workouts')
                .select('*')
                .eq('user_id', user.id)

            if (error) {
                console.error('Error fetching workouts:', error)
                return
            }

            const mappedEvents = (data as any[] || []).map((workout) => ({
                id: workout.id,
                title: `${workout.completed ? '✅ ' : ''}${workout.name}`,
                start: new Date(workout.scheduled_date),
                end: new Date(workout.scheduled_date), // All day event usually
                allDay: true,
                resource: workout
            }))

            setEvents(mappedEvents)
        }

        fetchWorkouts()
    }, [user])

    return (
        <div className="space-y-4">
            <h3 className="text-xl font-semibold">Training Schedule</h3>
            <Calendar events={events} />
        </div>
    )
}
