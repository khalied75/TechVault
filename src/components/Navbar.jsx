import { useEffect, useMemo, useState } from 'react'
import { NavLink } from 'react-router'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { auth } from '../firebase/firebase.js'
import { useCart } from '../context/CartContext.jsx'
import BrandLogo from './BrandLogo.jsx'

const navItems = [
  { label: 'Products', href: '/shop', type: 'route' },
  { label: 'Reviews', href: '/reviews', type: 'route' },
  { label: 'Support', href: '/support', type: 'route' },
]

function CartButton({ onDone = () => {} }) {
  const { itemCount, openCart } = useCart()

  return (
    <button
      type="button"
      aria-label="Cart"
      onClick={() => {
        openCart()
        onDone()
      }}
      className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/85 transition hover:border-[#3b82f6]/50 hover:bg-[#3b82f6]/10"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 4h2l2.1 9.2a1 1 0 0 0 1 .8h8.8a1 1 0 0 0 1-.7L21 7H7" />
        <circle cx="10" cy="19" r="1.5" />
        <circle cx="18" cy="19" r="1.5" />
      </svg>
      <span className="absolute right-0 top-0 flex h-5 min-w-5 -translate-y-1/4 translate-x-1/4 items-center justify-center rounded-full bg-[#2f76ff] px-1 text-[11px] font-bold leading-none text-white">
        {itemCount}
      </span>
    </button>
  )
}

function NavItem({ item, onDone }) {
  if (item.type === 'route') {
    return (
      <NavLink
        to={item.href}
        onClick={onDone}
        className="text-lg font-semibold text-white/70 transition hover:text-white"
      >
        {item.label}
      </NavLink>
    )
  }

  return (
    <a
      href={item.href}
      onClick={onDone}
      className="text-lg font-semibold text-white/70 transition hover:text-white"
    >
      {item.label}
    </a>
  )
}

function AuthActions({ mobile = false, onDone = () => {} }) {
  const [user, setUser] = useState(null)
  const [signingOut, setSigningOut] = useState(false)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser)
    })

    return unsubscribe
  }, [])

  const userName = useMemo(() => {
    if (!user) {
      return ''
    }

    if (user.displayName) {
      return user.displayName
    }

    if (user.email) {
      return user.email.split('@')[0]
    }

    return 'Member'
  }, [user])

  async function handleSignOut() {
    setSigningOut(true)

    try {
      await signOut(auth)
      onDone()
    } finally {
      setSigningOut(false)
    }
  }

  if (!user) {
    return (
      <NavLink
        to="/login"
        onClick={onDone}
        className={`${mobile ? 'px-9 py-4 text-2xl' : 'px-7 py-3 text-lg'} rounded-full bg-[#2f76ff] font-bold text-white shadow-[0_18px_40px_rgba(47,118,255,0.32)] transition hover:bg-[#4385ff]`}
      >
        Login
      </NavLink>
    )
  }

  return (
    <div className={`flex ${mobile ? 'flex-col items-center gap-4' : 'items-center gap-3'}`}>
      <div
        className={`${mobile ? 'px-5 py-3 text-lg' : 'px-4 py-2 text-sm'} rounded-full border border-white/10 bg-white/5 font-semibold text-white/90`}
      >
        {userName}
      </div>
      <button
        type="button"
        onClick={handleSignOut}
        disabled={signingOut}
        className={`${mobile ? 'px-7 py-3 text-lg' : 'px-4 py-2 text-sm'} rounded-full border border-[#ff4c68]/40 bg-[#1a0b11] font-bold text-[#ff7d92] transition hover:bg-[#241018] disabled:opacity-60`}
      >
        {signingOut ? 'Signing out...' : 'Logout'}
      </button>
    </div>
  )
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-[#050608]/82 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
        <BrandLogo />

        <nav className="hidden items-center gap-10 lg:flex">
          {navItems.map((item) => (
            <NavItem key={item.label} item={item} />
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <AuthActions />
          <CartButton />
        </div>

        <button
          type="button"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setIsOpen((value) => !value)}
          className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 lg:hidden"
        >
          <span className={`absolute h-0.5 w-6 bg-white transition ${isOpen ? 'rotate-45' : '-translate-y-2'}`} />
          <span className={`absolute h-0.5 w-6 bg-white transition ${isOpen ? 'opacity-0' : 'opacity-100'}`} />
          <span className={`absolute h-0.5 w-6 bg-white transition ${isOpen ? '-rotate-45' : 'translate-y-2'}`} />
        </button>
      </div>

      <div
        className={`mx-4 overflow-hidden rounded-[2rem] border border-white/10 bg-[#07080c]/95 backdrop-blur-xl transition-all duration-500 lg:hidden ${isOpen ? 'max-h-[36rem] opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <div className="flex flex-col items-center gap-8 px-6 py-10">
          {navItems.map((item) => (
            <NavItem key={item.label} item={item} onDone={() => setIsOpen(false)} />
          ))}

          <AuthActions mobile onDone={() => setIsOpen(false)} />
          <CartButton onDone={() => setIsOpen(false)} />
        </div>
      </div>
    </header>
  )
}
