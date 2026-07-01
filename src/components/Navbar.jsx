import { useState } from 'react'
import { NavLink } from 'react-router'
import BrandLogo from './BrandLogo.jsx'

const navItems = ['Products', 'Deals', 'Reviews', 'Support']

function CartButton() {
  return (
    <button
      type="button"
      aria-label="Cart"
      className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-lg text-white/85 transition hover:border-[#3b82f6]/50 hover:bg-[#3b82f6]/10"
    >
      <span>🛒</span>
      <span className="absolute right-0 top-0 flex h-5 min-w-5 -translate-y-1/4 translate-x-1/4 items-center justify-center rounded-full bg-[#2f76ff] px-1 text-[11px] font-bold leading-none text-white">
        0
      </span>
    </button>
  )
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
        <BrandLogo />

        <nav className="hidden items-center gap-10 lg:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-lg font-semibold text-white/70 transition hover:text-white"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <NavLink
            to="/login"
            className="rounded-full bg-[#2f76ff] px-7 py-3 text-lg font-bold text-white shadow-[0_14px_34px_rgba(47,118,255,0.32)] transition hover:translate-y-[-1px] hover:bg-[#4385ff]"
          >
            Login
          </NavLink>
          <CartButton />
        </div>

        <button
          type="button"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setIsOpen((value) => !value)}
          className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 lg:hidden"
        >
          <span
            className={`absolute h-0.5 w-6 bg-white transition ${isOpen ? 'rotate-45' : '-translate-y-2'}`}
          />
          <span
            className={`absolute h-0.5 w-6 bg-white transition ${isOpen ? 'opacity-0' : 'opacity-100'}`}
          />
          <span
            className={`absolute h-0.5 w-6 bg-white transition ${isOpen ? '-rotate-45' : 'translate-y-2'}`}
          />
        </button>
      </div>

      <div
        className={`mx-4 overflow-hidden rounded-[2rem] border border-white/10 bg-[#07080c]/95 backdrop-blur-xl transition-all duration-500 lg:hidden ${isOpen ? 'max-h-[32rem] opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <div className="flex flex-col items-center gap-8 px-6 py-10">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setIsOpen(false)}
              className="text-2xl font-bold text-white/85"
            >
              {item}
            </a>
          ))}

          <NavLink
            to="/login"
            onClick={() => setIsOpen(false)}
            className="rounded-full bg-[#2f76ff] px-9 py-4 text-2xl font-bold text-white shadow-[0_18px_40px_rgba(47,118,255,0.32)]"
          >
            Login
          </NavLink>

          <CartButton />
        </div>
      </div>
    </header>
  )
}
