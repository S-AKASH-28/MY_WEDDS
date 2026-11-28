
import { Link } from 'react-router-dom';

function ClientDashboard() {
  return (
    <div className="client-dashboard">

      {/* Sidebar */}

      <aside className="client-sidebar">
        <h2 className="client-logo">MY <span>WEDDS</span></h2>

        <p className="sidebar-label">MENU</p>

        <nav>
          <Link to="/client-dashboard" className="active">
            Dashboard
          </Link>

          <Link to="/explore-teams">
            Explore Teams
          </Link>

          <Link to="/my-bookings">
            My Bookings
          </Link>

          <Link to="/favourite-teams">
            Favourite Teams
          </Link>

          <Link to="/client-dashboard">
            Messages
          </Link>
        </nav>

        <div className="sidebar-bottom">
          <Link to="/client-dashboard">My Profile</Link>
          <Link to="/login">Logout</Link>
        </div>
      </aside>

      {/* Main Content */}

      <main className="client-main">

        <header className="client-topbar">
          <div>
            <p>Welcome back,</p>
            <h2>Akash!</h2>
          </div>

          <div className="client-avatar">A</div>
        </header>

        {/* Welcome Section */}

        <section className="client-welcome">
          <div>
            <p>YOUR CELEBRATION STARTS HERE</p>
            <h1>Let's make your special day beautiful.</h1>
            <span>Find the right people to bring your dream event to life.</span>

            <Link to="/explore-teams">
              Explore Event Teams
            </Link>
          </div>
        </section>

        {/* Statistics */}

        <section className="client-stats">

          <div className="client-stat-card">
            <p>Total Bookings</p>
            <h2>04</h2>
          </div>

          <div className="client-stat-card">
            <p>Pending Enquiries</p>
            <h2>02</h2>
          </div>

          <div className="client-stat-card">
            <p>Favourite Teams</p>
            <h2>06</h2>
          </div>

        </section>

        {/* Recent Bookings */}

        <section className="client-bookings">
          <div className="client-section-heading">
            <h2>Recent Bookings</h2>
            <Link to="/client-dashboard">View All</Link>
          </div>

          <div className="booking-placeholder">
            <h3>Your event journey starts here.</h3>
            <p>Your recent booking requests will appear here.</p>
            <Link to="/explore-teams">Find an Event Team</Link>
          </div>
        </section>

      </main>
    </div>
  );
}

export default ClientDashboard;
