import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router'
import { onAuthStateChanged } from 'firebase/auth'
import { onValue, push, ref, set } from 'firebase/database'
import RevealOnScroll from '../components/RevealOnScroll.jsx'
import { auth, database } from '../firebase/firebase.js'

const seedReviews = [
  {
    id: 'alex-kim',
    rating: 5,
    quote:
      'Switched from a 5-year-old laptop and the ProBook Ultra cut my render time by 40%. The comparison tool made the decision effortless - I knew exactly what I was getting.',
    name: 'Alex Kim',
    role: 'Freelance Designer',
    product: 'ProBook Ultra 16"',
    accent: '#8b7cff',
    initials: 'AK',
    createdAt: 1718000000000,
  },
  {
    id: 'sophia-rodriguez',
    rating: 5,
    quote:
      'Best TV shopping experience I have ever had. Ordered the CinemaView 65 on Monday, had it mounted on my wall by Wednesday. Picture quality is unreal - my living room feels like a theater.',
    name: 'Sophia Rodriguez',
    role: 'Product Manager',
    product: 'CinemaView 65" OLED',
    accent: '#ff6db6',
    initials: 'SR',
    createdAt: 1718100000000,
  },
  {
    id: 'james-thompson',
    rating: 5,
    quote:
      'I am extremely picky about phones and the Nexus Pro Max exceeded every expectation. The 200MP camera is ridiculous - my Instagram photos look professionally shot now.',
    name: 'James Thompson',
    role: 'Content Creator',
    product: 'Nexus Pro Max',
    accent: '#32d4ff',
    initials: 'JT',
    createdAt: 1718200000000,
  },
  {
    id: 'maria-patel',
    rating: 5,
    quote:
      'Saved $350 compared to buying directly from the manufacturer. The price-match guarantee is legit - they actually honored it within 24 hours when I found a lower price on Amazon.',
    name: 'Maria Patel',
    role: 'Software Engineer',
    product: 'AirEdge 14"',
    accent: '#38f0a4',
    initials: 'MP',
    createdAt: 1718300000000,
  },
]

function getInitials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('')
}

function useReviews() {
  const [reviews, setReviews] = useState(seedReviews)
  const [loading, setLoading] = useState(true)
  const seededRef = useRef(false)

  useEffect(() => {
    const reviewsRef = ref(database, 'reviews')

    const unsubscribe = onValue(
      reviewsRef,
      async (snapshot) => {
        const value = snapshot.val()

        if (!value) {
          if (!seededRef.current) {
            seededRef.current = true
            const payload = Object.fromEntries(seedReviews.map((review) => [review.id, review]))

            try {
              await set(reviewsRef, payload)
            } catch {
              setReviews(seedReviews)
              setLoading(false)
            }
          } else {
            setReviews(seedReviews)
            setLoading(false)
          }

          return
        }

        const nextReviews = Object.entries(value)
          .map(([id, review]) => ({ id, ...review }))
          .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))

        setReviews(nextReviews)
        setLoading(false)
      },
      () => {
        setReviews(seedReviews)
        setLoading(false)
      },
    )

    return () => unsubscribe()
  }, [])

  return { reviews, loading }
}

function ReviewCard({ review }) {
  return (
    <article className="rounded-[1.8rem] border border-white/8 bg-[#171717] p-7 shadow-[0_0_0_1px_rgba(255,255,255,0.02)]">
      <div className="text-lg tracking-[0.14em] text-[#ffc300]">{'★'.repeat(Number(review.rating) || 5)}</div>
      <p className="mt-6 text-lg leading-8 text-white/78">&quot;{review.quote}&quot;</p>

      <div className="mt-9 flex items-center gap-4">
        <div
          className="flex h-12 w-12 items-center justify-center rounded-full text-sm font-black text-white"
          style={{ backgroundColor: review.accent || '#2f76ff' }}
        >
          {review.initials}
        </div>
        <div>
          <div className="font-bold text-white">{review.name}</div>
          <div className="text-sm text-white/38">{review.role}</div>
        </div>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-3 text-sm">
        <span className="font-semibold text-[#49d45f]">✓ Verified Purchase</span>
        <span className="rounded-full bg-[#0f1730] px-3 py-1 text-[#3f7dff]">{review.product}</span>
      </div>
    </article>
  )
}

function StarPicker({ value, onChange, disabled = false }) {
  return (
    <div className="flex gap-2">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          disabled={disabled}
          className={`text-3xl transition ${star <= value ? 'text-[#ffc300]' : 'text-white/20 hover:text-white/45'} ${disabled ? 'cursor-not-allowed opacity-60' : ''}`}
          aria-label={`Rate ${star} stars`}
        >
          ★
        </button>
      ))}
    </div>
  )
}

