
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { apiRequest } from '../utils/api'

function AdminLogin() {
  const navigate = useNavigate()

  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleLogin = async (event) => {
    event.preventDefault()
    setMessage('')
    setIsSubmitting(true)

    const formData = new FormData(event.currentTarget)

    try {
      const data = await apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify({
          email: formData.get('email'),
          password: formData.get('password')
        })
      })

      if (data.user.role !== 'admin') {
        setMessage('Access denied. This account is not an administrator.')
        return
      }

      localStorage.setItem('myWeddsToken', data.token)
      localStorage.setItem('myWeddsUser', JSON.stringify(data.user))

      navigate('/admin/dashboard')

    } catch (error) {
      setMessage(error.message || 'Admin login failed.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="admin-login-page">

      <Link to="/" className="admin-logo">
        MY <span>WEDDS</span>
      </Link>

      <div className="admin-login-card">

        <div className="admin-login-heading">
          <p className="admin-tag">ADMINISTRATION</p>

          <h1>Welcome back.</h1>

          <p>
            Sign in to manage and oversee the MY WEDDS platform.
          </p>
        </div>

        <form className="admin-login-form" onSubmit={handleLogin}>

          <label>Admin Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter admin email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            required
          />

          {message && (
            <p className="form-note" role="alert">
              {message}
            </p>
          )}

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Signing In...' : 'Sign In to Admin Panel'}
          </button>

        </form>

        <p className="admin-login-note">
          Restricted access. Authorised administrators only.
        </p>

        <Link to="/" className="admin-back-link">
          Back to MY WEDDS
        </Link>

      </div>
    </div>
  )
}

export default AdminLogin
