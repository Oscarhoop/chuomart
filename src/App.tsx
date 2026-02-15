import ItemCard from './components/ItemCard'
import SellItemForm from './components/SellItemForm'
import type { MarketplaceItemDetails } from './types/index'

const dummyItems: MarketplaceItemDetails[] = [
  {
    id: 'a7cc77a7-6f6c-45cc-9b56-9e730f377001',
    seller_id: '8c44bb01-6db1-4a30-bf90-11dc89f8d111',
    category_id: 'f1a44c9a-6450-4c41-95b7-5e71f730a001',
    title: 'Redmi 15 4G Rugged Case',
    description: 'Durable shockproof case in excellent condition.',
    price: 800,
    image_url: null,
    status: 'available',
    created_at: '2026-02-01T09:30:00.000Z',
    seller_full_name: 'Brian Otieno',
    seller_whatsapp_number: '+254712345678',
    seller_campus: 'KCA',
    category_name: 'Tech',
  },
  {
    id: 'a7cc77a7-6f6c-45cc-9b56-9e730f377002',
    seller_id: '8c44bb01-6db1-4a30-bf90-11dc89f8d222',
    category_id: 'f1a44c9a-6450-4c41-95b7-5e71f730a002',
    title: 'Calculus Textbook',
    description: 'Stewart calculus textbook, lightly used with clean pages.',
    price: 1500,
    image_url: null,
    status: 'available',
    created_at: '2026-02-03T14:15:00.000Z',
    seller_full_name: 'Mercy Wanjiku',
    seller_whatsapp_number: '+254798765432',
    seller_campus: 'KeMU',
    category_name: 'Books',
  },
]

function App() {
  return (
    <main className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">ChuoMart</h1>
          <p className="mt-1 text-sm text-slate-500">University marketplace for students</p>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-3 lg:gap-8 lg:px-8 lg:py-8">
        <div className="space-y-4 lg:col-span-2 lg:space-y-6">
          <h2 className="text-lg font-semibold text-slate-800">Latest Listings</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
            {dummyItems.map((item) => (
              <ItemCard key={item.id} {...item} />
            ))}
          </div>
        </div>

        <aside className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
          <SellItemForm />
        </aside>
      </section>
    </main>
  )
}

export default App
