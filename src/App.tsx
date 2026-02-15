import { useEffect, useState } from 'react'
import { fetchAvailableItems } from './api/items'
import ItemCard from './components/ItemCard'
import SellItemForm from './components/SellItemForm'
import type { MarketplaceItemDetails } from './types'

function App() {
  const [items, setItems] = useState<MarketplaceItemDetails[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    async function loadItems() {
      try {
        const availableItems = await fetchAvailableItems()
        setItems(availableItems)
      } catch (error) {
        console.error('[App] Failed to load available items:', error)
        setErrorMessage('Unable to load marketplace items right now.')
      } finally {
        setIsLoading(false)
      }
    }

    void loadItems()
  }, [])

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
        <SellItemForm />

        <section>
          <h2 className="mb-5 text-2xl font-bold text-slate-900">Available Items</h2>

          {isLoading ? (
            <p className="text-sm text-slate-600">Loading items...</p>
          ) : errorMessage ? (
            <p className="text-sm text-red-600">{errorMessage}</p>
          ) : items.length === 0 ? (
            <p className="text-sm text-slate-600">No items available yet.</p>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <ItemCard key={item.id} {...item} />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

export default App
