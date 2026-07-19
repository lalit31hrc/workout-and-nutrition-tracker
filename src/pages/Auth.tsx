import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAuth } from '@/components/AuthProvider'

export default function AuthPage() {
    const { signInAsGuest } = useAuth()
    const [loading, setLoading] = useState(false)
    const [email, setEmail] = useState('')
    const [message, setMessage] = useState('')

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setMessage('')

        const { error } = await supabase.auth.signInWithOtp({
            email,
            options: {
                emailRedirectTo: window.location.origin,
            },
        })

        if (error) {
            setMessage(error.message)
        } else {
            setMessage('Check your email for the login link!')
        }
        setLoading(false)
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4 relative overflow-hidden">
            {/* Background Image & Overlay */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop')` }}
            />
            <div className="absolute inset-0 z-0 bg-black/80 backdrop-blur-sm" />

            {/* Background Accents */}
            <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-neon-green/20 rounded-full blur-[100px] animate-pulse-slow z-0" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-neon-blue/20 rounded-full blur-[100px] animate-pulse-slow z-0" />

            <div className="w-full max-w-sm space-y-8 text-center glass-panel p-8 rounded-3xl relative z-10 backdrop-blur-2xl border-white/10 shadow-2xl">
                <div>
                    <h1 className="text-4xl font-black tracking-tighter italic uppercase text-white drop-shadow-lg">
                        Flux<span className="text-neon-green">Fit</span>
                    </h1>
                    <p className="text-gray-400 mt-2 text-sm font-medium tracking-wide">
                        ENTER THE FLOW STATE
                    </p>
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                    <Input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="text-center bg-black/50 border-white/10 text-white placeholder:text-gray-500 focus:border-neon-green focus:ring-neon-green/50 h-12 rounded-xl transition-all"
                    />
                    <Button
                        type="submit"
                        className="w-full bg-neon-green text-black hover:bg-neon-green/90 font-bold h-12 rounded-xl uppercase tracking-widest shadow-[0_0_15px_rgba(204,255,0,0.4)] transition-all hover:scale-105 hover:shadow-[0_0_25px_rgba(204,255,0,0.6)]"
                        disabled={loading}
                    >
                        {loading ? 'Sending link...' : 'Send Magic Link'}
                    </Button>
                </form>

                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t border-white/10" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-transparent px-2 text-gray-500 font-semibold">Or continue with</span>
                    </div>
                </div>

                <Button
                    variant="outline"
                    className="w-full border-white/10 text-gray-300 hover:bg-white/10 hover:text-white h-12 rounded-xl"
                    onClick={() => signInAsGuest()}
                >
                    Guest Preview Mode
                </Button>

                {message && (
                    <div className="p-4 rounded-xl bg-neon-blue/10 border border-neon-blue/20 text-neon-blue text-sm font-medium animate-in fade-in slide-in-from-bottom-2">
                        {message}
                    </div>
                )}
            </div>
        </div>
    )
}
