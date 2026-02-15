import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { createNewItem, fetchFirstCategoryId } from '../api/items'
import { supabase } from '../lib/supabase' // Make sure you have this import
import type { Item } from '../types'

type SellItemFormData = {
  title: string
  price: string
  category: string
  description: string
  imageUrl: string
}

const initialFormData: SellItemFormData = {
  title: '',
  price: '',
  category: '',
  description: '',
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
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')
    setErrorMessage('')

    try {
      // 1. Get the current logged-in user's ID
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error("You must be logged in to post an item.")

      // 2. Fetch the category ID (or use a dynamic one based on formData.category)
      const categoryId = await fetchFirstCategoryId()

      const payload: Omit<Item, 'id' | 'created_at'> = {
        seller_id: user.id, // Using the REAL logged-in ID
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
      setErrorMessage(error instanceof Error ? error.message : 'Failed to list item.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitStatus === 'success') {
    return (
      <div className="rounded-xl bg-green-50 p-6 text-center border border-green-200">
        <h3 className="mb-2 text-lg font-bold text-green-900">Success! 🚀</h3>
        <p className="mb-6 text-sm text-green-700">Your item is now live on the marketplace.</p>
        <div className="flex flex-col gap-3">
            <button onClick={() => setSubmitStatus('idle')} className="bg-green-600 text-white px-4 py-2 rounded-lg font-bold">List Another</button>
            <Link to="/marketplace" className="text-green-700 underline">Back to Marketplace</Link>
        </div>
      </div>
    )
  }

  return (
    <section className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <form onSubmit={handleSubmit} className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Sell an Item</h2>
        
        {/* Title Input */}
        <div>
          <label className="block text-sm font-medium text-slate-700">Item Title</label>
          <input name="title" type="text" value={formData.title} onChange={handleChange} className="w-full rounded-lg border border-slate-300 px-3 py-2" required placeholder="Calculus Book" />
        </div>

        {/* Price & Category */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">Price (KES)</label>
            <input name="price" type="number" value={formData.price} onChange={handleChange} className="w-full rounded-lg border border-slate-300 px-3 py-2" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Category</label>
            <select name="category" value={formData.category} onChange={handleChange} className="w-full rounded-lg border border-slate-300 px-3 py-2" required>
              <option value="">Select...</option>
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-slate-700">Description</label>
          <textarea name="description" value={formData.description} onChange={handleChange} className="w-full rounded-lg border border-slate-300 px-3 py-2" rows={3} required placeholder="Condition, specs..." />
        </div>

        {/* Image URL */}
        <div>
          <label className="block text-sm font-medium text-slate-700">Image URL</label>
          <input name="imageUrl" type="text" value={formData.imageUrl} onChange={handleChange} className="w-full rounded-lg border border-slate-300 px-3 py-2" placeholder="https://..." />
        </div>

        {submitStatus === 'error' && <p className="text-sm text-red-600 font-bold">{errorMessage}</p>}

        <button type="submit" disabled={isSubmitting} className="w-full bg-green-600 text-white py-2.5 rounded-lg font-bold hover:bg-green-700 disabled:bg-green-300">
          {isSubmitting ? 'Posting...' : 'Post Item'}
        </button>
      </form>
    </section>
  )
}

export default SellItemForm