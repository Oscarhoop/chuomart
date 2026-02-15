import { useState, type ChangeEvent, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { saveUserProfile } from '../api/auth'

const campusOptions = [
  'KCA University',
  'University of Nairobi',
  'Kenyatta University',
  'Strathmore University',
  'USIU-Africa',
  'JKUAT',
  'Daystar University',
  'Mount Kenya University',
  'Other',
]

type ProfileFormData = {
  campus: string
  whatsappNumber: string
}

const initialFormData: ProfileFormData = {
  campus: '',
  whatsappNumber: '',
}

function Profile() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState(initialFormData)
  const [isSaving, setIsSaving] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = event.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSaving(true)
    setErrorMessage('')

    try {
      await saveUserProfile(formData.campus.trim(), formData.whatsappNumber.trim())
      navigate('/marketplace')
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to save profile. Please try again.'
      setErrorMessage(message)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <section className="mx-auto w-full max-w-md rounded-2xl bg-white p-6 shadow-sm sm:p-8">
      <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-green-600">Complete profile</p>
      <h1 className="mb-2 text-3xl font-bold text-slate-900">One last step</h1>
      <p className="mb-6 text-sm text-slate-600">
        Please add your campus and WhatsApp number so buyers can contact you.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="campus" className="mb-1 block text-sm font-medium text-slate-700">
            Campus
          </label>
          <select
            id="campus"
            name="campus"
            value={formData.campus}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200"
            required
          >
            <option value="" disabled>
              Select your campus
            </option>
            {campusOptions.map((campus) => (
              <option key={campus} value={campus}>
                {campus}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="whatsappNumber" className="mb-1 block text-sm font-medium text-slate-700">
            WhatsApp Number
          </label>
          <input
            id="whatsappNumber"
            name="whatsappNumber"
            type="tel"
            value={formData.whatsappNumber}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200"
            placeholder="+2547XXXXXXXX"
            required
          />
        </div>

        {errorMessage && (
          <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
            {errorMessage}
          </p>
        )}

        <button
          type="submit"
          disabled={isSaving}
          className="w-full rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-green-400"
        >
          {isSaving ? 'Saving profile...' : 'Save profile'}
        </button>
      </form>
    </section>
  )
}

export default Profile
