import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from '../shared/components/Navbar';
import Footer from '../shared/components/Footer';
import Marketplace from '../features/marketplace/Marketplace';
import Landing from '../features/landing/Landing';
import Sell from '../features/sell/Sell';
import Login from '../features/auth/Login';
import Register from '../features/auth/Register';
import Profile from '../features/profile/Profile';
import Admin from '../features/admin/Admin';
import { supabase } from '../shared/lib/supabaseClient';
import { getUserProfile, isProfileComplete } from '../shared/api/auth';

function AppRoutes() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!supabase) return;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event: string, session: any) => {
      if (event === 'SIGNED_IN' && session?.user) {
        try {
          const profile = await getUserProfile(session.user.id);
          if (!isProfileComplete(profile)) {
            if (location.pathname !== '/profile') {
              navigate('/profile', { replace: true });
            }
          } else if (location.pathname === '/login' || location.pathname === '/register') {
            navigate('/marketplace', { replace: true });
          }
        } catch (error) {
          console.error('[App] Profile check failed:', error);
        }
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  return (
    <Routes>
      <Route path="/" element={<Landing />} />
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
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <AppRoutes />
        </main>
        <Footer />
      </div>
    </Router>
  );
}

