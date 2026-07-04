import BrandLogo from './BrandLogo.jsx'

const columns = [
  {
    title: 'PRODUCTS',
    items: ['Laptops', 'TVs', 'Smartphones', 'Accessories', 'Deals'],
  },
  {
    title: 'SUPPORT',
    items: ['Help Center', 'Track Order', 'Returns', 'Warranty', 'Contact Us'],
  },
  {
    title: 'COMPANY',
    items: ['About Us', 'Careers', 'Press', 'Blog', 'Affiliates'],
  },
]

const socialItems = ['X', 'IG', 'YT', 'IN']

export default function Footer() {
  return (
    <footer id="support" className="border-t border-white/10 bg-[#07080b]">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:px-8 lg:grid-cols-[1.2fr_repeat(3,1fr)]">
        <div className="space-y-5">
          <BrandLogo />
          <p className="max-w-sm text-lg leading-8 text-white/48">
            Your trusted destination for premium laptops, TVs, and smartphones. Curated
            by experts, delivered to your door.
          </p>
          <div className="flex gap-3 text-white/55">
            {socialItems.map((item) => (
              <span
                key={item}
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/10 text-sm font-bold"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {columns.map((column) => (
          <div key={column.title}>
            <h3 className="text-sm font-black tracking-[0.24em] text-white">{column.title}</h3>
            <ul className="mt-6 space-y-4 text-white/45">
              {column.items.map((item) => (
                <li key={item}>
                  <a href="/" onClick={(event) => event.preventDefault()} className="transition hover:text-white">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto flex max-w-6xl flex-col gap-4 border-t border-white/10 px-6 py-7 text-sm text-white/35 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© 2026 TechVault. All rights reserved.</p>
        <div className="flex flex-wrap gap-6">
          <a href="/" onClick={(event) => event.preventDefault()}>
            Privacy Policy
          </a>
          <a href="/" onClick={(event) => event.preventDefault()}>
            Terms of Service
          </a>
          <a href="/" onClick={(event) => event.preventDefault()}>
            Cookie Settings
          </a>
        </div>
      </div>
    </footer>
  )
}
