import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Marketplace from './pages/Marketplace';
import Sell from './pages/Sell';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Admin from './pages/Admin';
import { supabase } from './utils/supabase';
import { getUserProfile, isProfileComplete } from './api/auth';

function AppRoutes() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!supabase) return;

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event: string, session: any) => {
      if (event === 'SIGNED_IN' && session?.user) {
        // Upon sign-in, check if profile is complete
        try {
          const profile = await getUserProfile(session.user.id);
          if (!isProfileComplete(profile)) {
            // Force onboarding if incomplete
            if (location.pathname !== '/profile') {
              navigate('/profile', { replace: true });
            }
          } else if (location.pathname === '/login' || location.pathname === '/register') {
            // If already complete and on auth pages, go to marketplace
            navigate('/marketplace', { replace: true });
          }
        } catch (error) {
          console.error('[App] Profile check failed:', error);
        }
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate, location.pathname]);

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/marketplace" />} />
      <Route path="/marketplace" element={<Marketplace />} />
      <Route path="/sell" element={<Sell />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/admin" element={<Admin />} />
    </Routes>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <main className="mx-auto max-w-7xl p-4">
          <AppRoutes />
        </main>
      </div>
    </Router>
  );
}