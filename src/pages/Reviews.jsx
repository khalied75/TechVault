import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router'
import { onValue, ref, set } from 'firebase/database'
import RevealOnScroll from '../components/RevealOnScroll.jsx'
import { database } from '../firebase/firebase.js'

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
  },
]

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

        const nextReviews = Object.entries(value).map(([id, review]) => ({
          id,
          ...review,
        }))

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

function ReviewCard({ review, active }) {
  return (
    <article
      className={`rounded-[1.6rem] border bg-[#171717] px-7 py-8 transition duration-300 ${active ? 'border-[#214a9a] shadow-[0_0_0_1px_rgba(44,110,255,0.35)]' : 'border-white/8'}`}
    >
      <div className="text-xl tracking-[0.15em] text-[#ffc300]">{'★'.repeat(review.rating || 5)}</div>
      <p className="mt-7 text-lg leading-8 text-white/78">&quot;{review.quote}&quot;</p>

      <div className="mt-10 flex items-center gap-4">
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

      <div className="mt-8 flex flex-wrap items-center gap-3 text-sm">
        <span className="font-semibold text-[#49d45f]">✓ Verified Purchase</span>
        <span className="rounded-full bg-[#0f1730] px-3 py-1 text-[#3f7dff]">{review.product}</span>
      </div>
    </article>
  )
}

export default function Reviews() {
  const { reviews, loading } = useReviews()
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (!reviews.length) {
      return undefined
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % reviews.length)
    }, 4500)

    return () => window.clearInterval(timer)
  }, [reviews])

  useEffect(() => {
    if (activeIndex > reviews.length - 1) {
      setActiveIndex(0)
    }
  }, [reviews.length, activeIndex])

  const averageRating = useMemo(() => {
    if (!reviews.length) {
      return '4.8'
    }

    const total = reviews.reduce((sum, review) => sum + (Number(review.rating) || 0), 0)
    return (total / reviews.length).toFixed(1)
  }, [reviews])

  return (
    <main className="reviews-stage relative overflow-hidden px-5 py-24 sm:px-8 lg:py-28">
      <div className="absolute inset-x-0 top-0 h-20 -translate-y-1/2 bg-[#f3f2f2]" style={{ clipPath: 'polygon(0 0,100% 0,100% 55%,0 0)' }} />
      <div className="absolute left-[8%] top-14 h-2 w-2 rounded-full bg-[#2f76ff]" />
      <div className="absolute left-1/2 top-10 h-2 w-2 rounded-full bg-[#93bcff]" />
      <div className="absolute right-[9%] top-18 h-2 w-2 rounded-full bg-[#2f76ff]" />

      <RevealOnScroll className="mx-auto max-w-6xl">
        <div className="text-center">
          <Link to="/" className="text-sm font-bold text-[#3f7dff] transition hover:text-white">
            View All Products →
          </Link>
          <h1 className="mt-24 text-balance text-4xl font-black tracking-[-0.05em] text-white sm:text-6xl">
            What Our Customers Say
          </h1>
          <div className="mt-5 flex items-center justify-center gap-3 text-sm text-white/45">
            <span className="text-xl tracking-[0.16em] text-[#ffc300]">★★★★★</span>
            <span>{averageRating}/5 from 50,000+ reviews</span>
          </div>
        </div>

        <div className="mt-14 overflow-hidden">
          {loading ? (
            <div className="rounded-[1.6rem] border border-white/8 bg-[#171717] px-8 py-14 text-center text-white/55">
              Loading reviews...
            </div>
          ) : (
            <div
              className="reviews-track flex gap-4 transition-transform duration-500 ease-out md:gap-6"
              style={{ transform: `translateX(calc(${activeIndex * -84}% + ${activeIndex * -1.5}rem))` }}
            >
              {reviews.map((review, index) => (
                <div key={review.id} className="w-[84%] shrink-0 md:w-[62%] lg:w-[54%]">
                  <ReviewCard review={review} active={index === activeIndex} />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => setActiveIndex((current) => (current - 1 + reviews.length) % reviews.length)}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-xl text-white transition hover:border-white hover:bg-white/5 disabled:opacity-40"
            disabled={!reviews.length}
          >
            ←
          </button>

          <div className="flex gap-2">
            {reviews.map((review, index) => (
              <button
                key={review.id}
                type="button"
                aria-label={`Go to review ${index + 1}`}
                onClick={() => setActiveIndex(index)}
                className={`h-2.5 rounded-full transition ${index === activeIndex ? 'w-6 bg-[#2f76ff]' : 'w-2.5 bg-white/22'}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setActiveIndex((current) => (current + 1) % reviews.length)}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-xl text-white transition hover:border-white hover:bg-white/5 disabled:opacity-40"
            disabled={!reviews.length}
          >
            →
          </button>
        </div>
      </RevealOnScroll>
    </main>
  )
}
