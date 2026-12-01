import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export function SignIn() {
  const { user, enabled, signIn } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  if (user) return <Navigate to="/" replace />

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setBusy(true)
    try {
      await signIn(email, password)
      navigate('/')
    } catch {
      setError('Sign-in failed. Check your email and password and try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-visual">
        <img
          src={`${import.meta.env.BASE_URL}assets/handsPetal.jpg`}
          alt="Skincare editorial photograph"
        />
      </div>
      <div className="auth-panel">
        <p className="breadcrumb">
          <Link to="/">Home</Link> / Account
        </p>
        <h1>Welcome back.</h1>
        <p>Sign in to pick up where you left off.</p>
        {enabled ? (
          <form onSubmit={submit}>
            <label>
              Email
              <input
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </label>
            <label>
              Password
              <input
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </label>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            <button className="button button-dark" disabled={busy}>
              {busy ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
        ) : (
          <p className="state-message">
            Account sign-in is unavailable in this portfolio demo. Browse the
            collection while Firebase is not configured.
          </p>
        )}
        <p className="auth-switch">
          New here? <Link to="/SignUp">Create an account</Link>
        </p>
      </div>
    </main>
  )
}
