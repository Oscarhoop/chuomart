codex/update-sellitemform-to-use-createnewitem-9nnn43
import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { registerUser } from '../api/auth'

type RegisterFormData = {
  fullName: string
  email: string
  campus: string
  whatsappNumber: string
  password: string
}

const initialFormData: RegisterFormData = {
  fullName: '',
  email: '',
  campus: '',
  whatsappNumber: '',
  password: '',
}

function Register() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState(initialFormData)
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsLoading(true)
    setErrorMessage('')

    try {
      await registerUser(
        formData.email.trim(),
        formData.password,
        formData.fullName.trim(),
        formData.campus.trim(),
        formData.whatsappNumber.trim(),
      )
      navigate('/login')
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Registration failed. Please try again.'
      setErrorMessage(message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="mx-auto w-full max-w-lg rounded-2xl bg-white p-6 shadow-sm sm:p-8">
      <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-green-600">Create account</p>
      <h1 className="mb-2 text-3xl font-bold text-slate-900">Join ChuoMart</h1>
      <p className="mb-6 text-sm text-slate-600">Create your student marketplace profile in a minute.</p>

      <form onSubmit={handleSubmit} className="space-y-4">
=======
function Register() {
  return (
    <section className="mx-auto w-full max-w-md rounded-2xl bg-white p-6 shadow-sm sm:p-8">
      <h1 className="mb-2 text-2xl font-bold text-slate-900">Create Account</h1>
      <p className="mb-6 text-sm text-slate-600">Join ChuoMart and start listing your items.</p>

      <form className="space-y-4">
main
        <div>
          <label htmlFor="fullName" className="mb-1 block text-sm font-medium text-slate-700">
            Full Name
          </label>
          <input
            id="fullName"
codex/update-sellitemform-to-use-createnewitem-9nnn43
            name="fullName"
            type="text"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200"
            placeholder="Jane Doe"
            required
            type="text"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            placeholder="Jane Doe"
            main
          />
        </div>

        <div>
codex/update-sellitemform-to-use-createnewitem-9nnn43
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200"
            placeholder="you@student.ac.ke"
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
            placeholder="Main Campus"
            required
          />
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

        <div>
          <label htmlFor="password" className="mb-1 block text-sm font-medium text-slate-700">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200"
            placeholder="Create a secure password"
            required
            minLength={6}
          />
        </div>

        {errorMessage && (
          <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
            {errorMessage}
          </p>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-green-400"
        >
          {isLoading ? 'Creating account...' : 'Create account'}
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-slate-600">
        Already have an account?{' '}
        <Link to="/login" className="font-medium text-green-700 hover:underline">
          Login
        </Link>
      </p>
          <label htmlFor="regEmail" className="mb-1 block text-sm font-medium text-slate-700">
            Email
          </label>
          <input
            id="regEmail"
            type="email"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            placeholder="you@student.ac.ke"
          />
        </div>

        <button
          type="button"
          className="w-full rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white"
        >
          Register (Coming Soon)
        </button>
      </form>
 main
    </section>
  )
}

export default Register
