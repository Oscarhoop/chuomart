import { useState, type ChangeEvent, type FormEvent } from 'react'
codex/update-sellitemform-to-use-createnewitem-bbkicq
import { createNewItem, fetchFirstCategoryId, fetchFirstUserId } from '../api/items'
import type { Item } from '../types'
import { createNewItem } from '../api/items'
import { Link } from 'react-router-dom'
main

type SellItemFormData = {
  title: string
  price: string
  category: string
  description: string
  sellerName: string
  whatsappNumber: string
  campus: string
}

const initialFormData: SellItemFormData = {
  title: '',
  price: '',
  category: '',
  description: '',
  sellerName: '',
  whatsappNumber: '',
  campus: '',
}

const categories = ['Tech', 'Books', 'Furniture', 'Clothing', 'Services', 'Other']

function SellItemForm() {
codex/update-sellitemform-to-use-createnewitem-bbkicq
  const [formData, setFormData] = useState<SellItemFormData>(initialFormData)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState(initialFormData)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')
main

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
codex/update-sellitemform-to-use-createnewitem-bbkicq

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
      setFormData(initialFormData)
    } finally {
      setIsSubmitting(false)
    }
    setSubmitStatus('idle')
    setErrorMessage('')

    try {
      await createNewItem({
        title: formData.title.trim(),
        description: formData.description.trim(),
        price: Number(formData.price),
        category_id: 'f1a44c9a-6450-4c41-95b7-5e71f730a001', // TODO: Fetch real IDs
        seller_id: '8c44bb01-6db1-4a30-bf90-11dc89f8d111', // TODO: Get from auth context
        status: 'available',
        image_url: null,
      })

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
main
  }

  return (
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

codex/update-sellitemform-to-use-createnewitem-bbkicq
        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 inline-flex w-full items-center justify-center rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-green-400"
        >
          {isSubmitting ? 'Posting...' : 'Post Item'}
        </button>
      </form>
    </section>
      {submitStatus === 'error' && (
        <p className="items-center text-sm text-red-600">
          <span className="mr-1 font-bold">Error:</span> {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:bg-slate-400"
      >
        {isSubmitting ? 'Posting...' : 'Post Item'}
      </button>
    </form>
main
  )
}

export default SellItemForm
