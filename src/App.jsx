import { useState, useEffect } from 'react'

const COUNTRY_CODES = [
  { label: 'PH +63', code: '+63', name: 'Philippines' },
  { label: 'US +1', code: '+1', name: 'United States' },
  { label: 'UK +44', code: '+44', name: 'United Kingdom' },
  { label: 'JP +81', code: '+81', name: 'Japan' },
  { label: 'KR +82', code: '+82', name: 'South Korea' },
  { label: 'CN +86', code: '+86', name: 'China' },
  { label: 'IN +91', code: '+91', name: 'India' },
  { label: 'AU +61', code: '+61', name: 'Australia' },
  { label: 'CA +1', code: '+1', name: 'Canada' },
  { label: 'DE +49', code: '+49', name: 'Germany' },
]

const LANGUAGES = ['English (US)', 'Español', 'Français', 'Deutsch', '日本語', '한국어', '中文']

export default function App() {
  const [view, setView] = useState('login') // 'login' | 'signup' | 'success'
  const [mode, setMode] = useState('phone-code') // 'phone-code' | 'phone-password' | 'email'
  const [phone, setPhone] = useState('')
  const [code, setCode] = useState('')
  const [password, setPassword] = useState('')
  const [emailOrUser, setEmailOrUser] = useState('')
  const [country, setCountry] = useState(COUNTRY_CODES[0])
  const [showCountry, setShowCountry] = useState(false)
  const [countdown, setCountdown] = useState(0)
  const [showLang, setShowLang] = useState(false)
  const [language, setLanguage] = useState('English (US)')
  const [loggedInUser, setLoggedInUser] = useState('')

  // Countdown timer for "Send code"
  useEffect(() => {
    if (countdown <= 0) return
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000)
    return () => clearTimeout(t)
  }, [countdown])

  const handleSendCode = () => {
    if (!phone) {
      alert('Please enter your phone number first.')
      return
    }
    if (countdown > 0) return
    setCountdown(60)
    alert(`Verification code sent to ${country.code} ${phone}\n(Demo: use any 6 digits)`)
  }

  const canLogin = (() => {
    if (mode === 'phone-code') return phone.length > 0 && code.length === 6
    if (mode === 'phone-password') return phone.length > 0 && password.length >= 6
    if (mode === 'email') return emailOrUser.length > 0 && password.length >= 6
    return false
  })()

  const handleLogin = () => {
    if (!canLogin) return
    const user =
      mode === 'email' ? emailOrUser : `${country.code} ${phone}`
    setLoggedInUser(user)
    setView('success')
  }

  const handleLogout = () => {
    setView('login')
    setMode('phone-code')
    setPhone('')
    setCode('')
    setPassword('')
    setEmailOrUser('')
    setLoggedInUser('')
  }

  const handleGoBack = () => {
    if (mode !== 'phone-code') {
      setMode('phone-code')
    } else {
      alert('You are already on the main login page.')
    }
  }

  // Success screen
  if (view === 'success') {
    return (
      <div className="tiktok-page">
        <header className="tt-header">
          <div className="tt-logo">
            <Logo />
            <span className="tt-logo-text">TikTok</span>
          </div>
        </header>
        <main className="tt-main">
          <div className="tt-form">
            <h1 className="tt-title">Welcome!</h1>
            <p style={{ textAlign: 'center', marginBottom: 24 }}>
              Logged in as <strong>{loggedInUser}</strong>
            </p>
            <button className="tt-login-btn" onClick={handleLogout} style={{ background: '#fe2c55', color: '#fff', cursor: 'pointer' }}>
              Log out
            </button>
          </div>
        </main>
      </div>
    )
  }

  // Sign-up screen
  if (view === 'signup') {
    return (
      <SignupView
        onBack={() => setView('login')}
        onSignup={(user) => {
          setLoggedInUser(user)
          setView('success')
        }}
      />
    )
  }

  return (
    <div className="tiktok-page">
      <header className="tt-header">
        <div className="tt-logo">
          <Logo />
          <span className="tt-logo-text">TikTok</span>
        </div>
        <a
          href="#"
          className="tt-help"
          onClick={(e) => {
            e.preventDefault()
            alert('Help Center: Visit https://support.tiktok.com')
          }}
        >
          <span className="tt-help-icon">?</span> Feedback and help
        </a>
      </header>

      <main className="tt-main">
        <div className="tt-form">
          <h1 className="tt-title">Log in</h1>

          {/* Tab row */}
          <div className="tt-tab-row">
            <span className="tt-tab-label">
              {mode === 'email' ? 'Email / Username' : 'Phone'}
            </span>
            <a
              href="#"
              className="tt-link"
              onClick={(e) => {
                e.preventDefault()
                setMode(mode === 'email' ? 'phone-code' : 'email')
              }}
            >
              {mode === 'email'
                ? 'Log in with phone'
                : 'Log in with email or username'}
            </a>
          </div>

          {/* Phone + code mode */}
          {mode === 'phone-code' && (
            <>
              <div className="tt-phone-row">
                <button
                  type="button"
                  className="tt-country"
                  onClick={() => setShowCountry(!showCountry)}
                >
                  {country.label} <span className="tt-caret">▾</span>
                </button>
                <input
                  type="tel"
                  className="tt-input"
                  placeholder="Phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                />
              </div>

              {showCountry && (
                <div className="tt-country-list">
                  {COUNTRY_CODES.map((c) => (
                    <div
                      key={c.label}
                      className="tt-country-item"
                      onClick={() => {
                        setCountry(c)
                        setShowCountry(false)
                      }}
                    >
                      <span>{c.name}</span>
                      <span className="tt-country-code">{c.code}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="tt-code-row">
                <input
                  type="text"
                  className="tt-input tt-code-input"
                  placeholder="Enter 6-digit code"
                  value={code}
                  onChange={(e) =>
                    setCode(e.target.value.replace(/\D/g, '').slice(0, 6))
                  }
                  maxLength={6}
                />
                <button
                  type="button"
                  className="tt-send-code"
                  onClick={handleSendCode}
                  disabled={countdown > 0}
                  style={countdown > 0 ? { color: '#555', cursor: 'not-allowed' } : {}}
                >
                  {countdown > 0 ? `Resend (${countdown}s)` : 'Send code'}
                </button>
              </div>

              <a
                href="#"
                className="tt-link tt-link-block"
                onClick={(e) => {
                  e.preventDefault()
                  setMode('phone-password')
                }}
              >
                Log in with password
              </a>
            </>
          )}

          {/* Phone + password mode */}
          {mode === 'phone-password' && (
            <>
              <div className="tt-phone-row">
                <button
                  type="button"
                  className="tt-country"
                  onClick={() => setShowCountry(!showCountry)}
                >
                  {country.label} <span className="tt-caret">▾</span>
                </button>
                <input
                  type="tel"
                  className="tt-input"
                  placeholder="Phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                />
              </div>

              {showCountry && (
                <div className="tt-country-list">
                  {COUNTRY_CODES.map((c) => (
                    <div
                      key={c.label}
                      className="tt-country-item"
                      onClick={() => {
                        setCountry(c)
                        setShowCountry(false)
                      }}
                    >
                      <span>{c.name}</span>
                      <span className="tt-country-code">{c.code}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="tt-code-row">
                <input
                  type="password"
                  className="tt-input"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <a
                href="#"
                className="tt-link tt-link-block"
                onClick={(e) => {
                  e.preventDefault()
                  setMode('phone-code')
                }}
              >
                Log in with verification code
              </a>
            </>
          )}

          {/* Email/username mode */}
          {mode === 'email' && (
            <>
              <div className="tt-code-row">
                <input
                  type="text"
                  className="tt-input"
                  placeholder="Email or username"
                  value={emailOrUser}
                  onChange={(e) => setEmailOrUser(e.target.value)}
                />
              </div>

              <div className="tt-code-row">
                <input
                  type="password"
                  className="tt-input"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <a
                href="#"
                className="tt-link tt-link-block"
                onClick={(e) => {
                  e.preventDefault()
                  alert('Password reset link sent (demo).')
                }}
              >
                Forgot password?
              </a>
            </>
          )}

          <button
            type="button"
            className="tt-login-btn"
            disabled={!canLogin}
            onClick={handleLogin}
          >
            Log in
          </button>

          <a
            href="#"
            className="tt-go-back"
            onClick={(e) => {
              e.preventDefault()
              handleGoBack()
            }}
          >
            ‹ Go back
          </a>
        </div>
      </main>

      <footer className="tt-footer">
        <p className="tt-signup-row">
          Don't have an account?{' '}
          <a
            href="#"
            className="tt-signup-link"
            onClick={(e) => {
              e.preventDefault()
              setView('signup')
            }}
          >
            Sign up
          </a>
        </p>
        <div className="tt-footer-bottom">
          <div style={{ position: 'relative' }}>
            <button className="tt-lang" onClick={() => setShowLang(!showLang)}>
              {language} ▾
            </button>
            {showLang && (
              <div className="tt-lang-list">
                {LANGUAGES.map((l) => (
                  <div
                    key={l}
                    className="tt-country-item"
                    onClick={() => {
                      setLanguage(l)
                      setShowLang(false)
                    }}
                  >
                    {l}
                  </div>
                ))}
              </div>
            )}
          </div>
          <span className="tt-copyright">© 2026 TikTok</span>
        </div>
      </footer>
    </div>
  )
}

function SignupView({ onBack, onSignup }) {
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const valid = email.includes('@') && pw.length >= 6

  return (
    <div className="tiktok-page">
      <header className="tt-header">
        <div className="tt-logo">
          <Logo />
          <span className="tt-logo-text">TikTok</span>
        </div>
      </header>
      <main className="tt-main">
        <div className="tt-form">
          <h1 className="tt-title">Sign up</h1>
          <div className="tt-code-row">
            <input
              type="email"
              className="tt-input"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="tt-code-row">
            <input
              type="password"
              className="tt-input"
              placeholder="Password (min 6 chars)"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
            />
          </div>
          <button
            className="tt-login-btn"
            disabled={!valid}
            onClick={() => onSignup(email)}
          >
            Create account
          </button>
          <a
            href="#"
            className="tt-go-back"
            onClick={(e) => {
              e.preventDefault()
              onBack()
            }}
          >
            ‹ Back to log in
          </a>
        </div>
      </main>
    </div>
  )
}

function Logo() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <path
        d="M22.5 4h-4v17.5a3.5 3.5 0 11-3.5-3.5v-4a7.5 7.5 0 107.5 7.5V11.2a8.5 8.5 0 005 1.6V8.8A4.8 4.8 0 0122.5 4z"
        fill="#fff"
      />
    </svg>
  )
}
