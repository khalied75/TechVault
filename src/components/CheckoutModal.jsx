import { useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../firebase/firebase.js'
import { useCart } from '../context/CartContext.jsx'

const initialForm = {
  cardName: '',
  cardNumber: '',
  expiry: '',
  cvv: '',
  email: '',
  phone: '',
  address: '',
}

function formatPrice(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}

export default function CheckoutModal() {
  const { isCheckoutOpen, closeCheckout, subtotal, completeCheckout } = useCart()
  const [cardType, setCardType] = useState('visa')
  const [form, setForm] = useState(initialForm)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setForm((current) => ({
        ...current,
        cardName: current.cardName || user?.displayName || '',
        email: current.email || user?.email || '',
      }))
    })

    return unsubscribe
  }, [])

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSubmitting(true)

    await new Promise((resolve) => {
      window.setTimeout(resolve, 700)
    })

    completeCheckout(form.cardName.trim())
    setSubmitting(false)
    setForm(initialForm)
    setCardType('visa')
  }

  if (!isCheckoutOpen) {
    return null
  }

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/65 px-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-[1.8rem] border border-white/10 bg-[#1b1b1b] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.5)] sm:p-7">
        <button
          type="button"
          onClick={closeCheckout}
          aria-label="Close checkout"
          className="absolute right-4 top-4 text-2xl text-white/35 transition hover:text-white"
        >
          ×
        </button>

        <div className="text-center">
          <p className="text-xl font-black tracking-[-0.04em] text-white">Secure Checkout</p>
          <p className="mt-2 text-sm text-white/45">Enter your card details to complete the purchase.</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setCardType('visa')}
              className={`rounded-2xl border px-4 py-4 text-sm font-bold transition ${cardType === 'visa' ? 'border-[#2f76ff] bg-[#0f1730] text-[#72a4ff]' : 'border-white/10 bg-[#222327] text-white/75'}`}
            >
              Visa
            </button>
            <button
              type="button"
              onClick={() => setCardType('mastercard')}
              className={`rounded-2xl border px-4 py-4 text-sm font-bold transition ${cardType === 'mastercard' ? 'border-[#2f76ff] bg-[#0f1730] text-[#72a4ff]' : 'border-white/10 bg-[#222327] text-white/75'}`}
            >
              Mastercard
            </button>
          </div>

          <div>
            <label className="mb-2 block text-xs font-black tracking-[0.18em] text-white/40">
              CARDHOLDER NAME
            </label>
            <input
              name="cardName"
              value={form.cardName}
              onChange={handleChange}
              placeholder="John Doe"
              className="h-14 w-full rounded-2xl border border-white/10 bg-[#222327] px-4 text-white outline-none transition focus:border-[#2f76ff]"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-black tracking-[0.18em] text-white/40">
              CARD NUMBER
            </label>
            <div className="flex h-14 items-center rounded-2xl border border-white/10 bg-[#222327] px-4 focus-within:border-[#2f76ff]">
              <input
                name="cardNumber"
                value={form.cardNumber}
                onChange={handleChange}
                placeholder="4000 1234 5678 9010"
                className="w-full bg-transparent text-white outline-none"
                required
              />
              <span className="text-xs font-black uppercase text-[#3f7dff]">{cardType}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-2 block text-xs font-black tracking-[0.18em] text-white/40">
                EXPIRY DATE
              </label>
              <input
                name="expiry"
                value={form.expiry}
                onChange={handleChange}
                placeholder="MM/YY"
                className="h-14 w-full rounded-2xl border border-white/10 bg-[#222327] px-4 text-white outline-none transition focus:border-[#2f76ff]"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-black tracking-[0.18em] text-white/40">
                CVV
              </label>
              <input
                name="cvv"
                value={form.cvv}
                onChange={handleChange}
                placeholder="123"
                className="h-14 w-full rounded-2xl border border-white/10 bg-[#222327] px-4 text-white outline-none transition focus:border-[#2f76ff]"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-2 block text-xs font-black tracking-[0.18em] text-white/40">
                EMAIL
              </label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="h-14 w-full rounded-2xl border border-white/10 bg-[#222327] px-4 text-white outline-none transition focus:border-[#2f76ff]"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-black tracking-[0.18em] text-white/40">
                PHONE
              </label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+1 555 123 4567"
                className="h-14 w-full rounded-2xl border border-white/10 bg-[#222327] px-4 text-white outline-none transition focus:border-[#2f76ff]"
                required
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-black tracking-[0.18em] text-white/40">
              DELIVERY ADDRESS
            </label>
            <textarea
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Street, city, postal code"
              className="min-h-[92px] w-full rounded-2xl border border-white/10 bg-[#222327] px-4 py-4 text-white outline-none transition focus:border-[#2f76ff]"
              required
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-[#2f76ff] px-6 py-4 text-lg font-bold text-white shadow-[0_18px_44px_rgba(47,118,255,0.33)] transition hover:bg-[#4385ff] disabled:opacity-60"
          >
            {submitting ? `Processing ${formatPrice(subtotal)}...` : 'Pay Now Securely'}
          </button>
        </form>
      </div>
    </div>
  )
}
