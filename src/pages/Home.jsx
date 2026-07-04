import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router'
import RevealOnScroll from '../components/RevealOnScroll.jsx'
import heroImage from '../assets/bgimagehome.png'
import jokerImage from '../assets/joker.png'

const stats = [
  { value: '120K+', label: 'Happy Customers' },
  { value: '4.8', label: 'Trustpilot Rating', prefix: '★★★★★' },
  { value: '50K+', label: 'Google Reviews' },
  { value: '98%', label: 'Repeat Buyers' },
]

const oldWay = [
  'Overpaying at big-box retailers with inflated prices and hidden fees',
  'Confusing specs with no real side-by-side comparisons that actually help',
  'Slow shipping and painful returns that waste your time and patience',
  'Outdated models buried in search results alongside discontinued products',
]

const betterWay = [
  'Price-match guarantee with deals updated daily so you never overpay again',
  'AI-powered comparison tool with plain-English summaries anyone can understand',
  'Free next-day delivery and hassle-free 30-day returns with no questions asked',
  'Only current-gen products curated by our team of tech experts',
]

const confettiPieces = [
  { left: '4%', top: '20%', color: '#ff7a00', delay: 0, rotate: -24 },
  { left: '9%', top: '28%', color: '#ff2d55', delay: 110, rotate: 18 },
  { left: '16%', top: '16%', color: '#3f7dff', delay: 200, rotate: 28 },
  { left: '22%', top: '25%', color: '#14d3ff', delay: 300, rotate: -10 },
  { left: '31%', top: '32%', color: '#43c463', delay: 140, rotate: 20 },
  { left: '40%', top: '18%', color: '#f3be00', delay: 260, rotate: -18 },
  { left: '61%', top: '18%', color: '#14d3ff', delay: 30, rotate: 16 },
  { left: '69%', top: '29%', color: '#d548ff', delay: 170, rotate: -26 },
  { left: '76%', top: '23%', color: '#43c463', delay: 80, rotate: 14 },
  { left: '84%', top: '32%', color: '#ff2d55', delay: 250, rotate: -12 },
  { left: '90%', top: '16%', color: '#f3be00', delay: 120, rotate: 30 },
  { left: '95%', top: '26%', color: '#3f7dff', delay: 210, rotate: -8 },
]

