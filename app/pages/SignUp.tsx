import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export function SignUp() {
  const { user, enabled, signUp } = useAuth()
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
      await signUp(email, password)
      navigate('/')
    } catch {
      setError(
        'Could not create the account. Check the email and try a different password.',
      )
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
        <h1>Make it yours.</h1>
        <p>Create an account to save your place.</p>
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
                autoComplete="new-password"
                minLength={8}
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
              {busy ? 'Creating account…' : 'Create account'}
            </button>
          </form>
        ) : (
          <p className="state-message">
            Account creation is unavailable in this portfolio demo. Browse the
            collection while Firebase is not configured.
          </p>
        )}
        <p className="auth-switch">
          Already have an account? <Link to="/SignIn">Sign in</Link>
        </p>
      </div>
    </main>
  )
}
