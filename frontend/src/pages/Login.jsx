
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

function Login() {

  const [accountType, setAccountType] = useState('client')
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const navigate = useNavigate()

  const handleLogin = async (event) => {
    event.preventDefault()
    setMessage('')

    const formData = new FormData(event.currentTarget)

    const email = formData.get('email')
    const password = formData.get('password')

    setIsSubmitting(true)

    try {
      const response = await fetch(
        'http://localhost:5000/api/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            email,
            password
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Login failed')
      }

      // Check selected account type
      if (data.user.role !== accountType) {
        throw new Error(
          `This account is registered as an ${data.user.role} account. Please select the correct account type.`
        )
      }

      // Save login information
      localStorage.setItem('myWeddsToken', data.token)
      localStorage.setItem('myWeddsUser', JSON.stringify(data.user))

      // Redirect to the correct dashboard
      if (data.user.role === 'client') {
        navigate('/client-dashboard')
      } else if (data.user.role === 'team') {
        navigate('/team-dashboard')
      }

    } catch (error) {
      setMessage(error.message || 'Login failed. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="auth-page">

      <Link to="/" className="auth-logo">
        MY <span>WEDDS</span>
      </Link>

      <div className="auth-container">

        <div className="auth-heading">
          <p className="auth-tag">WELCOME BACK</p>
          <h1>Lovely to see you again.</h1>
          <p>
            Sign in to continue planning your special moments
            with MY WEDDS.
          </p>
        </div>

        <div className="account-options">

          <button
            type="button"
            className={accountType === 'client' ? 'active' : ''}
            onClick={() => setAccountType('client')}
          >
            Client
          </button>

          <button
            type="button"
            className={accountType === 'team' ? 'active' : ''}
            onClick={() => setAccountType('team')}
          >
            Event Team
          </button>

        </div>

        <form className="auth-form" onSubmit={handleLogin}>

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            required
          />

          <div className="forgot-password">
            <a href="#">Forgot Password?</a>
          </div>

          {message && (
            <p className="form-note" role="alert">
              {message}
            </p>
          )}

          <button
            type="submit"
            className="auth-submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Signing In...' : 'Sign In'}
          </button>

        </form>

        <p className="auth-footer">
          New to MY WEDDS?
          {' '}
          <Link to="/signup">Create an account</Link>
        </p>

        <p className="auth-bottom">
          Made for moments that matter.
        </p>

      </div>

    </div>
  )
}

export default Login