function FeatureList({ title, accent, items, dark }) {
  return (
    <div
      className={`rounded-[2rem] border px-7 py-9 sm:px-10 ${dark ? 'border-[#1b2232] bg-[#080c13]' : 'border-[#2b161c] bg-[#160b10]'}`}
    >
      <p className={`text-sm font-black tracking-[0.24em] ${accent}`}>{title}</p>
      <div className="mt-10 space-y-8">
        {items.map((item) => (
          <div key={item} className="flex items-start gap-4">
            <span
              className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm ${dark ? 'bg-[#0f214d] text-[#5c8eff]' : 'bg-[#351217] text-[#ff4a63]'}`}
            >
              {dark ? '✓' : '×'}
            </span>
            <p className="text-lg leading-8 text-white/82">
              <span className="font-bold text-white">{item.split(' ').slice(0, 2).join(' ')}</span>{' '}
              {item.split(' ').slice(2).join(' ')}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

function CountdownCard({ value, label }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#0f4fbe]/25 px-5 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-sm">
      <div className="text-4xl font-black tracking-[-0.06em] text-white">{value}</div>
      <div className="mt-1 text-xs font-bold uppercase tracking-[0.24em] text-white/55">{label}</div>
    </div>
  )
}

function SummerOfferSection() {
  const targetTime = useMemo(() => Date.now() + 1000 * 60 * 60 * 46, [])
  const [remaining, setRemaining] = useState(targetTime - Date.now())

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemaining(Math.max(targetTime - Date.now(), 0))
    }, 1000)

    return () => window.clearInterval(timer)
  }, [targetTime])

  const days = String(Math.floor(remaining / (1000 * 60 * 60 * 24))).padStart(2, '0')
  const hours = String(Math.floor((remaining / (1000 * 60 * 60)) % 24)).padStart(2, '0')
  const minutes = String(Math.floor((remaining / (1000 * 60)) % 60)).padStart(2, '0')
  const seconds = String(Math.floor((remaining / 1000) % 60)).padStart(2, '0')

  return (
    <section
      id="deals"
      className="offer-wave relative overflow-hidden border-y border-white/10 bg-[linear-gradient(180deg,#337df6_0%,#2d73e2_100%)] px-5 py-20 text-center sm:px-8 lg:py-24"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_45%)]" />
      <RevealOnScroll className="relative z-10 mx-auto max-w-3xl">
        <p className="text-xs font-black tracking-[0.45em] text-white/75">LIMITED TIME OFFER</p>
        <h2 className="mt-8 text-balance text-4xl font-black tracking-[-0.05em] text-white sm:text-6xl">
          Get Up to 40% Off - Ends In:
        </h2>

        <div className="mx-auto mt-10 grid max-w-lg grid-cols-2 gap-4 sm:grid-cols-4">
          <CountdownCard value={days} label="Days" />
          <CountdownCard value={hours} label="Hours" />
          <CountdownCard value={minutes} label="Min" />
          <CountdownCard value={seconds} label="Sec" />
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3 text-sm font-semibold text-white/90">
          <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2">Free Next-Day Delivery</span>
          <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2">30-Day No-Questions Returns</span>
          <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2">2-Year Extended Warranty</span>
        </div>

        <Link
          to="/login"
          className="mt-9 inline-flex items-center rounded-full bg-[#06080c] px-9 py-4 text-lg font-black text-white shadow-[0_20px_45px_rgba(0,0,0,0.28)] transition hover:-translate-y-1 hover:bg-black"
        >
          Shop the Sale Now →
        </Link>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-sm text-white/80">
          <span>Secure Payment:</span>
          <span className="rounded bg-white/12 px-3 py-1 font-bold">VISA</span>
          <span className="rounded bg-white/12 px-3 py-1 font-bold">mastercard</span>
        </div>

        <p className="mt-5 text-sm text-white/70">Join 12,847 people who saved this week</p>
      </RevealOnScroll>
    </section>
  )
}

function JokerSection() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [bursting, setBursting] = useState(false)

  useEffect(() => {
    const node = sectionRef.current

    if (!node) {
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          setBursting(true)
          observer.unobserve(node)
        }
      },
      {
        threshold: 0.28,
      },
    )

    observer.observe(node)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!bursting) {
      return undefined
    }

    const timer = window.setTimeout(() => {
      setBursting(false)
    }, 1450)

    return () => window.clearTimeout(timer)
  }, [bursting])

  return (
    <section
      id="fun-sale"
      ref={sectionRef}
      className={`joker-stage relative overflow-hidden border-y border-white/10 px-5 py-18 sm:px-8 lg:py-20 ${bursting ? 'is-bursting' : ''} ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(38,0,10,0.55),rgba(0,9,22,0.72))]" />

      <div className="pointer-events-none absolute inset-0">
        {confettiPieces.map((piece, index) => (
          <span
            key={`${piece.left}-${index}`}
            className="confetti-piece"
            style={{
              left: piece.left,
              top: piece.top,
              backgroundColor: piece.color,
              rotate: `${piece.rotate}deg`,
              animationDelay: `${piece.delay}ms`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center text-center">
        <div className="joker-card relative -translate-y-5 sm:-translate-y-7">
          <img src={jokerImage} alt="Playful sale mascot" className="joker-image w-[180px] sm:w-[220px]" />
          <div className="joker-bubble absolute -right-8 -top-3 rounded-2xl bg-white px-5 py-3 text-sm font-bold text-[#202022] shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
            Don&apos;t make me squirt! 💦
          </div>
        </div>

        <h2 className="mt-2 text-5xl font-black tracking-[-0.06em] text-white sm:text-7xl">
          Pay <span className="text-[#ff415d]">Now!</span> 🤡
        </h2>
        <p className="mt-5 max-w-lg text-lg text-white/42">
          Just kidding... but seriously, these deals won&apos;t last forever.
        </p>

        <Link
          to="/login"
          className="mt-8 inline-flex items-center rounded-full bg-[linear-gradient(90deg,#ff2346,#ff0613)] px-9 py-4 text-xl font-black text-white shadow-[0_18px_45px_rgba(255,16,45,0.45)] transition hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(255,16,45,0.55)]"
        >
          Fine, Take My Money →
        </Link>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-sm text-white/80">
          <span>Secure Payment:</span>
          <span className="rounded bg-white/12 px-3 py-1 font-bold">VISA</span>
          <span className="rounded bg-white/12 px-3 py-1 font-bold">mastercard</span>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <main className="overflow-hidden">
      <section
        id="products"
        className="hero-shell mx-auto max-w-7xl px-5 pb-16 pt-5 sm:px-8 lg:px-10 lg:pb-24 lg:pt-8"
      >
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.15fr]">
          <RevealOnScroll className="max-w-xl">
            <div className="mb-8 inline-flex items-center rounded-full border border-[#24448f] bg-[#0a1326] px-5 py-3 text-sm font-semibold text-[#3e80ff]">
              Hot Summer Tech Sale - Up to 40% Off
            </div>

            <h1 className="text-balance text-[3.35rem] font-black leading-[0.92] tracking-[-0.06em] text-white sm:text-[5rem]">
              Upgrade Your Setup.
              <span className="block text-[#4a86ff]">Feel the Difference</span>
              Today.
            </h1>

            <p className="mt-7 max-w-lg text-xl leading-9 text-white/55">
              Curated laptops, TVs and smartphones with free next-day delivery and 24-month
              warranty trusted by 120K+ buyers.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/login"
                className="inline-flex items-center justify-center rounded-full bg-[#2f76ff] px-9 py-5 text-xl font-bold text-white shadow-[0_18px_44px_rgba(47,118,255,0.33)] transition duration-300 hover:-translate-y-1 hover:bg-[#4385ff]"
              >
                Shop Now →
              </Link>
              <a
                href="#compare"
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-9 py-5 text-xl font-bold text-white/88 transition hover:border-white/40 hover:bg-white/5"
              >
                Compare Products
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-8 gap-y-4 text-lg text-white/48">
              <span className="flex items-center gap-2">
                <span className="text-[#4fd874]">✓</span>Free Shipping
              </span>
              <span className="flex items-center gap-2">
                <span className="text-[#4fd874]">✓</span>30-Day Returns
              </span>
              <span className="flex items-center gap-2">
                <span className="text-[#4fd874]">✓</span>2-Year Warranty
              </span>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={140}>
            <div className="hero-visual group relative mx-auto w-full max-w-[920px] overflow-hidden rounded-[3rem] border border-white/5 bg-[#08090d] p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_35px_120px_rgba(0,0,0,0.5)] sm:p-8">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(51,110,255,0.22),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(58,129,255,0.16),transparent_28%)]" />
              <div className="hero-glow absolute left-[-8%] top-[26%] h-3 w-[118%] bg-[linear-gradient(90deg,transparent,rgba(57,124,255,0.7),transparent)] blur-[5px]" />
              <img
                src={heroImage}
                alt="TechVault hero products"
                className="hero-image relative z-10 aspect-[1.08/1] w-full rounded-[2rem] object-cover object-center"
              />
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <SummerOfferSection />

      <section className="relative overflow-hidden bg-[#f3f2f2] px-5 py-14 text-center text-[#0a0d14] sm:px-8">
        <div className="featured-slope" />
        <RevealOnScroll className="relative z-10">
          <p className="text-sm font-black tracking-[0.32em] text-[#566279]">AS FEATURED IN</p>
          <div className="mx-auto mt-8 flex max-w-4xl flex-wrap items-center justify-center gap-x-14 gap-y-6 text-3xl font-black text-black/15">
            <span>TechCrunch</span>
            <span>The Verge</span>
            <span>WIRED</span>
            <span>CNET</span>
            <span>Tom&apos;s Hardware</span>
          </div>

          <div className="mx-auto mt-10 max-w-3xl border-t border-black/10 pt-10">
            <div className="grid gap-8 sm:grid-cols-4">
              {stats.map((item) => (
                <div key={item.label}>
                  {item.prefix ? <div className="text-xl text-[#ffb400]">{item.prefix}</div> : null}
                  <div className="text-5xl font-black tracking-[-0.06em]">{item.value}</div>
                  <div className="mt-1 text-base text-[#586175]">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </section>

      <section
        id="compare"
        className="relative overflow-hidden border-t border-white/10 bg-[#060709] px-5 py-24 sm:px-8 lg:py-32"
      >
        <div className="absolute left-[10%] top-24 h-2 w-2 rounded-full bg-[#2f76ff]" />
        <div className="absolute right-[10%] top-16 h-2 w-2 rounded-full bg-[#7eb0ff]" />
        <div className="absolute left-1/2 top-44 h-2 w-2 rounded-full bg-[#2f76ff]" />

        <div className="mx-auto max-w-5xl">
          <RevealOnScroll className="text-center">
            <h2 className="text-balance text-4xl font-black tracking-[-0.05em] text-white sm:text-6xl">
              There&apos;s a Better Way to Buy Tech
            </h2>
            <p className="mt-5 text-xl text-white/45">Stop settling for the old way of shopping.</p>
          </RevealOnScroll>

          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            <RevealOnScroll delay={120}>
              <FeatureList title="× THE OLD WAY" accent="text-[#ff465d]" items={oldWay} />
            </RevealOnScroll>
            <RevealOnScroll delay={220}>
              <FeatureList title="✓ THE BETTER WAY" accent="text-[#3f7dff]" items={betterWay} dark />
            </RevealOnScroll>
          </div>

          <RevealOnScroll delay={280} className="mt-10 text-center">
            <Link
              to="/reviews"
              className="inline-flex items-center rounded-full bg-[#2f76ff] px-8 py-4 text-lg font-bold text-white shadow-[0_18px_44px_rgba(47,118,255,0.33)] transition hover:-translate-y-1 hover:bg-[#4385ff]"
            >
              See Customer Reviews →
            </Link>
          </RevealOnScroll>
        </div>
      </section>

      <JokerSection />
    </main>
  )
}
