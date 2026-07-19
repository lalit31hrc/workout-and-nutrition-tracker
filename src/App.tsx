import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '@/components/AuthProvider'
import Layout from '@/components/Layout'
import Home from '@/pages/Home'
import Workouts from '@/pages/Workouts'
import Nutrition from '@/pages/Nutrition'
import Social from '@/pages/Social'
import Dashboard from '@/pages/Dashboard'
import Onboarding from '@/pages/Onboarding'
import AuthPage from '@/pages/Auth'

export default function App() {
  const { session, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  if (!session) {
    return (
      <Routes>
        <Route path="/auth" element={<AuthPage />} />
        <Route path="*" element={<Navigate to="/auth" replace />} />
      </Routes>
    )
  }

  return (
    <Routes>
      <Route path="/onboarding" element={<Onboarding />} />

      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/workouts" element={<Workouts />} />
        <Route path="/nutrition" element={<Nutrition />} />
        <Route path="/social" element={<Social />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
