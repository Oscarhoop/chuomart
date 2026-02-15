import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Marketplace from './pages/Marketplace';
import Sell from './pages/Sell'; // Import the Page wrapper, NOT the component directly
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <main className="mx-auto max-w-7xl p-4">
          <Routes>
            <Route path="/" element={<Navigate to="/marketplace" />} />
            <Route path="/marketplace" element={<Marketplace />} />
            {/* Correct usage of Sell Page wrapper which handles profile check */}
            <Route path="/sell" element={<Sell />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}