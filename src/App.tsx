import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Marketplace from './pages/Marketplace'
import Register from './pages/Register'
import Sell from './pages/Sell'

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
    </BrowserRouter>
  )
}

export default App
