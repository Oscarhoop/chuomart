import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchAvailableItems } from '../api/items';
import ItemCard from '../components/ItemCard';
import type { MarketplaceItemDetails } from '../types';

export default function Marketplace() {
  const [items, setItems] = useState<MarketplaceItemDetails[]>([]);
  const [loading, setLoading] = useState(true);
  const [campusFilter, setCampusFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadItems();
  }, []);

  async function loadItems() {
    try {
      const data = await fetchAvailableItems();
      setItems(data);
    } catch (error) {
      console.error('Failed to load items:', error);
    } finally {
      setLoading(false);
    }
  }

  const filteredItems = items.filter(item => {
    const matchesCampus = !campusFilter || item.seller_campus === campusFilter;
    const matchesSearch = !searchQuery ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCampus && matchesSearch;
  });

  const campuses = Array.from(new Set(items.map(item => item.seller_campus)));
  const featuredItems = filteredItems.slice(0, 6);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="text-center">
          <div className="mb-4 h-16 w-16 animate-spin rounded-full border-4 border-green-200 border-t-green-600 mx-auto"></div>
          <p className="text-lg font-medium text-slate-700">Loading marketplace...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-green-600 via-green-500 to-emerald-600 py-20 px-4">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6 drop-shadow-lg">
              ChuoMart Student Marketplace
            </h1>
            <p className="text-xl md:text-2xl text-green-50 mb-8 leading-relaxed">
              Buy and sell textbooks, electronics, and essentials across campus. Your trusted student-to-student marketplace.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/sell"
                className="px-8 py-4 bg-white text-green-600 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
              >
                🚀 Start Selling
              </Link>
              <a
                href="#featured"
                className="px-8 py-4 bg-green-700 text-white rounded-full font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 border-2 border-white"
              >
                Browse Items
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="max-w-7xl mx-auto px-4 -mt-8 relative z-20">
        <div className="bg-white rounded-2xl shadow-2xl p-6 border border-slate-200">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Search for items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-slate-200 focus:border-green-500 focus:ring-4 focus:ring-green-100 outline-none transition-all text-lg"
              />
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <select
              value={campusFilter}
              onChange={(e) => setCampusFilter(e.target.value)}
              className="px-6 py-4 rounded-xl border-2 border-slate-200 focus:border-green-500 focus:ring-4 focus:ring-green-100 outline-none transition-all bg-white text-lg font-medium"
            >
              <option value="">All Campuses</option>
              {campuses.map(campus => (
                <option key={campus} value={campus}>{campus}</option>
              ))}
            </select>
          </div>
          <div className="mt-4 flex items-center justify-between text-sm text-slate-600">
            <span className="font-medium">
              {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'} available
            </span>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="text-green-600 hover:text-green-700 font-semibold"
              >
                Clear search
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Featured Items */}
      <section id="featured" className="max-w-7xl mx-auto px-4 py-16">
        <div className="mb-10">
          <h2 className="text-4xl font-bold text-slate-900 mb-3 flex items-center gap-3">
            <span className="text-green-600">⭐</span> Featured Items
          </h2>
          <p className="text-lg text-slate-600">Trending products from students across campus</p>
        </div>

        {filteredItems.length === 0 ? (
          <div className="text-center py-20">
            <div className="inline-block p-8 bg-slate-50 rounded-full mb-6">
              <svg className="w-24 h-24 text-slate-300 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3">No items found</h3>
            <p className="text-lg text-slate-600 mb-8">
              {searchQuery || campusFilter
                ? 'Try adjusting your search or filters'
                : 'Be the first to list an item!'}
            </p>
            <Link
              to="/sell"
              className="inline-block px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-full font-bold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              List Your First Item
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map(item => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-r from-green-600 to-emerald-600 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-white">
            <div className="p-6">
              <div className="text-5xl font-bold mb-2">{items.length}+</div>
              <div className="text-xl text-green-100">Active Listings</div>
            </div>
            <div className="p-6">
              <div className="text-5xl font-bold mb-2">{campuses.length}</div>
              <div className="text-xl text-green-100">Campuses</div>
            </div>
            <div className="p-6">
              <div className="text-5xl font-bold mb-2">100%</div>
              <div className="text-xl text-green-100">Student Verified</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
