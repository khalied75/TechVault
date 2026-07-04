import { Link } from 'react-router'
import RevealOnScroll from '../components/RevealOnScroll.jsx'
import { useCart } from '../context/CartContext.jsx'
import { products } from '../data/products.js'

function formatPrice(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}

function ProductCard({ product, index, onAddToCart }) {
  const saveAmount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
  const reverse = product.imageSide === 'right'

  return (
    <RevealOnScroll delay={index * 70}>
      <article
        className={`grid items-center gap-10 border-t border-black/10 py-14 first:border-t-0 lg:grid-cols-2 ${reverse ? 'lg:[&>*:first-child]:order-2 lg:[&>*:last-child]:order-1' : ''}`}
      >
        <div className="overflow-hidden rounded-[1.35rem] bg-black shadow-[0_20px_60px_rgba(0,0,0,0.18)]">
          <img
            src={product.image}
            alt={product.imageAlt}
            className="aspect-[1.25/0.8] w-full object-cover object-center transition duration-500 hover:scale-[1.03]"
          />
        </div>

        <div className="max-w-xl">
          <h2 className="text-3xl font-black tracking-[-0.04em] text-[#0d1220]">{product.name}</h2>
          <p className="mt-5 text-lg leading-8 text-[#697181]">{product.description}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            {product.badges.map((badge) => (
              <span
                key={badge}
                className="rounded-full bg-[#edf3ff] px-3 py-2 text-sm font-bold text-[#467fff]"
              >
                {badge}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-end gap-4">
            <span className="text-4xl font-black tracking-[-0.05em] text-[#121722]">
              {formatPrice(product.price)}
            </span>
            <span className="text-lg font-semibold text-[#adb3be] line-through">
              {formatPrice(product.originalPrice)}
            </span>
            <span className="rounded-full bg-[#edf9ed] px-3 py-2 text-sm font-bold text-[#59b86f]">
              Save {saveAmount}%
            </span>
          </div>

          <button
            type="button"
            onClick={() => onAddToCart(product.id)}
            className="mt-8 rounded-full bg-[#2f76ff] px-6 py-3 font-bold text-white shadow-[0_16px_34px_rgba(47,118,255,0.26)] transition hover:-translate-y-1 hover:bg-[#4385ff]"
          >
            Add to Cart →
          </button>
        </div>
      </article>
    </RevealOnScroll>
  )
}

export default function Shop() {
  const { addItem, checkoutSuccess } = useCart()

  return (
    <main className="bg-[#f5f5f7] text-[#0d1220]">
      <section className="border-b border-black/10 bg-[linear-gradient(180deg,#fafbfd_0%,#f1f4f9_100%)] px-5 pb-16 pt-20 sm:px-8 lg:pb-20 lg:pt-24">
        <div className="mx-auto max-w-6xl">
          <RevealOnScroll className="text-center">
            <p className="text-sm font-black tracking-[0.32em] text-[#5973a5]">CURATED COLLECTION</p>
            <h1 className="mt-6 text-balance text-4xl font-black tracking-[-0.05em] text-[#0d1220] sm:text-6xl">
              Shop The Best Of TechVault
            </h1>
            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-[#6a7280]">
              Premium TVs, creator laptops, and flagship phones hand-picked for people who want
              the best performance without wasting time comparing specs all day.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-[#4180ff] shadow-sm">TVs</span>
              <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-[#4180ff] shadow-sm">Laptops</span>
              <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-[#4180ff] shadow-sm">Phones</span>
            </div>

            {checkoutSuccess ? (
              <div className="mx-auto mt-8 max-w-xl rounded-[1.4rem] border border-[#cfe0ff] bg-white px-5 py-4 text-[#2f76ff] shadow-sm">
                {checkoutSuccess}
              </div>
            ) : null}
          </RevealOnScroll>
        </div>
      </section>

      <section className="px-5 py-12 sm:px-8 lg:py-16">
        <div className="mx-auto max-w-6xl">
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
              onAddToCart={addItem}
            />
          ))}
        </div>
      </section>

      <section className="border-t border-black/10 px-5 pb-24 pt-6 sm:px-8">
        <div className="mx-auto flex max-w-6xl justify-center">
          <Link to="/support" className="font-bold text-[#2f76ff] transition hover:text-[#0d1220]">
            Need help before buying? Talk to support →
          </Link>
        </div>
      </section>
    </main>
  )
}