function ReviewForm() {
  const [user, setUser] = useState(null)
  const [name, setName] = useState('')
  const [role, setRole] = useState('')
  const [product, setProduct] = useState('')
  const [quote, setQuote] = useState('')
  const [rating, setRating] = useState(5)
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser)

      if (nextUser) {
        const fallbackName = nextUser.displayName || nextUser.email?.split('@')[0] || ''
        setName(fallbackName)
      } else {
        setName('')
      }
    })

    return unsubscribe
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()

    if (!user) {
      setError('You need to sign in before publishing a review.')
      return
    }

    setSubmitting(true)
    setError('')
    setMessage('')

    try {
      const reviewsRef = ref(database, 'reviews')
      const entryRef = push(reviewsRef)
      const cleanName = name.trim()

      await set(entryRef, {
        name: cleanName,
        role: role.trim() || 'TechVault Customer',
        product: product.trim(),
        quote: quote.trim(),
        rating,
        initials: getInitials(cleanName || 'TV'),
        accent: '#2f76ff',
        userId: user.uid,
        createdAt: Date.now(),
      })

      setProduct('')
      setQuote('')
      setRole('')
      setRating(5)
      setMessage('Your review has been published.')
    } catch {
      setError('Could not save your review right now. Check your Firebase Database rules.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[2rem] border border-white/10 bg-[#151515] p-7 sm:p-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-3xl font-black tracking-[-0.04em] text-white">Leave Your Review</h2>
          <p className="mt-2 text-white/45">
            Logged-in customers can add their own rating and save it to Firebase.
          </p>
        </div>
        <StarPicker value={rating} onChange={setRating} disabled={!user} />
      </div>

      {!user ? (
        <div className="mt-8 rounded-[1.6rem] border border-[#24448f] bg-[#0c1324] p-6">
          <p className="text-white/75">Sign in first to submit a verified customer review.</p>
          <Link
            to="/login"
            className="mt-4 inline-flex items-center rounded-full bg-[#2f76ff] px-6 py-3 font-bold text-white shadow-[0_18px_40px_rgba(47,118,255,0.32)] transition hover:bg-[#4385ff]"
          >
            Go To Login →
          </Link>
        </div>
      ) : null}

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Your name"
          className="h-14 rounded-2xl border border-white/10 bg-[#0f1013] px-4 text-white outline-none transition focus:border-[#2f76ff] disabled:opacity-50"
          required
          disabled={!user || submitting}
        />
        <input
          value={role}
          onChange={(event) => setRole(event.target.value)}
          placeholder="Your role"
          className="h-14 rounded-2xl border border-white/10 bg-[#0f1013] px-4 text-white outline-none transition focus:border-[#2f76ff] disabled:opacity-50"
          disabled={!user || submitting}
        />
        <input
          value={product}
          onChange={(event) => setProduct(event.target.value)}
          placeholder="Product name"
          className="h-14 rounded-2xl border border-white/10 bg-[#0f1013] px-4 text-white outline-none transition focus:border-[#2f76ff] sm:col-span-2 disabled:opacity-50"
          required
          disabled={!user || submitting}
        />
        <textarea
          value={quote}
          onChange={(event) => setQuote(event.target.value)}
          placeholder="Write your review..."
          className="min-h-[180px] rounded-2xl border border-white/10 bg-[#0f1013] px-4 py-4 text-white outline-none transition focus:border-[#2f76ff] sm:col-span-2 disabled:opacity-50"
          required
          disabled={!user || submitting}
        />
      </div>

      {(message || error) && (
        <div
          className={`mt-5 rounded-2xl border px-4 py-3 text-sm ${error ? 'border-[#632534] bg-[#251016] text-[#ff9ead]' : 'border-[#1f3d75] bg-[#0f1930] text-[#8eb6ff]'}`}
        >
          {error || message}
        </div>
      )}

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-white/38">
          {user ? `Posting as ${user.displayName || user.email}` : 'Review publishing is locked until you sign in.'}
        </p>
        <button
          type="submit"
          disabled={submitting || !user}
          className="rounded-full bg-[#2f76ff] px-7 py-3 text-lg font-bold text-white shadow-[0_18px_40px_rgba(47,118,255,0.32)] transition hover:bg-[#4385ff] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? 'Publishing...' : 'Publish Review'}
        </button>
      </div>
    </form>
  )
}

export default function Reviews() {
  const { reviews, loading } = useReviews()

  const averageRating = useMemo(() => {
    if (!reviews.length) {
      return '5.0'
    }

    const total = reviews.reduce((sum, review) => sum + (Number(review.rating) || 0), 0)
    return (total / reviews.length).toFixed(1)
  }, [reviews])

  return (
    <main className="reviews-stage relative overflow-hidden px-5 pb-24 pt-24 sm:px-8 lg:pb-28 lg:pt-28">
      <div
        className="absolute inset-x-0 top-0 h-20 -translate-y-1/2 bg-[#f3f2f2]"
        style={{ clipPath: 'polygon(0 0,100% 0,100% 55%,0 0)' }}
      />
      <div className="absolute left-[8%] top-14 h-2 w-2 rounded-full bg-[#2f76ff]" />
      <div className="absolute left-1/2 top-10 h-2 w-2 rounded-full bg-[#93bcff]" />
      <div className="absolute right-[9%] top-18 h-2 w-2 rounded-full bg-[#2f76ff]" />

      <div className="mx-auto max-w-6xl space-y-14">
        <RevealOnScroll className="text-center">
          <Link to="/" className="text-sm font-bold text-[#3f7dff] transition hover:text-white">
            View All Products →
          </Link>
          <h1 className="mt-20 text-balance text-4xl font-black tracking-[-0.05em] text-white sm:text-6xl">
            What Our Customers Say
          </h1>
          <div className="mt-5 flex items-center justify-center gap-3 text-sm text-white/45">
            <span className="text-xl tracking-[0.16em] text-[#ffc300]">★★★★★</span>
            <span>{averageRating}/5 from 50,000+ reviews</span>
          </div>
        </RevealOnScroll>

        <RevealOnScroll>
          <ReviewForm />
        </RevealOnScroll>

        <RevealOnScroll>
          <div className="grid gap-6 lg:grid-cols-2">
            {loading ? (
              <div className="rounded-[1.8rem] border border-white/8 bg-[#171717] px-8 py-14 text-center text-white/55 lg:col-span-2">
                Loading reviews...
              </div>
            ) : (
              reviews.map((review) => <ReviewCard key={review.id} review={review} />)
            )}
          </div>
        </RevealOnScroll>
      </div>
    </main>
  )
}
