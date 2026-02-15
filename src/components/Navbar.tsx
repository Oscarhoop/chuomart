codex/update-sellitemform-to-use-createnewitem-zmfdxa
import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { supabase } from '../utils/supabase'
import { NavLink } from 'react-router-dom'
main

function navLinkClassName({ isActive }: { isActive: boolean }) {
  return isActive
    ? 'text-green-700 font-semibold'
    : 'text-slate-700 transition hover:text-green-700'
}

function Navbar() {
codex/update-sellitemform-to-use-createnewitem-zmfdxa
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
    } = supabase.auth.onAuthStateChange((_event: string, session: { user?: { id: string } } | null) => {
      setIsLoggedIn(Boolean(session?.user))
    })

    return () => {
      isMounted = false
      subscription.unsubscribe()
    }
  }, [])

main
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <NavLink to="/" className="text-xl font-bold text-slate-900">
          ChuoMart
        </NavLink>

        <div className="flex items-center gap-4 text-sm sm:gap-6 sm:text-base">
codex/update-sellitemform-to-use-createnewitem-zmfdxa
          <NavLink to="/" className={navLinkClassName}>
            Home
          </NavLink>
main
          <NavLink to="/marketplace" className={navLinkClassName}>
            Marketplace
          </NavLink>
          <NavLink to="/sell" className={navLinkClassName}>
            Sell
          </NavLink>
codex/update-sellitemform-to-use-createnewitem-zmfdxa

          {isLoggedIn ? (
            <NavLink to="/profile" className={navLinkClassName}>
              Profile
            </NavLink>
          ) : (
            <NavLink
              to="/login"
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Login
            </NavLink>
          )}
          <NavLink to="/login" className={navLinkClassName}>
            Login
          </NavLink>
          <NavLink to="/register" className={navLinkClassName}>
            Register
          </NavLink>
main
        </div>
      </nav>
    </header>
  )
}

export default Navbar
