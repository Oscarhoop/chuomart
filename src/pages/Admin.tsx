import { useEffect, useState } from 'react';
import { supabase } from '../utils/supabase';
import { useNavigate } from 'react-router-dom';
import { Shield, Users, Package, Trash2, ShieldCheck, ShieldOff } from 'lucide-react';

type User = {
    id: string;
    email: string;
    full_name: string;
    campus: string;
    whatsapp_number: string;
    is_admin: boolean;
    created_at: string;
};

type Item = {
    id: string;
    title: string;
    price: number;
    status: string;
    created_at: string;
    seller_id: string;
};

export default function Admin() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [users, setUsers] = useState<User[]>([]);
    const [items, setItems] = useState<Item[]>([]);
    const [activeTab, setActiveTab] = useState<'users' | 'items'>('users');

    useEffect(() => { checkAdminAccess(); }, []);

    async function checkAdminAccess() {
        if (!supabase) { navigate('/login'); return; }
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) { navigate('/login'); return; }
        const { data: profile } = await supabase.from('users').select('is_admin').eq('id', user.id).single();
        if (!profile?.is_admin) { navigate('/marketplace'); return; }
        await loadData();
        setLoading(false);
    }

    async function loadData() {
        if (!supabase) return;
        const { data: usersData } = await supabase.from('users').select('*').order('created_at', { ascending: false });
        if (usersData) setUsers(usersData);
        const { data: itemsData } = await supabase.from('items').select('*').order('created_at', { ascending: false });
        if (itemsData) setItems(itemsData);
    }

    async function deleteItem(itemId: string) {
        if (!supabase || !confirm('Are you sure you want to delete this item?')) return;
        const { error } = await supabase.from('items').delete().eq('id', itemId);
        if (!error) setItems(items.filter(item => item.id !== itemId));
        else alert('Failed to delete item: ' + error.message);
    }

    async function toggleAdminStatus(userId: string, currentStatus: boolean) {
        if (!supabase || !confirm(`Are you sure you want to ${currentStatus ? 'remove' : 'grant'} admin access?`)) return;
        const { error } = await supabase.from('users').update({ is_admin: !currentStatus }).eq('id', userId);
        if (!error) setUsers(users.map(u => u.id === userId ? { ...u, is_admin: !currentStatus } : u));
        else alert('Failed to update admin status: ' + error.message);
    }

    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <div className="text-center space-y-3">
                    <div className="h-10 w-10 animate-spin rounded-full border-4 border-muted border-t-primary mx-auto"></div>
                    <p className="text-sm text-muted-foreground">Loading admin panel...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Header */}
            <div className="flex items-center gap-3 mb-8">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Shield className="h-5 w-5 text-primary" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold">Admin Dashboard</h1>
                    <p className="text-sm text-muted-foreground">Manage users and marketplace items</p>
                </div>
            </div>

            {/* Tabs */}
            <div className="border-b mb-6">
                <nav className="flex space-x-8 -mb-px">
                    <button
                        onClick={() => setActiveTab('users')}
                        className={`flex items-center gap-2 border-b-2 pb-3 pt-2 text-sm font-medium transition-colors ${activeTab === 'users' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
                            }`}
                    >
                        <Users className="h-4 w-4" />
                        Users ({users.length})
                    </button>
                    <button
                        onClick={() => setActiveTab('items')}
                        className={`flex items-center gap-2 border-b-2 pb-3 pt-2 text-sm font-medium transition-colors ${activeTab === 'items' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
                            }`}
                    >
                        <Package className="h-4 w-4" />
                        Items ({items.length})
                    </button>
                </nav>
            </div>

            {/* Users Tab */}
            {activeTab === 'users' && (
                <div className="border rounded-lg overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-border">
                            <thead className="bg-muted/50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">User</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Campus</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">WhatsApp</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Joined</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border bg-card">
                                {users.map(user => (
                                    <tr key={user.id} className="hover:bg-muted/50 transition-colors">
                                        <td className="whitespace-nowrap px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-semibold">
                                                    {user.full_name?.charAt(0) || user.email?.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-medium">{user.full_name || 'No name'}</p>
                                                    <p className="text-xs text-muted-foreground">{user.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="whitespace-nowrap px-6 py-4 text-sm">{user.campus || '—'}</td>
                                        <td className="whitespace-nowrap px-6 py-4 text-sm">{user.whatsapp_number || '—'}</td>
                                        <td className="whitespace-nowrap px-6 py-4 text-sm text-muted-foreground">
                                            {new Date(user.created_at).toLocaleDateString()}
                                        </td>
                                        <td className="whitespace-nowrap px-6 py-4">
                                            <button
                                                onClick={() => toggleAdminStatus(user.id, user.is_admin)}
                                                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${user.is_admin
                                                        ? 'bg-primary/10 text-primary hover:bg-primary/20'
                                                        : 'bg-muted text-muted-foreground hover:bg-muted/80'
                                                    }`}
                                            >
                                                {user.is_admin ? <ShieldOff className="h-3 w-3" /> : <ShieldCheck className="h-3 w-3" />}
                                                {user.is_admin ? 'Remove Admin' : 'Make Admin'}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Items Tab */}
            {activeTab === 'items' && (
                <div className="border rounded-lg overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-border">
                            <thead className="bg-muted/50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Item</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Price</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Posted</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border bg-card">
                                {items.map(item => (
                                    <tr key={item.id} className="hover:bg-muted/50 transition-colors">
                                        <td className="px-6 py-4">
                                            <p className="text-sm font-medium">{item.title}</p>
                                        </td>
                                        <td className="whitespace-nowrap px-6 py-4 text-sm font-semibold text-primary">
                                            KES {item.price.toLocaleString()}
                                        </td>
                                        <td className="whitespace-nowrap px-6 py-4">
                                            <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${item.status === 'available' ? 'bg-primary/10 text-primary' :
                                                    item.status === 'sold' ? 'bg-muted text-muted-foreground' :
                                                        'bg-yellow-100 text-yellow-800'
                                                }`}>
                                                {item.status}
                                            </span>
                                        </td>
                                        <td className="whitespace-nowrap px-6 py-4 text-sm text-muted-foreground">
                                            {new Date(item.created_at).toLocaleDateString()}
                                        </td>
                                        <td className="whitespace-nowrap px-6 py-4">
                                            <button
                                                onClick={() => deleteItem(item.id)}
                                                className="inline-flex items-center gap-1.5 rounded-md bg-destructive/10 px-2.5 py-1 text-xs font-medium text-destructive hover:bg-destructive/20 transition-colors"
                                            >
                                                <Trash2 className="h-3 w-3" />
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}
