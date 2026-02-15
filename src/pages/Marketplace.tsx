import { useEffect, useState } from 'react'
import { fetchAvailableItems } from '../api/items'
import ItemCard from '../components/ItemCard'
import type { MarketplaceItemDetails } from '../types'

function Marketplace() {
  const [items, setItems] = useState<MarketplaceItemDetails[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    async function loadItems() {
      try {
        const availableItems = await fetchAvailableItems()
        setItems(availableItems)
      } catch (error) {
        console.error('[Marketplace] Failed to load available items:', error)
        setErrorMessage('Unable to load marketplace items right now.')
      } finally {
        setIsLoading(false)
      }
    }

    void loadItems()
  }, [])

  return (
    <section>
      <h1 className="mb-5 text-2xl font-bold text-slate-900">Marketplace</h1>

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
  )
}

export default Marketplace
