import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Marketplace from './pages/Marketplace'
import Register from './pages/Register'
import Sell from './pages/Sell'

function navLinkClassName({ isActive }: { isActive: boolean }) {
  return isActive
    ? 'text-green-700 font-semibold'
    : 'text-slate-700 transition hover:text-green-700'
}

function App() {
  return (
    <BrowserRouter>
      <main className="min-h-screen bg-slate-50">
        <header className="border-b border-slate-200 bg-white">
          <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            <NavLink to="/" className="text-xl font-bold text-slate-900">
              ChuoMart
            </NavLink>

            <div className="flex items-center gap-4 text-sm sm:gap-6 sm:text-base">
              <NavLink to="/" className={navLinkClassName}>
                Home
              </NavLink>
              <NavLink to="/marketplace" className={navLinkClassName}>
                Marketplace
              </NavLink>
              <NavLink to="/sell" className={navLinkClassName}>
                Sell
              </NavLink>
              <NavLink to="/login" className={navLinkClassName}>
                Login
              </NavLink>
              <NavLink to="/register" className={navLinkClassName}>
                Register
              </NavLink>
            </div>
          </nav>
        </header>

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
    </BrowserRouter>
  )
}

export default App
