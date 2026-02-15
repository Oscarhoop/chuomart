codex/update-sellitemform-to-use-createnewitem-bbkicq
import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
main
import Navbar from './components/Navbar'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Marketplace from './pages/Marketplace'
import Register from './pages/Register'
import Sell from './pages/Sell'
codex/update-sellitemform-to-use-createnewitem-bbkicq
import { supabase } from './utils/supabase'

function AppRoutes() {
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event: string, session: { user?: { id: string } } | null) => {
      if (event === 'SIGNED_IN' && session?.user && location.pathname !== '/marketplace') {
        navigate('/marketplace', { replace: true })
      }
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [location.pathname, navigate])

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/sell" element={<Sell />} />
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
function App() {
  return (
    <BrowserRouter>
      <main className="min-h-screen bg-slate-50">
        <Navbar />

        <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/sell" element={<Sell />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </div>
      </main>
main
    </BrowserRouter>
  )
}

export default App
