import { useState, type ChangeEvent, type FormEvent } from 'react'
codex/update-sellitemform-to-use-createnewitem-9nnn43
import { createNewItem, fetchFirstCategoryId, fetchFirstUserId } from '../api/items'
codex/update-sellitemform-to-use-createnewitem-9aet2n
import { createNewItem, fetchFirstCategoryId, fetchFirstUserId } from '../api/items'
import { createNewItem } from '../api/items'
main
main
import type { Item } from '../types'

type SellItemFormData = {
  title: string
  category: 'Tech' | 'Books' | 'Furniture' | 'Other'
  price: string
  description: string
  imageUrl: string
}

const initialFormData: SellItemFormData = {
  title: '',
  category: 'Tech',
  price: '',
  description: '',
  imageUrl: '',
}

// Temporary IDs for testing inserts. Replace with authenticated user/category selection.
const HARDCODED_SELLER_ID = '00000000-0000-0000-0000-000000000001'
const HARDCODED_CATEGORY_ID = '00000000-0000-0000-0000-000000000001'

function SellItemForm() {
  const [formData, setFormData] = useState<SellItemFormData>(initialFormData)
  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    const { name, value } = event.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
codex/update-sellitemform-to-use-createnewitem-9nnn43
codex/update-sellitemform-to-use-createnewitem-9aet2n
main
    setIsSubmitting(true)

    try {
      const [sellerId, categoryId] = await Promise.all([
        fetchFirstUserId(),
        fetchFirstCategoryId(),
      ])

      const payload: Omit<Item, 'id' | 'created_at'> = {
        seller_id: sellerId,
        category_id: categoryId,
        title: formData.title.trim(),
        description: formData.description.trim(),
        price: Number(formData.price),
        image_url: formData.imageUrl.trim() || null,
        status: 'available',
      }

codex/update-sellitemform-to-use-createnewitem-9nnn43
    const payload: Omit<Item, 'id' | 'created_at'> = {
      seller_id: HARDCODED_SELLER_ID,
      category_id: HARDCODED_CATEGORY_ID,
      title: formData.title.trim(),
      description: formData.description.trim(),
      price: Number(formData.price),
      image_url: formData.imageUrl.trim() || null,
      status: 'available',
    }

    setIsSubmitting(true)
    try {
main
main
      await createNewItem(payload)
      setFormData(initialFormData)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <h2 className="mb-5 text-xl font-semibold text-slate-900 sm:text-2xl">Sell an Item</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="title" className="mb-1 block text-sm font-medium text-slate-700">
            Title
          </label>
          <input
            id="title"
            name="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g., HP Laptop 14-inch"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-200"
            required
          />
        </div>

        <div>
          <label htmlFor="category" className="mb-1 block text-sm font-medium text-slate-700">
            Category
          </label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-200"
          >
            <option value="Tech">Tech</option>
            <option value="Books">Books</option>
            <option value="Furniture">Furniture</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label htmlFor="price" className="mb-1 block text-sm font-medium text-slate-700">
            Price (KES)
          </label>
          <input
            id="price"
            name="price"
            type="number"
            min="0"
            step="0.01"
            value={formData.price}
            onChange={handleChange}
            placeholder="e.g., 25000"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-200"
            required
          />
        </div>

        <div>
          <label htmlFor="description" className="mb-1 block text-sm font-medium text-slate-700">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            rows={4}
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe the item's condition, specs, and pickup details..."
            className="w-full resize-y rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-200"
            required
          />
        </div>

        <div>
          <label htmlFor="imageUrl" className="mb-1 block text-sm font-medium text-slate-700">
            Image URL
          </label>
          <input
            id="imageUrl"
            name="imageUrl"
            type="text"
            value={formData.imageUrl}
            onChange={handleChange}
            placeholder="https://example.com/item-photo.jpg"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-200"
            required
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 inline-flex w-full items-center justify-center rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-green-400"
        >
          {isSubmitting ? 'Posting...' : 'Post Item'}
        </button>
      </form>
    </section>
  )
}

export default SellItemForm
