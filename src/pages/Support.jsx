import { useState } from 'react'
import RevealOnScroll from '../components/RevealOnScroll.jsx'

const faqItems = [
  {
    question: "What if the product doesn't meet my expectations?",
    answer:
      'We offer a 30-day hassle-free return policy. We cover return shipping - just request a label from your dashboard. Full refund within 3 business days, no questions asked.',
  },
  {
    question: 'Are these products genuine and brand-new?',
    answer:
      'Yes. Everything listed on TechVault is sourced from verified distributors and inspected before shipping. Brand-new items stay factory sealed unless clearly marked otherwise.',
  },
  {
    question: 'How fast is shipping, and is it really free?',
    answer:
      'Most orders ship same day if placed before our cutoff. Free next-day delivery is available on eligible products, and standard shipping is free on larger orders.',
  },
  {
    question: 'How do your prices compare to Amazon or Best Buy?',
    answer:
      'We actively monitor competitors and refresh pricing daily. If you find the same in-stock item cheaper elsewhere, contact support and we will review a price-match request.',
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      'We accept Visa, Mastercard, Apple Pay, Google Pay, and selected regional wallets. All transactions are encrypted and handled through secure processors.',
  },
]

const helpCards = [
  {
    title: 'Order Tracking',
    body: 'Check shipment status, delivery window, and courier updates in one place.',
  },
  {
    title: 'Returns & Refunds',
    body: 'Start a return, print labels, and see refund progress without contacting us.',
  },
  {
    title: 'Warranty Help',
    body: 'Submit warranty claims and get guided troubleshooting for supported products.',
  },
]

function FaqItem({ item, open, onToggle }) {
  return (
    <div className="border-b border-black/10 py-6">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-start justify-between gap-4 text-left"
      >
        <span className="text-lg font-bold text-[#0c1222]">{item.question}</span>
        <span className="mt-1 text-xl font-bold text-[#2f76ff]">{open ? '×' : '+'}</span>
      </button>
      {open ? <p className="mt-5 max-w-3xl text-[1.02rem] leading-8 text-[#6f7788]">{item.answer}</p> : null}
    </div>
  )
}

function FieldLabel({ children }) {
  return <label className="mb-2 block text-sm font-bold tracking-[0.02em] text-[#0c1222]">{children}</label>
}

export default function Support() {
  const [openIndex, setOpenIndex] = useState(0)
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    topic: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setFormState((current) => ({ ...current, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
    setFormState({
      name: '',
      email: '',
      topic: '',
      message: '',
    })
  }

  return (
    <main className="bg-[#f5f5f7] text-[#0c1222]">
      <section className="mx-auto max-w-6xl px-5 pb-12 pt-20 sm:px-8 lg:pb-14 lg:pt-24">
        <RevealOnScroll className="text-center">
          <p className="text-sm font-black tracking-[0.34em] text-[#5f6d87]">SUPPORT CENTER</p>
          <h1 className="mt-6 text-balance text-4xl font-black tracking-[-0.05em] sm:text-6xl">
            Frequently Asked Questions
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[#6d7586]">
            Everything you need to know before you buy, plus direct help channels if you still
            want a human answer.
          </p>
        </RevealOnScroll>

        <RevealOnScroll className="mt-16">
          <div className="mx-auto max-w-3xl">
            {faqItems.map((item, index) => (
              <FaqItem
                key={item.question}
                item={item}
                open={openIndex === index}
                onToggle={() => setOpenIndex((current) => (current === index ? -1 : index))}
              />
            ))}
          </div>

          <p className="mt-10 text-center text-[#6f7788]">
            Still have questions? <span className="font-bold text-[#2f76ff]">Contact Support →</span>
          </p>
        </RevealOnScroll>
      </section>

      <section className="bg-[#f5f5f7] pb-20 sm:pb-24">
        <div className="mx-auto grid max-w-5xl gap-6 px-5 sm:px-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
          <RevealOnScroll>
            <div className="rounded-[2rem] bg-[#0c1222] p-8 text-white shadow-[0_30px_60px_rgba(12,18,34,0.18)]">
              <h2 className="text-3xl font-black tracking-[-0.04em]">Talk To Us</h2>
              <p className="mt-4 text-white/62">
                Need order help, a product recommendation, or a price-match review? Send us a
                message and our team will reply quickly.
              </p>

              <div className="mt-8 grid gap-4">
                {helpCards.map((card) => (
                  <div key={card.title} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                    <h3 className="text-lg font-bold">{card.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-white/60">{card.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={120}>
            <form
              onSubmit={handleSubmit}
              className="rounded-[2rem] border border-[#d7dce5] bg-white p-7 shadow-[0_24px_60px_rgba(15,23,42,0.06)] sm:p-8"
            >
              <div>
                <h2 className="text-3xl font-black tracking-[-0.04em] text-[#0c1222]">Send A Message</h2>
                <p className="mt-3 text-[#6f7788]">We usually reply within one business day.</p>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div>
                  <FieldLabel>Your name</FieldLabel>
                  <input
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="h-14 w-full rounded-2xl border border-[#d4d9e1] bg-[#fbfcfe] px-4 text-[#0c1222] outline-none transition placeholder:text-[#98a1b2] focus:border-[#2f76ff] focus:bg-white"
                    required
                  />
                </div>

                <div>
                  <FieldLabel>Email address</FieldLabel>
                  <input
                    name="email"
                    type="email"
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="Email address"
                    className="h-14 w-full rounded-2xl border border-[#d4d9e1] bg-[#fbfcfe] px-4 text-[#0c1222] outline-none transition placeholder:text-[#98a1b2] focus:border-[#2f76ff] focus:bg-white"
                    required
                  />
                </div>

                <div className="sm:col-span-2">
                  <FieldLabel>Topic</FieldLabel>
                  <input
                    name="topic"
                    value={formState.topic}
                    onChange={handleChange}
                    placeholder="Order issue, warranty, price match..."
                    className="h-14 w-full rounded-2xl border border-[#d4d9e1] bg-[#fbfcfe] px-4 text-[#0c1222] outline-none transition placeholder:text-[#98a1b2] focus:border-[#2f76ff] focus:bg-white"
                    required
                  />
                </div>

                <div className="sm:col-span-2">
                  <FieldLabel>Your message</FieldLabel>
                  <textarea
                    name="message"
                    value={formState.message}
                    onChange={handleChange}
                    placeholder="Tell us what you need..."
                    className="min-h-[180px] w-full rounded-2xl border border-[#d4d9e1] bg-[#fbfcfe] px-4 py-4 text-[#0c1222] outline-none transition placeholder:text-[#98a1b2] focus:border-[#2f76ff] focus:bg-white"
                    required
                  />
                </div>
              </div>

              {submitted ? (
                <div className="mt-5 rounded-2xl border border-[#cfe0ff] bg-[#edf4ff] px-4 py-3 text-sm text-[#2f76ff]">
                  Your message is ready. You can connect this form to EmailJS, Firebase, or your backend next.
                </div>
              ) : null}

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-[#6f7788]">Support hours: Sun - Thu, 9 AM to 6 PM.</p>
                <button
                  type="submit"
                  className="rounded-full bg-[#2f76ff] px-7 py-3 text-lg font-bold text-white shadow-[0_18px_40px_rgba(47,118,255,0.28)] transition hover:bg-[#4385ff]"
                >
                  Send Message
                </button>
              </div>
            </form>
          </RevealOnScroll>
        </div>
      </section>
    </main>
  )
}
