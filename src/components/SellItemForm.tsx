import { useState, type ChangeEvent, type FormEvent } from 'react'
import { createNewItem, fetchFirstCategoryId, fetchFirstUserId } from '../api/items'
import type { Item } from '../types'
import { Link } from 'react-router-dom'

type SellItemFormData = {
  title: string
  price: string
  category: string
  description: string
  sellerName: string
  whatsappNumber: string
  campus: string
  imageUrl: string
}

const initialFormData: SellItemFormData = {
  title: '',
  price: '',
  category: '',
  description: '',
  sellerName: '',
  whatsappNumber: '',
  campus: '',
  imageUrl: '',
}

const categories = ['Tech', 'Books', 'Furniture', 'Clothing', 'Services', 'Other']

function SellItemForm() {
  const [formData, setFormData] = useState<SellItemFormData>(initialFormData)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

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
    setIsSubmitting(true)
    setSubmitStatus('idle')
    setErrorMessage('')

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

      await createNewItem(payload)

      setSubmitStatus('success')
      setFormData(initialFormData)
    } catch (error) {
      console.error('Error listing item:', error)
      setSubmitStatus('error')
      setErrorMessage(
        error instanceof Error ? error.message : 'Failed to list item. Please try again.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitStatus === 'success') {
    return (
      <div className="rounded-xl bg-green-50 p-6 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
          <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="mb-2 text-lg font-medium text-green-900">Item Listed Successfully!</h3>
        <p className="mb-6 text-sm text-green-700">Your item is now visible on the marketplace.</p>
        <button
          onClick={() => setSubmitStatus('idle')}
          className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
        >
          List Another Item
        </button>
        <div className="mt-4">
          <Link to="/marketplace" className="text-sm font-medium text-green-700 hover:underline">
            View Marketplace
          </Link>
        </div>
      </div>
    )
  }

  return (
    <section className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Sell an Item</h2>

        <div>
          <label htmlFor="title" className="mb-1 block text-sm font-medium text-slate-700">
            Item Title
          </label>
          <input
            id="title"
            name="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200"
            placeholder="e.g. Calculus Textbook"
            required
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="price" className="mb-1 block text-sm font-medium text-slate-700">
              Price (KES)
            </label>
            <input
              id="price"
              name="price"
              type="number"
              value={formData.price}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200"
              placeholder="500"
              required
              min="0"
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
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200"
              required
            >
              <option value="">Select...</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="description" className="mb-1 block text-sm font-medium text-slate-700">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200"
            placeholder="Describe the condition, specs, etc."
            rows={3}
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
          />
        </div>

        <div className="rounded-lg bg-slate-50 p-3">
          <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Contact Details
          </h4>
          <div className="space-y-3">
            <div>
              <label htmlFor="sellerName" className="mb-1 block text-sm font-medium text-slate-700">
                Your Name
              </label>
              <input
                id="sellerName"
                name="sellerName"
                type="text"
                value={formData.sellerName}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200"
                placeholder="John Doe"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="whatsappNumber"
                  className="mb-1 block text-sm font-medium text-slate-700"
                >
                  WhatsApp No.
                </label>
                <input
                  id="whatsappNumber"
                  name="whatsappNumber"
                  type="tel"
                  value={formData.whatsappNumber}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200"
                  placeholder="+254..."
                  required
                />
              </div>
              <div>
                <label htmlFor="campus" className="mb-1 block text-sm font-medium text-slate-700">
                  Campus
                </label>
                <input
                  id="campus"
                  name="campus"
                  type="text"
                  value={formData.campus}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200"
                  placeholder="e.g. Juja"
                  required
                />
              </div>
            </div>
          </div>
        </div>

        {submitStatus === 'error' && (
          <p className="items-center text-sm text-red-600">
            <span className="mr-1 font-bold">Error:</span> {errorMessage}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-green-400"
        >
          {isSubmitting ? 'Posting...' : 'Post Item'}
        </button>
      </form>
    </section>
  )
}

export default SellItemForm
