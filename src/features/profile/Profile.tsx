import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2, CheckCircle2 } from 'lucide-react';
import { supabase } from '../../shared/lib/supabaseClient';
import { updateUserProfile } from '../../shared/api/auth';

export default function Profile() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [campus, setCampus] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [fullName, setFullName] = useState('');
  const [user, setUser] = useState<any>(null);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function getProfile() {
      try {
        if (!supabase) {
          setLoading(false);
          return;
        }
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!user) {
          setLoading(false);
          navigate('/login');
          return;
        }
        setUser(user);

        const { data } = await supabase.from('users').select('*').eq('id', user.id).maybeSingle();
        if (data) {
          // If profile is already complete, skip to marketplace
          if (data.full_name && data.campus && data.whatsapp_number) {
            navigate('/marketplace');
            return;
          }
          setCampus(data.campus || '');
          setWhatsapp(data.whatsapp_number || '');
          setFullName(data.full_name || '');
        }
      } catch (err) {
        console.error('[Profile] Failed to load profile:', err);
      } finally {
        setLoading(false);
      }
    }
    getProfile();
  }, [navigate]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await updateUserProfile({ id: user.id, email: user.email, campus, whatsapp_number: whatsapp, full_name: fullName });
      setSuccess(true);
      setTimeout(() => navigate('/marketplace'), 1500);
    } catch (err: any) {
      console.error('[Profile] Update failed:', err);
      setError(err?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center space-y-3">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-muted border-t-primary mx-auto"></div>
          <p className="text-sm text-muted-foreground">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold tracking-tight">Complete Your Profile</h1>
          <p className="text-sm text-muted-foreground">Help others connect with you on campus</p>
        </div>

        {/* Card */}
        <div className="border rounded-lg bg-card p-6 space-y-6">
          {success && (
            <div className="rounded-md border border-primary/50 bg-primary/10 p-3 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              <p className="text-sm text-primary font-medium">Profile updated successfully!</p>
            </div>
          )}
          {error && (
            <div className="rounded-md border border-destructive/50 bg-destructive/10 p-3">
              <p className="text-sm text-destructive">{error}</p>
            </div>
          )}

          {/* Email display */}
          <div className="rounded-md bg-muted p-3">
            <p className="text-xs text-muted-foreground">Signed in as</p>
            <p className="text-sm font-medium">{user?.email}</p>
          </div>

          <form onSubmit={handleUpdate} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none">Full Name</label>
              <input
                type="text"
                placeholder="John Doe"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium leading-none">Campus</label>
              <select
                value={campus}
                onChange={(e) => setCampus(e.target.value)}
                required
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="">Select campus...</option>
                <option value="KCA">KCA University</option>
                <option value="UON">University of Nairobi</option>
                <option value="USIU">USIU-Africa</option>
                <option value="Strathmore">Strathmore University</option>
                <option value="Daystar">Daystar University</option>
                <option value="JKUAT">JKUAT</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium leading-none">WhatsApp Number</label>
              <input
                type="tel"
                placeholder="0712345678"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                required
                pattern="07[0-9]{8}"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
              <p className="text-xs text-muted-foreground">
                Format: 0712345678 — buyers will contact you via WhatsApp
              </p>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex w-full items-center justify-center rounded-md bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Save & Continue'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

