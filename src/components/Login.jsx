import { useState } from 'react'

function Login({ users, onLogin }) {
  const [mode, setMode] = useState('login')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') || '').trim()
    const email = String(form.get('email') || '').trim().toLowerCase()
    const password = String(form.get('password') || '')

    if (mode === 'register') {
      if (users.some((user) => user.email === email)) {
        setError('An account with this email already exists.')
        return
      }
      onLogin({ name: name || email.split('@')[0], email, password }, true)
      return
    }

    const user = users.find((item) => item.email === email && item.password === password)
    if (!user) {
      setError('Email or password is incorrect.')
      return
    }
    onLogin(user, false)
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="brand-mark">T</div>
        <p className="login-kicker">THOUGHTBOX</p>
        <h1>{mode === 'login' ? 'Welcome back' : 'Create account'}</h1>
        <p className="login-subtitle">
          {mode === 'login'
            ? 'Sign in to open your saved notes and bookmarks.'
            : 'Register to start saving ideas on this device.'}
        </p>

        {error && <div className="login-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          {mode === 'register' && (
            <label>
              Name
              <input name="name" placeholder="Your name" required />
            </label>
          )}
          <label>
            Email
            <input name="email" type="email" placeholder="you@example.com" required />
          </label>
          <label>
            Password
            <input name="password" type="password" placeholder="Enter password" minLength="4" required />
          </label>
          <button className="login-button" type="submit">
            {mode === 'login' ? 'Sign in' : 'Create account'}
          </button>
        </form>

        <button className="mode-button" type="button" onClick={() => {
          setError('')
          setMode((current) => current === 'login' ? 'register' : 'login')
        }}>
          {mode === 'login' ? 'New here? Create an account' : 'Already have an account? Sign in'}
        </button>
      </section>
    </main>
  )
}

export default Login
