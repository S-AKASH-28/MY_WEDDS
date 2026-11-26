
import { Link } from 'react-router-dom'

function AdminLogin() {
  const handleLogin = (event) => {
    event.preventDefault()
    alert('Admin authentication will be connected to the backend later.')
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
            placeholder="Enter admin email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            required
          />

          <button type="submit">
            Sign In to Admin Panel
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
