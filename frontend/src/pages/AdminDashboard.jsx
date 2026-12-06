
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { apiRequest } from '../utils/api'

function AdminDashboard() {
  const navigate = useNavigate()

  const [stats, setStats] = useState({
    totalTeams: 0,
    totalClients: 0,
    pendingVerifications: 0,
    totalBookings: 0
  })

  const [teams, setTeams] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        setError('')

        const [statsData, teamsData] = await Promise.all([
          apiRequest('/admin/stats'),
          apiRequest('/admin/teams')
        ])

        setStats(statsData)
        setTeams(teamsData.slice(0, 5))
      } catch (error) {
        setError(error.message || 'Failed to load dashboard data')
      } finally {
        setLoading(false)
      }
    }

    loadDashboard()
  }, [])

  const getStatus = status => {
    const statuses = {
      pending: 'Pending',
      verified: 'Verified',
      rejected: 'Rejected',
      'more-info-required': 'More Info Required'
    }

    return statuses[status] || 'Pending'
  }

  const formatDate = date => {
    if (!date) return 'Not available'

    return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
  }

  const handleLogout = () => {
    localStorage.removeItem('myWeddsToken')
    localStorage.removeItem('myWeddsUser')
    navigate('/admin/login')
  }

  return (
    <div className="admin-dashboard">

      {/* Sidebar */}
      <aside className="admin-sidebar">

        <Link to="/" className="dashboard-logo">
          MY <span>WEDDS</span>
        </Link>

        <p className="sidebar-label">MAIN MENU</p>

        <nav className="sidebar-nav">
          <a href="#overview" className="sidebar-link active">
            <span>▦</span> Overview
          </a>

          <Link to="/admin/verifications" className="sidebar-link">
            <span>✓</span> Team Verification
          </Link>

          <a href="#teams" className="sidebar-link">
            <span>♧</span> Event Teams
          </a>

          <a href="#clients" className="sidebar-link">
            <span>♙</span> Clients
          </a>

          <a href="#bookings" className="sidebar-link">
            <span>▣</span> Bookings
          </a>

          <a href="#reviews" className="sidebar-link">
            <span>☆</span> Reviews
          </a>

          <a href="#reports" className="sidebar-link">
            <span>⚑</span> Reports
          </a>
        </nav>

        <div className="sidebar-bottom">
          <p>ADMINISTRATOR</p>
          <strong>MY WEDDS Admin</strong>
         <button
  type="button"
  className="admin-logout-btn"
  onClick={handleLogout}
>
  Sign out
</button>
        </div>

      </aside>

      {/* Main Content */}
      <main className="admin-main">

        {/* Top Header */}
        <header className="admin-topbar">
          <div>
            <p className="admin-breadcrumb">MY WEDDS / OVERVIEW</p>
            <h1>Dashboard</h1>
          </div>

          <div className="admin-profile">
            <div className="admin-avatar">A</div>
            <div>
              <strong>Administrator</strong>
              <p>Platform Manager</p>
            </div>
          </div>
        </header>

        {/* Welcome Section */}
        <section className="admin-welcome" id="overview">
          <div>
            <p className="admin-tag">PLATFORM OVERVIEW</p>
            <h2>Welcome back, Admin.</h2>
            <p>
              Here's what's happening across your MY WEDDS platform.
            </p>
          </div>
        </section>

        {error && (
          <p className="form-note" role="alert">{error}</p>
        )}

        {/* Statistics */}
        <section className="admin-stats">

          <div className="stat-card">
            <p>Total Event Teams</p>
            <h2>{loading ? '...' : stats.totalTeams}</h2>
            <span>Registered teams</span>
          </div>

          <div className="stat-card">
            <p>Total Clients</p>
            <h2>{loading ? '...' : stats.totalClients}</h2>
            <span>Registered users</span>
          </div>

          <div className="stat-card">
            <p>Pending Verifications</p>
            <h2>{loading ? '...' : stats.pendingVerifications}</h2>
            <span>Awaiting review</span>
          </div>

          <div className="stat-card">
            <p>Total Bookings</p>
            <h2>{loading ? '...' : stats.totalBookings}</h2>
            <span>Booking requests</span>
          </div>

        </section>

        {/* Recent Applications */}
        <section className="admin-content-section" id="verifications">

          <div className="section-heading">
            <div>
              <h2>Recent Team Applications</h2>
              <p>Review recently registered event teams.</p>
            </div>

            <Link to="/admin/verifications">
              View All Applications
            </Link>
          </div>

          <div className="application-table">

            <div className="application-row table-header">
              <span>TEAM NAME</span>
              <span>SUBMITTED</span>
              <span>STATUS</span>
              <span>ACTION</span>
            </div>

            {loading ? (
              <p>Loading applications...</p>
            ) : teams.length === 0 ? (
              <p>No team applications found.</p>
            ) : (
              teams.map(team => {
                const status = getStatus(team.verificationStatus)

                return (
                  <div className="application-row" key={team._id}>
                    <strong>{team.teamName || team.name}</strong>

                    <span>{formatDate(team.createdAt)}</span>

                    <span className={`status-${status.toLowerCase().replaceAll(' ', '-')}`}>
                      {status}
                    </span>

                    <Link to="/admin/verifications">
                      Review
                    </Link>
                  </div>
                )
              })
            )}

          </div>
        </section>

        <footer className="admin-footer">
          MY WEDDS Administration Panel
        </footer>

      </main>
    </div>
  )
}

export default AdminDashboard
