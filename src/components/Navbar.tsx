import { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { supabase } from '../utils/supabase'

function navLinkClassName({ isActive }: { isActive: boolean }) {
  return isActive
    ? 'text-green-700 font-semibold'
    : 'text-slate-700 transition hover:text-green-700'
}

function ProfileIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4">
      <path
        fill="currentColor"
        d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5m0 2c-4.418 0-8 2.239-8 5v1h16v-1c0-2.761-3.582-5-8-5"
      />
    </svg>
  )
}

function Navbar() {
  const navigate = useNavigate()
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    let isMounted = true

    async function loadSession() {
      const {
        data: { session },
      } = await supabase.auth.getSession()

      if (isMounted) {
        setIsLoggedIn(Boolean(session?.user))
      }
    }

    void loadSession()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event: string, session: { user?: { id: string } } | null) => {
        setIsLoggedIn(Boolean(session?.user))
      },
    )

    return () => {
      isMounted = false
      subscription.unsubscribe()
    }
  }, [])

  async function handleLogout() {
    await supabase.auth.signOut()
    navigate('/login')
  }

  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <NavLink to="/" className="text-xl font-bold text-slate-900">
          ChuoMart
        </NavLink>

        <div className="flex items-center gap-4 text-sm sm:gap-6 sm:text-base">
          <NavLink to="/marketplace" className={navLinkClassName}>
            Marketplace
          </NavLink>
          <NavLink to="/sell" className={navLinkClassName}>
            Sell
          </NavLink>

          {isLoggedIn ? (
            <>
              <NavLink to="/profile" className={navLinkClassName}>
                <span className="inline-flex items-center gap-1.5">
                  <ProfileIcon />
                  Profile
                </span>
              </NavLink>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
              >
                Logout
              </button>
            </>
          ) : (
            <NavLink
              to="/login"
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Login
            </NavLink>
          )}
        </div>
      </nav>
    </header>
  )
}

export default Navbar
