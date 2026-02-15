import { Link } from 'react-router-dom';
import { supabase } from '../utils/supabase';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    if (!supabase) return;

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    if (supabase) await supabase.auth.signOut();
  };

  return (
    <nav className="border-b border-slate-200 bg-white px-4 py-3 shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-green-600">ChuoMart</Link>

        <div className="flex items-center gap-6">
          <Link to="/marketplace" className="text-sm font-medium text-slate-600 hover:text-green-600">Marketplace</Link>
          <Link to="/sell" className="text-sm font-medium text-slate-600 hover:text-green-600">Sell</Link>

          {user ? (
            <div className="flex items-center gap-4">
              <Link to="/profile" className="text-sm font-medium text-slate-600 hover:text-green-600">Profile</Link>
              <button onClick={handleLogout} className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-200">
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="rounded-lg bg-green-600 px-4 py-2 text-sm font-bold text-white hover:bg-green-700">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}