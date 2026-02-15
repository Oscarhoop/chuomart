import { NavLink } from 'react-router-dom'

function navLinkClassName({ isActive }: { isActive: boolean }) {
  return isActive
    ? 'text-green-700 font-semibold'
    : 'text-slate-700 transition hover:text-green-700'
}

function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <NavLink to="/" className="text-xl font-bold text-slate-900">
          ChuoMart
        </NavLink>

        <div className="flex items-center gap-4 text-sm sm:gap-6 sm:text-base">
          <NavLink to="/" className={navLinkClassName}>
            Home
          </NavLink>
          <NavLink to="/marketplace" className={navLinkClassName}>
            Marketplace
          </NavLink>
          <NavLink to="/sell" className={navLinkClassName}>
            Sell
          </NavLink>
          <NavLink to="/login" className={navLinkClassName}>
            Login
          </NavLink>
          <NavLink to="/register" className={navLinkClassName}>
            Register
          </NavLink>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
