import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { getUserProfile, isProfileComplete } from './api/auth'
import Navbar from './components/Navbar'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Marketplace from './pages/Marketplace'
import Profile from './pages/Profile'
import Register from './pages/Register'
import Sell from './pages/Sell'
import { supabase } from './utils/supabase'

type AuthSession = {
  user?: {
    id: string
    app_metadata?: {
      provider?: string
    }
  }
} | null

function AppRoutes() {
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event: string, session: AuthSession) => {
      if (!session?.user || (event !== 'SIGNED_IN' && event !== 'INITIAL_SESSION')) {
        return
      }

      const provider = session.user.app_metadata?.provider

      if (provider === 'google') {
        try {
          const profile = await getUserProfile(session.user.id)

          if (!profile?.campus?.trim()) {
            navigate('/profile', { replace: true })
            return
          }
        } catch (error) {
          console.error('[App] Failed checking campus after Google login:', error)
          navigate('/profile', { replace: true })
          return
        }
      }

      if (location.pathname === '/login' || location.pathname === '/register') {
        navigate('/marketplace', { replace: true })
      }
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [location.pathname, navigate])

  useEffect(() => {
    async function guardSellRoute() {
      if (location.pathname !== '/sell') {
        return
      }

      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        navigate('/login', { replace: true })
        return
      }

      const profile = await getUserProfile(user.id)
      if (!isProfileComplete(profile)) {
        navigate('/profile', { replace: true })
      }
    }

    void guardSellRoute()
  }, [location.pathname, navigate])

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
