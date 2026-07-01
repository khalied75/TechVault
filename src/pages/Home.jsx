import { Link } from 'react-router'
import RevealOnScroll from '../components/RevealOnScroll.jsx'
import heroImage from '../assets/bgimagehome.png'

const stats = [
  { value: '120K+', label: 'Happy Customers' },
  { value: '4.8', label: 'Trustpilot Rating', prefix: '*****' },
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

export default function Home() {
  return (
    <main className="overflow-hidden">
      <section className="hero-shell mx-auto max-w-7xl px-5 pb-16 pt-5 sm:px-8 lg:px-10 lg:pb-24 lg:pt-8">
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
              Curated laptops, TVs and smartphones with free next-day delivery and
              24-month warranty trusted by 120K+ buyers.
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
              to="/login"
              className="inline-flex items-center rounded-full bg-[#2f76ff] px-8 py-4 text-lg font-bold text-white shadow-[0_18px_44px_rgba(47,118,255,0.33)] transition hover:-translate-y-1 hover:bg-[#4385ff]"
            >
              See How We&apos;re Different →
            </Link>
          </RevealOnScroll>
        </div>
      </section>
    </main>
  )
}
