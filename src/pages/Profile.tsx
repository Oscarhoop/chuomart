import { useState, useEffect } from 'react';
import { supabase } from '../utils/supabase';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [campus, setCampus] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    async function getProfile() {
      if (!supabase) return;

      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return navigate('/login');
      setUser(user);

      const { data } = await supabase.from('users').select('*').eq('id', user.id).single();
      if (data) {
        setCampus(data.campus || '');
        setWhatsapp(data.whatsapp_number || '');
      }
      setLoading(false);
    }
    getProfile();
  }, [navigate]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;

    const { error } = await supabase.from('users').upsert({
      id: user.id,
      full_name: user?.user_metadata?.full_name || '',
      email: user.email,
      campus: campus,
      whatsapp_number: whatsapp,
    });

    if (!error) navigate('/marketplace');
    else alert(error.message);
  };

  if (loading) return <div className="p-10 text-center">Loading Profile...</div>;

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <h2 className="mb-2 text-2xl font-bold text-slate-900">Complete Your Profile</h2>
        <p className="mb-6 text-sm text-slate-500">Welcome {user?.user_metadata?.full_name}! Please add your details to start trading.</p>

        <form onSubmit={handleUpdate} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">Campus</label>
            <select value={campus} onChange={(e) => setCampus(e.target.value)} required className="w-full rounded-lg border border-slate-300 p-2.5">
              <option value="">Select your campus...</option>
              <option value="KCA">KCA University</option>
              <option value="JKUAT">JKUAT</option>
              <option value="KU">Kenyatta University</option>
              <option value="UoN">University of Nairobi</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">WhatsApp Number</label>
            <input type="tel" placeholder="2547..." value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} required className="w-full rounded-lg border border-slate-300 p-2.5" />
          </div>
          <button type="submit" className="w-full rounded-lg bg-green-600 py-3 font-bold text-white hover:bg-green-700">
            Save & Continue
          </button>
        </form>
      </div>
    </div>
  );
}