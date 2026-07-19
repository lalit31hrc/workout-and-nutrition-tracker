import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'

export default function Layout() {
    return (
        <div className="min-h-screen bg-background text-foreground font-sans antialiased flex flex-col md:flex-row">
            <Navbar />
            <main className="flex-1 pb-24 md:pb-0 md:pl-64 transition-all duration-300">
                <Outlet />
            </main>
        </div>
    )
}
