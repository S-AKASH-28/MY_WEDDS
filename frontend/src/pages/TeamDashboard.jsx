
import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { apiRequest } from '../utils/api';

function TeamDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem('myWeddsToken');
    localStorage.removeItem('myWeddsUser');
    navigate('/login');
  };

  // Fetch logged-in team details
  useEffect(() => {
    apiRequest('/users/me')
      .then(data => {
        setUser(data.user);
      })
      .catch(error => {
        console.error('Failed to load team:', error.message);
      });
  }, []);

  return (
    <div className="team-dashboard">

      <aside className="team-sidebar">
        <h2>MY <span>WEDDS</span></h2>

        <div className="team-sidebar-profile">
          <div className="team-avatar">
            {user ? user.name.charAt(0).toUpperCase() : 'T'}
          </div>
          <h3>{user ? user.name : 'Loading...'}</h3>
          <p>Event Management Team</p>
        </div>

        <nav>
          <Link to="/team-dashboard" className="active">Dashboard</Link>
          <Link to="/team-profile">My Business Profile</Link>
          <Link to="/team-services">Services & Packages</Link>
          <Link to="/team-gallery">Photo & Video Gallery</Link>
          <Link to="/team-bookings">Booking Requests</Link>
          <Link to="/team-messages">Messages</Link>
          <Link to="/team-reviews">Reviews</Link>

          <button
            type="button"
            onClick={handleLogout}
            className="team-logout-button"
          >
            Logout
          </button>
        </nav>
      </aside>

      <main className="team-dashboard-main">

        <header className="team-dashboard-header">
          <div>
            <p>TEAM WORKSPACE</p>
            <h1>
              Welcome back, {user ? user.name : '...'}!
            </h1>
            <span>Manage your business and connect with clients.</span>
          </div>

          <div className="team-verification-badge">
            Pending Verification
          </div>
        </header>

        <section className="team-stats">

          <div className="team-stat-card">
            <span>Total Enquiries</span>
            <h2>24</h2>
            <p>All customer enquiries</p>
          </div>

          <div className="team-stat-card">
            <span>Pending Requests</span>
            <h2>08</h2>
            <p>Awaiting your response</p>
          </div>

          <div className="team-stat-card">
            <span>Confirmed Bookings</span>
            <h2>12</h2>
            <p>Successfully booked events</p>
          </div>

          <div className="team-stat-card">
            <span>Average Rating</span>
            <h2>4.8 ★</h2>
            <p>Based on customer reviews</p>
          </div>

        </section>

        <section className="team-dashboard-content">

          <div className="team-welcome-card">
            <p>GROW YOUR BUSINESS WITH MY WEDDS</p>
            <h2>Your next great event starts here.</h2>
            <span>
              Keep your business profile updated and respond to customer
              enquiries to attract more bookings.
            </span>

            <Link to="/team-profile">Manage Business Profile</Link>
          </div>

          <div className="team-quick-actions">
            <h2>Quick Actions</h2>

            <Link to="/team-services">+ Add Services & Packages</Link>
            <Link to="/team-gallery">+ Upload Event Photos</Link>
            <Link to="/team-bookings">View Booking Requests</Link>
            <Link to="/team-messages">Check Messages</Link>
          </div>

        </section>

      </main>

    </div>
  );
}

export default TeamDashboard;
