
import { useState } from 'react'

function TeamVerification() {

  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [selectedTeam, setSelectedTeam] = useState(null)

  const [applications, setApplications] = useState([
    {
      id: 1,
      name: 'Rose Events',
      owner: 'Ananya Thomas',
      email: 'rose@example.com',
      phone: '+91 9876543210',
      type: 'Registered Business',
      registrationType: 'GST',
      registrationNumber: 'GST123456789',
      experience: '5 years',
      portfolio: 'Wedding decoration, photography and event planning',
      date: '26 Nov 2026',
      status: 'Pending',
      documents: ['GST Registration Certificate', 'Business Portfolio']
    },
    {
      id: 2,
      name: 'Dream Weddings',
      owner: 'Rahul Kumar',
      email: 'dream@example.com',
      phone: '+91 9876543211',
      type: 'Independent Team',
      registrationType: 'Independent Team',
      registrationNumber: 'Not applicable',
      experience: '3 years',
      portfolio: 'Wedding photography and event decoration',
      date: '25 Nov 2026',
      status: 'Pending',
      documents: ['Owner Identity Proof', 'Event Portfolio']
    },
    {
      id: 3,
      name: 'Golden Moments',
      owner: 'Meera Joseph',
      email: 'golden@example.com',
      phone: '+91 9876543212',
      type: 'Registered Business',
      registrationType: 'Udyam',
      registrationNumber: 'UDYAM123456',
      experience: '7 years',
      portfolio: 'Complete wedding event management',
      date: '24 Nov 2026',
      status: 'Verified',
      documents: ['Udyam Certificate', 'Business Portfolio']
    },
    {
      id: 4,
      name: 'Blissful Celebrations',
      owner: 'Arun Raj',
      email: 'bliss@example.com',
      phone: '+91 9876543213',
      type: 'Independent Team',
      registrationType: 'Independent Team',
      registrationNumber: 'Not applicable',
      experience: '2 years',
      portfolio: 'Small wedding and birthday events',
      date: '22 Nov 2026',
      status: 'Rejected',
      documents: ['Identity Proof', 'Event Portfolio']
    }
  ])

  const updateStatus = (id, status) => {
    setApplications(previous =>
      previous.map(application =>
        application.id === id
          ? { ...application, status }
          : application
      )
    )

    setSelectedTeam(null)
  }

  const filteredApplications = applications.filter(application => {
    const matchesFilter =
      filter === 'All' || application.status === filter

    const matchesSearch =
      application.name.toLowerCase().includes(search.toLowerCase())

    return matchesFilter && matchesSearch
  })

  const countStatus = status =>
    applications.filter(application => application.status === status).length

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

              {filteredApplications.map(application => (

                <tr key={application.id}>
                  <td><strong>{application.name}</strong></td>
                  <td>{application.type}</td>
                  <td>{application.date}</td>

                  <td>
                    <span className={`verification-status ${application.status.toLowerCase().replaceAll(' ', '-')}`}>
                      {application.status}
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

              ))}

              {filteredApplications.length === 0 && (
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
                <h2>{selectedTeam.name}</h2>
                <p>Application ID: MWD-{selectedTeam.id}001</p>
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
                  <p>{selectedTeam.name}</p>
                </div>

                <div>
                  <label>Owner Name</label>
                  <p>{selectedTeam.owner}</p>
                </div>

                <div>
                  <label>Email Address</label>
                  <p>{selectedTeam.email}</p>
                </div>

                <div>
                  <label>Phone Number</label>
                  <p>{selectedTeam.phone}</p>
                </div>
              </div>

              <h3>Registration Details</h3>

              <div className="review-info-grid">
                <div>
                  <label>Registration Method</label>
                  <p>{selectedTeam.type}</p>
                </div>

                <div>
                  <label>Registration Type</label>
                  <p>{selectedTeam.registrationType}</p>
                </div>

                <div>
                  <label>Registration Number</label>
                  <p>{selectedTeam.registrationNumber}</p>
                </div>

                <div>
                  <label>Experience</label>
                  <p>{selectedTeam.experience}</p>
                </div>
              </div>

              <h3>Portfolio Information</h3>
              <p className="review-portfolio">
                {selectedTeam.portfolio}
              </p>

              <h3>Submitted Documents</h3>

              <div className="review-documents">
                {selectedTeam.documents.map((document, index) => (
                  <div key={index} className="review-document">
                    <span>📄 {document}</span>
                    <span className="document-note">Sample record</span>
                  </div>
                ))}
              </div>

              <p className="review-warning">
                Verify the submitted information and supporting evidence
                before making a decision.
              </p>

            </div>

            <div className="review-actions">

              <button
                className="request-info-button"
                onClick={() => updateStatus(selectedTeam.id, 'More Info Required')}
              >
                Request More Info
              </button>

              <button
                className="reject-button"
                onClick={() => updateStatus(selectedTeam.id, 'Rejected')}
              >
                Reject
              </button>

              <button
                className="approve-button"
                onClick={() => updateStatus(selectedTeam.id, 'Verified')}
              >
                Approve Team
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  )
}

export default TeamVerification
