import { Calendar as BigCalendar, momentLocalizer, Views, type View } from 'react-big-calendar'
import moment from 'moment'
import 'react-big-calendar/lib/css/react-big-calendar.css'
import { cn } from '@/lib/utils'

// Setup the localizer by providing the moment (or globalize, or Luxon) instance.
const localizer = momentLocalizer(moment)

export interface CalendarEvent {
    id: string
    title: string
    start: Date
    end: Date
    allDay?: boolean
    resource?: any
}

interface CalendarProps {
    events: CalendarEvent[]
    onSelectEvent?: (event: CalendarEvent) => void
    className?: string
    view?: View
    onView?: (view: View) => void
    date?: Date
    onNavigate?: (date: Date) => void
}

export default function Calendar({
    events,
    onSelectEvent,
    className,
    view = Views.MONTH,
    onView,
    date,
    onNavigate
}: CalendarProps) {
    return (
        <div className={cn("h-[500px] bg-card text-card-foreground rounded-lg border border-border p-4", className)}>
            <style>{`
        .rbc-calendar { font-family: inherit; }
        .rbc-toolbar button { color: inherit; border-color: var(--border); }
        .rbc-toolbar button:hover { bg-color: var(--accent); }
        .rbc-toolbar button.rbc-active { bg-color: var(--primary); color: var(--primary-foreground); }
        .rbc-month-view, .rbc-time-view, .rbc-agenda-view { border-color: var(--border); }
        .rbc-header { border-bottom-color: var(--border); }
        .rbc-day-bg + .rbc-day-bg { border-left-color: var(--border); }
        .rbc-off-range-bg { bg-color: var(--muted); }
        .rbc-event { bg-color: var(--primary); color: var(--primary-foreground); border-radius: 4px; }
      `}</style>
            <BigCalendar
                localizer={localizer}
                events={events}
                startAccessor="start"
                endAccessor="end"
                style={{ height: '100%' }}
                onSelectEvent={onSelectEvent}
                view={view}
                onView={onView}
                date={date}
                onNavigate={onNavigate}
                views={[Views.MONTH, Views.WEEK, Views.DAY]}
            />
        </div>
    )
}
