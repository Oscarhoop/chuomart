import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useNavigate } from 'react-router-dom'
import { getUserProfile, isProfileComplete } from './api/auth'
import Navbar from './components/Navbar'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Marketplace from './pages/Marketplace'
import Profile from './pages/Profile'
import Register from './pages/Register'
import Sell from './pages/Sell'
import { supabase } from './utils/supabase'

function AppRoutes() {
  const navigate = useNavigate()

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event: string, session: { user?: { id: string; app_metadata?: { provider?: string } } } | null) => {
      if (!session?.user || (event !== 'SIGNED_IN' && event !== 'INITIAL_SESSION')) {
        return
      }

      const provider = session.user.app_metadata?.provider

      if (provider === 'google') {
        try {
          const profile = await getUserProfile(session.user.id)
          const profileIsComplete = isProfileComplete(profile)

          if (!profileIsComplete) {
            navigate('/profile', { replace: true })
            return
          }
        } catch (error) {
          console.error('[App] Failed checking profile completeness after Google login:', error)
          navigate('/profile', { replace: true })
          return
        }
      }

      if (window.location.pathname === '/login' || window.location.pathname === '/register') {
        navigate('/marketplace', { replace: true })
      }
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [navigate])

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/sell" element={<Sell />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    </main>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
