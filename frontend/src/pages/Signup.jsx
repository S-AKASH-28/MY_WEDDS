
import { useState } from 'react'
import { Link } from 'react-router-dom'

function Signup() {
  const [accountType, setAccountType] = useState('client')
  const [teamType, setTeamType] = useState('registered')
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSignup = async (event) => {
    event.preventDefault()
    setMessage('')

    const formData = new FormData(event.currentTarget)

    const name = formData.get('name')
    const email = formData.get('email')
    const password = formData.get('password')
    const confirmPassword = formData.get('confirmPassword')

    if (password !== confirmPassword) {
      setMessage('Passwords do not match')
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch(
        'http://localhost:5000/api/auth/register',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
         body: JSON.stringify({
  name,
  email,
  password,
  role: accountType,
  phone: formData.get('phone'),
  teamName: formData.get('teamName'),
  verificationMethod: accountType === 'team' ? teamType : '',
  registrationType: formData.get('registrationType'),
  registrationNumber: formData.get('registrationNumber'),
  experience: formData.get('experience')
})
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed')
      }

      setMessage('Account created successfully! You can now sign in.')
      event.target.reset()
      setAccountType('client')
      setTeamType('registered')

    } catch (error) {
      setMessage(error.message || 'Registration failed. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="auth-page">

      <Link to="/" className="auth-logo">
        MY <span>WEDDS</span>
      </Link>

      <div className="auth-container signup-container">

        <div className="auth-heading">
          <p className="auth-tag">A NEW BEGINNING</p>
          <h1>Be part of something beautiful.</h1>
          <p>
            Create your MY WEDDS account and make
            every celebration special.
          </p>
        </div>

        {/* Account Type */}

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

        <form className="auth-form" onSubmit={handleSignup}>

          <label>Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter your phone number"
            required
          />

          {/* Event Team Registration */}

          {accountType === 'team' && (
            <>
              <label>Team / Business Name</label>
              <input
                type="text"
                name="teamName"
                placeholder="Enter your team name"
                required
              />

              <label>Verification Method</label>

              <div className="account-options">

                <button
                  type="button"
                  className={teamType === 'registered' ? 'active' : ''}
                  onClick={() => setTeamType('registered')}
                >
                  Registered Business
                </button>

                <button
                  type="button"
                  className={teamType === 'independent' ? 'active' : ''}
                  onClick={() => setTeamType('independent')}
                >
                  Independent Team
                </button>

              </div>

              {teamType === 'registered' ? (
                <>
                  <label>Registration Type (Optional)</label>

                  <select name="registrationType" defaultValue="">
                    <option value="">Select registration type</option>
                    <option value="udyam">Udyam Registration</option>
                    <option value="gst">GST Registration</option>
                    <option value="company">Certificate of Incorporation</option>
                    <option value="other">Other valid registration</option>
                  </select>

                  <label>Registration Number (Optional)</label>
                  <input
                    type="text"
                    name="registrationNumber"
                    placeholder="Enter registration number"
                  />

                  <label>Upload Registration Certificate (Optional)</label>
                  <input
                    type="file"
                    name="registrationCertificate"
                    accept=".pdf,.jpg,.jpeg,.png"
                  />

                  <p className="form-note">
                    You can register without a certificate.
                    However, you may need to submit documents
                    later to receive verified status.
                  </p>
                </>
              ) : (
                <>
                  <label>Years of Experience</label>
                  <input
                    type="number"
                    name="experience"
                    min="0"
                    placeholder="Enter years of experience"
                    required
                  />

                  <label>Previous Event Portfolio (Optional)</label>
                  <input
                    type="file"
                    name="portfolio"
                    accept="image/*,video/*"
                    multiple
                  />

                  <p className="form-note">
                    You can submit your portfolio and supporting
                    verification documents later.
                  </p>
                </>
              )}
            </>
          )}

          {/* Password */}

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Create a password"
            minLength="8"
            required
          />

          {/* Confirm Password */}

          <label>Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm your password"
            minLength="8"
            required
          />

          {message && (
            <p className="form-note" role="status">
              {message}
            </p>
          )}

          <button
            type="submit"
            className="auth-submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Creating Account...' : 'Create Account'}
          </button>

        </form>

        <p className="auth-footer">
          Already have an account?
          {' '}
          <Link to="/login">Sign In</Link>
        </p>

        <p className="auth-bottom">
          Made for moments that matter.
        </p>

      </div>
    </div>
  )
}

export default Signup
