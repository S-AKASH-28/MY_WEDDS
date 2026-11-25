
import { useState } from 'react'
import { Link } from 'react-router-dom'

function Signup() {

  const [accountType, setAccountType] = useState('client')
  const [teamType, setTeamType] = useState('registered')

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

        <form className="auth-form">

          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            placeholder="Enter your phone number"
            required
          />

          {/* Event Team Registration */}

          {accountType === 'team' && (
            <>
              <label>Team / Business Name</label>
              <input
                type="text"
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
                  <label>Registration Type</label>

                  <select required defaultValue="">
                    <option value="" disabled>
                      Select registration type
                    </option>
                    <option value="udyam">Udyam Registration</option>
                    <option value="gst">GST Registration</option>
                    <option value="company">
                      Certificate of Incorporation
                    </option>
                    <option value="other">
                      Other valid registration
                    </option>
                  </select>

                  <label>Registration Number</label>
                  <input
                    type="text"
                    placeholder="Enter registration number"
                    required
                  />

                  <label>Upload Registration Certificate</label>
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    required
                  />
                </>
              ) : (
                <>
                  <label>Years of Experience</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="Enter years of experience"
                    required
                  />

                  <label>Previous Event Portfolio</label>
                  <input
                    type="file"
                    accept="image/*,video/*"
                    multiple
                    required
                  />

                  <p className="form-note">
                    You will also need to submit owner identity
                    and supporting evidence for admin verification.
                  </p>
                </>
              )}
            </>
          )}

          <label>Password</label>
          <input
            type="password"
            placeholder="Create a password"
            required
          />

          <label>Confirm Password</label>
          <input
            type="password"
            placeholder="Confirm your password"
            required
          />

          <button type="submit" className="auth-submit">
            Create Account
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
