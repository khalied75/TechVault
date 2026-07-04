import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
} from 'firebase/auth'
import { appleProvider, auth, googleProvider } from '../firebase/firebase.js'

export default function Login() {
  const navigate = useNavigate()
  const [mode, setMode] = useState('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setMessage('')
    setLoading(true)

    try {
      if (mode === 'signin') {
        await signInWithEmailAndPassword(auth, email, password)
        setMessage('Signed in successfully.')
      } else {
        await createUserWithEmailAndPassword(auth, email, password)
        setMessage('Account created successfully.')
      }

      window.setTimeout(() => navigate('/'), 500)
    } catch (firebaseError) {
      setError(firebaseError.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleProviderSignIn(provider) {
    setError('')
    setMessage('')
    setLoading(true)

    try {
      await signInWithPopup(auth, provider)
      setMessage('Signed in successfully.')
      window.setTimeout(() => navigate('/'), 500)
    } catch (firebaseError) {
      setError(firebaseError.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleResetPassword() {
    if (!email) {
      setError('Enter your email first so we can send the reset link.')
      return
    }

    setError('')
    setMessage('')
    setLoading(true)

    try {
      await sendPasswordResetEmail(auth, email)
      setMessage('Password reset email sent.')
    } catch (firebaseError) {
      setError(firebaseError.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex min-h-[calc(100vh-6rem)] items-center justify-center px-5 py-16 sm:px-8">
      <div className="w-full max-w-xl rounded-[2rem] border border-white/10 bg-[#080808] p-7 shadow-[0_25px_80px_rgba(0,0,0,0.5)] sm:p-10">
        <Link to="/" className="text-base text-white/45 transition hover:text-white/85">
          ← Back to Shop
        </Link>

        <div className="mt-8 text-center">
          <div className="mb-3 inline-flex items-center gap-3">
            <span className="text-2xl text-[#ff9d47]">⚡</span>
            <h1 className="text-4xl font-black tracking-[-0.05em] text-white">TechVault</h1>
          </div>
          <p className="text-lg text-white/45">Sign in to access your digital locker.</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-10 space-y-7">
          <div>
            <label htmlFor="email" className="block text-sm font-black tracking-[0.18em] text-[#d7a16f]">
              EMAIL ADDRESS
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              className="mt-3 h-16 w-full rounded-2xl border border-white/10 bg-[#141418] px-5 text-lg text-white outline-none transition focus:border-[#2f76ff]"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-black tracking-[0.18em] text-[#d7a16f]">
              PASSWORD
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="••••••••"
              className="mt-3 h-16 w-full rounded-2xl border border-white/10 bg-[#141418] px-5 text-lg text-white outline-none transition focus:border-[#2f76ff]"
              required
            />
          </div>

          <div className="flex flex-col gap-4 text-base text-white/65 sm:flex-row sm:items-center sm:justify-between">
            <label className="inline-flex items-center gap-3">
              <input
                type="checkbox"
                checked={remember}
                onChange={(event) => setRemember(event.target.checked)}
                className="h-4 w-4 accent-[#2f76ff]"
              />
              Remember me
            </label>
            <button
              type="button"
              onClick={handleResetPassword}
              className="text-[#2f76ff] transition hover:text-[#5f98ff]"
            >
              Forgot Password?
            </button>
          </div>

          {(message || error) && (
            <div
              className={`rounded-2xl border px-4 py-3 text-sm ${error ? 'border-[#632534] bg-[#251016] text-[#ff9ead]' : 'border-[#1f3d75] bg-[#0f1930] text-[#8eb6ff]'}`}
            >
              {error || message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#2f76ff] px-6 py-4 text-xl font-bold text-white shadow-[0_18px_44px_rgba(47,118,255,0.33)] transition hover:bg-[#4385ff] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? 'Please wait...' : mode === 'signin' ? 'Sign In' : 'Create Account'}
          </button>

          <button
            type="button"
            disabled={loading}
            onClick={() => setMode((value) => (value === 'signin' ? 'signup' : 'signin'))}
            className="w-full rounded-full border border-[#1457c7] px-6 py-4 text-xl font-bold text-[#2f76ff] transition hover:bg-[#0c1428] disabled:opacity-70"
          >
            {mode === 'signin' ? 'Create Account' : 'Use Existing Account'}
          </button>
        </form>

        <div className="my-10 flex items-center gap-4 text-sm font-medium uppercase tracking-[0.22em] text-white/35">
          <span className="h-px flex-1 bg-white/10" />
          <span>Or continue with</span>
          <span className="h-px flex-1 bg-white/10" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => handleProviderSignIn(googleProvider)}
            className="rounded-2xl border border-white/10 bg-[#15161b] px-5 py-4 text-lg font-bold text-white transition hover:border-[#2f76ff]/50"
          >
            Google
          </button>
          <button
            type="button"
            onClick={() => handleProviderSignIn(appleProvider)}
            className="rounded-2xl border border-white/10 bg-[#15161b] px-5 py-4 text-lg font-bold text-white transition hover:border-[#2f76ff]/50"
          >
            Apple
          </button>
        </div>

        <p className="mt-10 text-center text-lg leading-8 text-white/42">
          {mode === 'signin'
            ? 'Need a new account? Use Create Account above.'
            : 'Already created an account? Switch back and sign in above.'}
        </p>
      </div>
    </main>
  )
}
