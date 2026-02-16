import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2, CheckCircle2, Info } from 'lucide-react';
import { supabase } from '../../shared/lib/supabaseClient';

export default function Sell() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [user, setUser] = useState<any>(null);
  const [categories, setCategories] = useState<any[]>([]);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    category_id: '',
    image_url: '',
  });

  useEffect(() => {
    async function init() {
      if (!supabase) return;

      try {
        const {
          data: { user },
          error: authError,
        } = await supabase.auth.getUser();

        if (authError) {
          console.error('[Sell] Failed to get auth user:', authError);
          return;
        }

        if (!user) {
          navigate('/login');
          return;
        }

        setUser(user);

        const { data: cats, error: categoriesError } = await supabase
          .from('categories')
          .select('*');

        if (categoriesError) {
          console.error('[Sell] Failed to load categories:', categoriesError);
          setError('Failed to load categories. Please refresh the page and try again.');
          return;
        }

        setCategories(cats || []);

        const { data: profile, error: profileError } = await supabase
          .from('users')
          .select('campus, whatsapp_number')
          .eq('id', user.id)
          .maybeSingle();

        if (profileError) {
          console.error('[Sell] Failed to fetch profile for sell page:', profileError);
          return;
        }

        // If the profile row is missing or incomplete, force the user to complete it
        if (!profile?.campus || !profile?.whatsapp_number) {
          navigate('/profile');
        }
      } catch (error) {
        console.error('[Sell] init unexpected error:', error);
      }
    }
    init();
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !user) return;
    setLoading(true);
    setError('');

    try {
      const { error: insertError } = await supabase.from('items').insert({
        seller_id: user.id,
        category_id: formData.category_id,
        title: formData.title,
        description: formData.description,
        price: parseFloat(formData.price),
        image_url: formData.image_url || null,
        status: 'available',
      });
      if (insertError) throw insertError;
      setSuccess(true);
    } catch (err: any) {
      setError(err.message || 'Failed to create listing');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!success) return;

    const timeoutId = setTimeout(() => {
      navigate('/marketplace');
    }, 2000);

    return () => clearTimeout(timeoutId);
  }, [success, navigate]);

  if (success) {
    return (
      <div className="flex min-h-[80vh] items-center justify-center px-4">
        <div className="w-full max-w-sm text-center space-y-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mx-auto">
            <CheckCircle2 className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-2xl font-bold">Item Listed!</h2>
          <p className="text-sm text-muted-foreground">Your item is now live on the marketplace</p>
          <p className="text-xs text-muted-foreground">Redirecting to marketplace...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      {/* Header */}
      <div className="space-y-2 mb-8">
        <h1 className="text-2xl font-bold tracking-tight">List Your Item</h1>
        <p className="text-sm text-muted-foreground">Sell to students across campus</p>
      </div>

      {/* Card */}
      <div className="border rounded-lg bg-card p-6 space-y-6">
        {error && (
          <div className="rounded-md border border-destructive/50 bg-destructive/10 p-3">
            <p className="text-sm text-destructive">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none">Item Title</label>
            <input
              type="text"
              placeholder="e.g., MacBook Pro 2021"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none">Price (KES)</label>
              <input
                type="number"
                placeholder="5000"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                required
                min="0"
                step="0.01"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium leading-none">Category</label>
              <select
                value={formData.category_id}
                onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                required
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="">Select category...</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium leading-none">Description</label>
            <textarea
              placeholder="Describe your item, its condition, and any important details..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
              rows={4}
              className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 resize-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium leading-none">
              Image URL <span className="text-muted-foreground font-normal">(optional)</span>
            </label>
            <input
              type="url"
              placeholder="https://images.unsplash.com/..."
              value={formData.image_url}
              onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate('/marketplace')}
              className="inline-flex items-center justify-center rounded-md border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 text-sm font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex flex-1 items-center justify-center rounded-md bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Publish Listing'}
            </button>
          </div>
        </form>
      </div>

      {/* Tips */}
      <div className="mt-6 rounded-md border bg-muted/50 p-4 space-y-2">
        <p className="text-sm font-medium flex items-center gap-2">
          <Info className="h-4 w-4 text-muted-foreground" />
          Tips for a great listing
        </p>
        <ul className="text-xs text-muted-foreground space-y-1 pl-6">
          <li>Use clear, descriptive titles</li>
          <li>Include product condition and features</li>
          <li>Set competitive prices based on market rates</li>
          <li>Add high-quality image URLs for better visibility</li>
        </ul>
      </div>
    </div>
  );
}

