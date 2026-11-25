
import { Link } from 'react-router-dom'
import { useState } from 'react'

function Login() {

  const [accountType, setAccountType] = useState('client')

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

        <form className="auth-form">

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            required
          />

          <div className="forgot-password">
            <a href="#">Forgot Password?</a>
          </div>

          <button type="submit" className="auth-submit">
            Sign In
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
