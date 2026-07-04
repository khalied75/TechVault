import { Link, useLocation } from 'react-router'
import { useCart } from '../context/CartContext.jsx'

function formatPrice(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}

export default function CartDrawer() {
  const location = useLocation()
  const { items, subtotal, isCartOpen, closeCart, openCheckout, updateQuantity, removeItem } =
    useCart()

  return (
    <>
      <div
        onClick={closeCart}
        className={`fixed inset-0 z-[70] bg-black/55 backdrop-blur-[2px] transition duration-300 ${isCartOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'}`}
      />

      <aside
        className={`fixed right-0 top-0 z-[80] flex h-screen w-full max-w-[22rem] flex-col border-l border-white/10 bg-[#161616] shadow-[-24px_0_80px_rgba(0,0,0,0.45)] transition duration-300 sm:max-w-[24rem] ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <h2 className="text-2xl font-black tracking-[-0.04em] text-white">Shopping Cart</h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="text-2xl text-white/35 transition hover:text-white"
          >
            ×
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          {items.length ? (
            <div className="space-y-5">
              {items.map((item) => (
                <article
                  key={item.product.id}
                  className="rounded-[1.35rem] border border-white/8 bg-[#101114] p-4"
                >
                  <div className="flex gap-4">
                    <img
                      src={item.product.image}
                      alt={item.product.imageAlt}
                      className="h-16 w-16 rounded-xl bg-black object-cover object-center"
                    />

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="line-clamp-2 text-sm font-bold text-white">
                            {item.product.name}
                          </h3>
                          <p className="mt-1 text-sm font-bold text-[#3f7dff]">
                            {formatPrice(item.product.price)}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.product.id)}
                          aria-label={`Remove ${item.product.name}`}
                          className="text-lg text-white/30 transition hover:text-white"
                        >
                          ×
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-3">
                        <div className="flex items-center rounded-lg border border-white/10 bg-[#191b20]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="h-8 w-8 text-lg text-white transition hover:text-[#3f7dff]"
                          >
                            −
                          </button>
                          <span className="w-8 text-center text-sm font-bold text-white">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="h-8 w-8 text-lg text-white transition hover:text-[#3f7dff]"
                          >
                            +
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-white/60">
                          {formatPrice(item.lineTotal)}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="flex h-full min-h-[24rem] flex-col items-center justify-center text-center">
              <p className="text-lg text-white/36">Your cart is empty.</p>
              <Link
                to="/shop"
                onClick={closeCart}
                className="mt-6 inline-flex rounded-full bg-[#2f76ff] px-7 py-3 font-bold text-white shadow-[0_16px_36px_rgba(47,118,255,0.28)] transition hover:bg-[#4385ff]"
              >
                Start Shopping
              </Link>
            </div>
          )}
        </div>

        <div className="border-t border-white/10 px-5 py-5">
          <div className="mb-4 flex items-center justify-between text-lg font-bold">
            <span className="text-white">Subtotal:</span>
            <span className="text-[#3f7dff]">{formatPrice(subtotal)}</span>
          </div>

          <button
            type="button"
            onClick={openCheckout}
            disabled={!items.length}
            className="w-full rounded-full bg-[#2f76ff] px-6 py-4 text-lg font-bold text-white shadow-[0_18px_44px_rgba(47,118,255,0.33)] transition hover:bg-[#4385ff] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {location.pathname === '/shop' ? 'Proceed to Checkout' : 'Checkout Now'}
          </button>
        </div>
      </aside>
    </>
  )
}
