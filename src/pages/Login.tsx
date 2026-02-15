function Login() {
  return (
    <section className="mx-auto w-full max-w-md rounded-2xl bg-white p-6 shadow-sm sm:p-8">
      <h1 className="mb-2 text-2xl font-bold text-slate-900">Login</h1>
      <p className="mb-6 text-sm text-slate-600">Sign in to manage your ChuoMart listings.</p>

      <form className="space-y-4">
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700">
            Email
          </label>
          <input
            id="email"
            type="email"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            placeholder="you@student.ac.ke"
          />
        </div>

        <div>
          <label htmlFor="password" className="mb-1 block text-sm font-medium text-slate-700">
            Password
          </label>
          <input
            id="password"
            type="password"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            placeholder="••••••••"
          />
        </div>

        <button
          type="button"
          className="w-full rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white"
        >
          Login (Coming Soon)
        </button>
      </form>
    </section>
  )
}

export default Login
