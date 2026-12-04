
import { useEffect, useState } from 'react'
import { apiRequest } from '../utils/api'

function TeamVerification() {
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [selectedTeam, setSelectedTeam] = useState(null)
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [isUpdating, setIsUpdating] = useState(false)

  const fetchTeams = async () => {
    try {
      setLoading(true)
      setError('')

      const data = await apiRequest('/admin/teams')
      setApplications(data)
    } catch (error) {
      setError(error.message || 'Failed to load team applications')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTeams()
  }, [])

  const displayStatus = status => {
    const statuses = {
      pending: 'Pending',
      verified: 'Verified',
      rejected: 'Rejected',
      'more-info-required': 'More Info Required'
    }

    return statuses[status] || 'Pending'
  }

  const updateStatus = async (id, status) => {
    try {
      setIsUpdating(true)
      setError('')

      const statusValues = {
        Verified: 'verified',
        Rejected: 'rejected',
        'More Info Required': 'more-info-required'
      }

      const data = await apiRequest(
        `/admin/teams/${id}/verification`,
        {
          method: 'PATCH',
          body: JSON.stringify({
            status: statusValues[status]
          })
        }
      )

      setApplications(previous =>
        previous.map(team =>
          team._id === id ? data.team : team
        )
      )

      setSelectedTeam(data.team)
    } catch (error) {
      setError(error.message || 'Failed to update verification status')
    } finally {
      setIsUpdating(false)
    }
  }

  const filteredApplications = applications.filter(application => {
    const status = displayStatus(application.verificationStatus)

    const matchesFilter =
      filter === 'All' || status === filter

    const matchesSearch =
      (application.teamName || application.name || '')
        .toLowerCase()
        .includes(search.toLowerCase())

    return matchesFilter && matchesSearch
  })

  const countStatus = status =>
    applications.filter(
      application =>
        displayStatus(application.verificationStatus) === status
    ).length

  const formatDate = date => {
    if (!date) return 'Not available'

    return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
  }

  const registrationMethod = method => {
    if (method === 'registered') return 'Registered Business'
    if (method === 'independent') return 'Independent Team'
    return 'Not provided'
  }

  const registrationType = type => {
    const types = {
      udyam: 'Udyam Registration',
      gst: 'GST Registration',
      company: 'Certificate of Incorporation',
      other: 'Other valid registration'
    }

    return types[type] || 'Not provided'
  }

  return (
    <div className="verification-page">

      <div className="verification-header">
        <p className="admin-breadcrumb">MY WEDDS / TEAM VERIFICATION</p>
        <h1>Team Verification</h1>
        <p>Review and manage event team applications.</p>
      </div>

      {/* Statistics */}

      <div className="verification-stats">

        <div className="verification-stat">
          <p>Total Applications</p>
          <h2>{applications.length}</h2>
        </div>

        <div className="verification-stat">
          <p>Pending</p>
          <h2>{countStatus('Pending')}</h2>
        </div>

        <div className="verification-stat">
          <p>Verified</p>
          <h2>{countStatus('Verified')}</h2>
        </div>

        <div className="verification-stat">
          <p>Rejected</p>
          <h2>{countStatus('Rejected')}</h2>
        </div>

      </div>

      {/* Application List */}

      <section className="verification-content">

        <div className="verification-title">
          <h2>Team Applications</h2>
          <p>Review the information submitted by event teams.</p>
        </div>

        {error && (
          <p className="form-note" role="alert">{error}</p>
        )}

        <div className="verification-controls">

          <input
            type="text"
            placeholder="Search team name..."
            value={search}
            onChange={event => setSearch(event.target.value)}
          />

          <select
            value={filter}
            onChange={event => setFilter(event.target.value)}
          >
            <option value="All">All Applications</option>
            <option value="Pending">Pending</option>
            <option value="Verified">Verified</option>
            <option value="Rejected">Rejected</option>
            <option value="More Info Required">More Info Required</option>
          </select>

        </div>

        <div className="verification-table-wrapper">

          <table className="verification-table">

            <thead>
              <tr>
                <th>TEAM NAME</th>
                <th>REGISTRATION TYPE</th>
                <th>SUBMITTED DATE</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>

              {loading ? (
                <tr>
                  <td colSpan="5" className="empty-result">
                    Loading team applications...
                  </td>
                </tr>
              ) : (
                filteredApplications.map(application => {
                  const status = displayStatus(application.verificationStatus)

                  return (
                    <tr key={application._id}>
                      <td>
                        <strong>{application.teamName || application.name}</strong>
                      </td>

                      <td>
                        {registrationMethod(application.verificationMethod)}
                      </td>

                      <td>{formatDate(application.createdAt)}</td>

                      <td>
                        <span className={`verification-status ${status.toLowerCase().replaceAll(' ', '-')}`}>
                          {status}
                        </span>
                      </td>

                      <td>
                        <button
                          className="review-button"
                          onClick={() => setSelectedTeam(application)}
                        >
                          Review
                        </button>
                      </td>
                    </tr>
                  )
                })
              )}

              {!loading && filteredApplications.length === 0 && (
                <tr>
                  <td colSpan="5" className="empty-result">
                    No applications found.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </section>

      {/* Application Review Modal */}

      {selectedTeam && (

        <div className="review-overlay">

          <div className="review-modal">

            <div className="review-modal-header">
              <div>
                <p className="admin-tag">APPLICATION REVIEW</p>
                <h2>{selectedTeam.teamName || selectedTeam.name}</h2>
                <p>Application ID: MWD-{selectedTeam._id}</p>
              </div>

              <button
                className="review-close"
                onClick={() => setSelectedTeam(null)}
              >
                ×
              </button>
            </div>

            <div className="review-details">

              <h3>Team Information</h3>

              <div className="review-info-grid">
                <div>
                  <label>Team Name</label>
                  <p>{selectedTeam.teamName || 'Not provided'}</p>
                </div>

                <div>
                  <label>Owner Name</label>
                  <p>{selectedTeam.name}</p>
                </div>

                <div>
                  <label>Email Address</label>
                  <p>{selectedTeam.email}</p>
                </div>

                <div>
                  <label>Phone Number</label>
                  <p>{selectedTeam.phone || 'Not provided'}</p>
                </div>
              </div>

              <h3>Registration Details</h3>

              <div className="review-info-grid">
                <div>
                  <label>Registration Method</label>
                  <p>{registrationMethod(selectedTeam.verificationMethod)}</p>
                </div>

                <div>
                  <label>Registration Type</label>
                  <p>{registrationType(selectedTeam.registrationType)}</p>
                </div>

                <div>
                  <label>Registration Number</label>
                  <p>{selectedTeam.registrationNumber || 'Not provided'}</p>
                </div>

                <div>
                  <label>Experience</label>
                  <p>{selectedTeam.experience ?? 0} years</p>
                </div>
              </div>

              <h3>Portfolio Information</h3>
              <p className="review-portfolio">
                Portfolio has not been uploaded yet.
              </p>

              <h3>Submitted Documents</h3>

              <div className="review-documents">
                <div className="review-document">
                  <span>Documents</span>
                  <span className="document-note">
                    No documents uploaded yet
                  </span>
                </div>
              </div>

              <p className="review-warning">
                Verify the submitted information and supporting evidence
                before making a decision.
              </p>

            </div>

            <div className="review-actions">

              <button
                className="request-info-button"
                disabled={isUpdating}
                onClick={() => updateStatus(selectedTeam._id, 'More Info Required')}
              >
                Request More Info
              </button>

              <button
                className="reject-button"
                disabled={isUpdating}
                onClick={() => updateStatus(selectedTeam._id, 'Rejected')}
              >
                Reject
              </button>

              <button
                className="approve-button"
                disabled={isUpdating}
                onClick={() => updateStatus(selectedTeam._id, 'Verified')}
              >
                {isUpdating ? 'Updating...' : 'Approve Team'}
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  )
}

export default TeamVerification
