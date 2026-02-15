import { useEffect, useState } from 'react';
import { supabase } from '../utils/supabase';
import { useNavigate } from 'react-router-dom';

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

    useEffect(() => {
        checkAdminAccess();
    }, []);

    async function checkAdminAccess() {
        if (!supabase) {
            navigate('/login');
            return;
        }

        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
            navigate('/login');
            return;
        }

        const { data: profile } = await supabase
            .from('users')
            .select('is_admin')
            .eq('id', user.id)
            .single();

        if (!profile?.is_admin) {
            navigate('/marketplace');
            return;
        }

        await loadData();
        setLoading(false);
    }

    async function loadData() {
        if (!supabase) return;

        // Load users
        const { data: usersData } = await supabase
            .from('users')
            .select('*')
            .order('created_at', { ascending: false });

        if (usersData) setUsers(usersData);

        // Load items
        const { data: itemsData } = await supabase
            .from('items')
            .select('*')
            .order('created_at', { ascending: false });

        if (itemsData) setItems(itemsData);
    }

    async function deleteItem(itemId: string) {
        if (!supabase || !confirm('Are you sure you want to delete this item?')) return;

        const { error } = await supabase
            .from('items')
            .delete()
            .eq('id', itemId);

        if (!error) {
            setItems(items.filter(item => item.id !== itemId));
            alert('Item deleted successfully');
        } else {
            alert('Failed to delete item: ' + error.message);
        }
    }

    async function toggleAdminStatus(userId: string, currentStatus: boolean) {
        if (!supabase || !confirm(`Are you sure you want to ${currentStatus ? 'remove' : 'grant'} admin access?`)) return;

        const { error } = await supabase
            .from('users')
            .update({ is_admin: !currentStatus })
            .eq('id', userId);

        if (!error) {
            setUsers(users.map(u => u.id === userId ? { ...u, is_admin: !currentStatus } : u));
            alert('Admin status updated');
        } else {
            alert('Failed to update admin status: ' + error.message);
        }
    }

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-50 via-white to-purple-50">
                <div className="text-center">
                    <div className="mb-4 h-16 w-16 animate-spin rounded-full border-4 border-purple-200 border-t-purple-600 mx-auto"></div>
                    <p className="text-lg font-medium text-slate-700">Loading admin panel...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50 py-8">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-8 bg-gradient-to-r from-purple-600 to-purple-700 rounded-2xl p-8 shadow-xl">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
                            <p className="mt-1 text-purple-100">Manage users and marketplace items</p>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="mb-6 border-b border-slate-200">
                    <nav className="-mb-px flex space-x-8">
                        <button
                            onClick={() => setActiveTab('users')}
                            className={`${activeTab === 'users'
                                ? 'border-green-500 text-green-600'
                                : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700'
                                } whitespace-nowrap border-b-2 px-1 py-4 text-sm font-medium transition`}
                        >
                            Users ({users.length})
                        </button>
                        <button
                            onClick={() => setActiveTab('items')}
                            className={`${activeTab === 'items'
                                ? 'border-green-500 text-green-600'
                                : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700'
                                } whitespace-nowrap border-b-2 px-1 py-4 text-sm font-medium transition`}
                        >
                            Items ({items.length})
                        </button>
                    </nav>
                </div>

                {/* Users Tab */}
                {activeTab === 'users' && (
                    <div className="overflow-hidden rounded-lg bg-white shadow">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-slate-200">
                                <thead className="bg-slate-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
                                            User
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
                                            Campus
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
                                            WhatsApp
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
                                            Joined
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200 bg-white">
                                    {users.map((user) => (
                                        <tr key={user.id} className="hover:bg-slate-50">
                                            <td className="whitespace-nowrap px-6 py-4">
                                                <div className="flex items-center">
                                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-700 font-semibold">
                                                        {user.full_name?.charAt(0) || user.email?.charAt(0)}
                                                    </div>
                                                    <div className="ml-4">
                                                        <div className="text-sm font-medium text-slate-900">{user.full_name || 'No name'}</div>
                                                        <div className="text-sm text-slate-500">{user.email}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-900">
                                                {user.campus || '-'}
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-900">
                                                {user.whatsapp_number || '-'}
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-500">
                                                {new Date(user.created_at).toLocaleDateString()}
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4 text-sm">
                                                <button
                                                    onClick={() => toggleAdminStatus(user.id, user.is_admin)}
                                                    className={`${user.is_admin
                                                        ? 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                                                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                                        } rounded-lg px-3 py-1 text-xs font-medium transition`}
                                                >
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
                    <div className="overflow-hidden rounded-lg bg-white shadow">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-slate-200">
                                <thead className="bg-slate-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
                                            Item
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
                                            Price
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
                                            Status
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
                                            Posted
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200 bg-white">
                                    {items.map((item) => (
                                        <tr key={item.id} className="hover:bg-slate-50">
                                            <td className="px-6 py-4">
                                                <div className="text-sm font-medium text-slate-900">{item.title}</div>
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4 text-sm font-semibold text-green-600">
                                                KES {item.price.toLocaleString()}
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4">
                                                <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${item.status === 'available' ? 'bg-green-100 text-green-800' :
                                                    item.status === 'sold' ? 'bg-slate-100 text-slate-800' :
                                                        'bg-yellow-100 text-yellow-800'
                                                    }`}>
                                                    {item.status}
                                                </span>
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-500">
                                                {new Date(item.created_at).toLocaleDateString()}
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4 text-sm">
                                                <button
                                                    onClick={() => deleteItem(item.id)}
                                                    className="rounded-lg bg-red-100 px-3 py-1 text-xs font-medium text-red-700 transition hover:bg-red-200"
                                                >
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
        </div>
    );
}
