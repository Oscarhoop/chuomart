import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, PackageOpen } from 'lucide-react';
import { fetchAvailableItems } from '../../shared/api/items';
import ItemCard from '../../shared/components/ItemCard';
import type { MarketplaceItemDetails } from '../../types';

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

  const filteredItems = items.filter((item) => {
    const matchesCampus = !campusFilter || item.seller_campus === campusFilter;
    const matchesSearch =
      !searchQuery ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCampus && matchesSearch;
  });

  const campuses = Array.from(new Set(items.map((item) => item.seller_campus)));

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center space-y-3">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-muted border-t-primary mx-auto"></div>
          <p className="text-sm text-muted-foreground">Loading marketplace...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Page Header */}
      <section className="border-b bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Marketplace</h1>
          <p className="text-muted-foreground">Discover items from students across campus</p>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 pl-9 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </div>
            <select
              value={campusFilter}
              onChange={(e) => setCampusFilter(e.target.value)}
              className="flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <option value="">All Campuses</option>
              {campuses.map((campus) => (
                <option key={campus} value={campus}>
                  {campus}
                </option>
              ))}
            </select>
          </div>
          <div className="mt-3 flex items-center justify-between text-sm text-muted-foreground">
            <span>
              {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'} available
            </span>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="text-primary hover:text-primary/80 font-medium text-sm"
              >
                Clear search
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Items Grid */}
      <section className="container mx-auto px-4 py-8">
        {filteredItems.length === 0 ? (
          <div className="text-center py-20 space-y-4">
            <PackageOpen className="h-16 w-16 text-muted-foreground/40 mx-auto" />
            <h3 className="text-xl font-semibold text-foreground">No items found</h3>
            <p className="text-muted-foreground text-sm">
              {searchQuery || campusFilter
                ? 'Try adjusting your search or filters'
                : 'Be the first to list an item!'}
            </p>
            <Link
              to="/sell"
              className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-6 text-sm font-medium transition-colors"
            >
              List Your First Item
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

