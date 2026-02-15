import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
codex/update-sellitemform-to-use-createnewitem-bbkicq
import { registerUser, signInWithGoogle } from '../api/auth'
import { registerUser } from '../api/auth'
 main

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

codex/update-sellitemform-to-use-createnewitem-bbkicq
function GoogleIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className="h-5 w-5">
      <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303C33.654 32.657 29.204 36 24 36c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.96 3.04l5.657-5.657C34.046 6.053 29.277 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" />
      <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.96 3.04l5.657-5.657C34.046 6.053 29.277 4 24 4c-7.682 0-14.364 4.337-17.694 10.691z" />
      <path fill="#4CAF50" d="M24 44c5.176 0 9.86-1.977 13.409-5.191l-6.19-5.238C29.144 35.091 26.715 36 24 36c-5.183 0-9.621-3.316-11.283-7.946l-6.522 5.025C9.49 39.556 16.227 44 24 44z" />
      <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.041 12.041 0 0 1-4.083 5.571h.003l6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z" />
    </svg>
  )
}

main
function Register() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState(initialFormData)
  const [isLoading, setIsLoading] = useState(false)
codex/update-sellitemform-to-use-createnewitem-bbkicq
  const [isGoogleLoading, setIsGoogleLoading] = useState(false)
main
  const [errorMessage, setErrorMessage] = useState('')

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

codex/update-sellitemform-to-use-createnewitem-bbkicq
  async function handleGoogleSignIn() {
    setIsGoogleLoading(true)
    setErrorMessage('')

    try {
      await signInWithGoogle()
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Google sign in failed. Please try again.'
      setErrorMessage(message)
      setIsGoogleLoading(false)
    }
  }

main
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

codex/update-sellitemform-to-use-createnewitem-bbkicq
      <button
        type="button"
        onClick={handleGoogleSignIn}
        disabled={isGoogleLoading}
        className="mb-5 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-70"
      >
        <GoogleIcon />
        {isGoogleLoading ? 'Redirecting to Google...' : 'Sign in with Google'}
      </button>

      <div className="mb-5 flex items-center gap-3 text-xs text-slate-400">
        <span className="h-px flex-1 bg-slate-200" />
        <span>OR</span>
        <span className="h-px flex-1 bg-slate-200" />
      </div>

main
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="fullName" className="mb-1 block text-sm font-medium text-slate-700">
            Full Name
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200"
            placeholder="Jane Doe"
            required
          />
        </div>

        <div>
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
    </section>
  )
}

export default Register
