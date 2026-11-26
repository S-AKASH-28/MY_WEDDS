
import { Link } from 'react-router-dom'

function AdminDashboard() {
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
          <Link to="/admin/login">Sign out</Link>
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

        {/* Statistics */}
        <section className="admin-stats">

          <div className="stat-card">
            <p>Total Event Teams</p>
            <h2>128</h2>
            <span>Registered teams</span>
          </div>

          <div className="stat-card">
            <p>Total Clients</p>
            <h2>542</h2>
            <span>Registered users</span>
          </div>

          <div className="stat-card">
            <p>Pending Verifications</p>
            <h2>12</h2>
            <span>Awaiting review</span>
          </div>

          <div className="stat-card">
            <p>Total Bookings</p>
            <h2>86</h2>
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

            <button type="button">View All Applications</button>
          </div>

          <div className="application-table">

            <div className="application-row table-header">
              <span>TEAM NAME</span>
              <span>SUBMITTED</span>
              <span>STATUS</span>
              <span>ACTION</span>
            </div>

            <div className="application-row">
              <strong>Rose Events</strong>
              <span>26 Nov 2026</span>
              <span className="status-pending">Pending</span>
              <button type="button">Review</button>
            </div>

            <div className="application-row">
              <strong>Dream Weddings</strong>
              <span>25 Nov 2026</span>
              <span className="status-pending">Pending</span>
              <button type="button">Review</button>
            </div>

            <div className="application-row">
              <strong>Golden Moments</strong>
              <span>24 Nov 2026</span>
              <span className="status-verified">Verified</span>
              <button type="button">View</button>
            </div>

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
