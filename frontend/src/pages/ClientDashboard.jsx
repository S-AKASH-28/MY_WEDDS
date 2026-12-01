
import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useFavourites } from '../context/FavouriteContext';
import { apiRequest } from '../utils/api';
import './ClientDashboard.css';

function ClientDashboard() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [user, setUser] = useState(null);

  const { favourites } = useFavourites();

  // Logout
  const handleLogout = () => {
    localStorage.removeItem('myWeddsToken');
    localStorage.removeItem('myWeddsUser');
    navigate('/login');
  };

  // Fetch logged-in user from backend
  useEffect(() => {
    apiRequest('/users/me')
      .then(data => {
        setUser(data.user);
      })
      .catch(error => {
        console.error('Failed to load user:', error.message);
      });
  }, []);

  // Load booking requests from localStorage
  useEffect(() => {
    const loadBookings = () => {
      const savedRequests = JSON.parse(
        localStorage.getItem('myWeddsBookingRequests') || '[]'
      );

      setBookings(savedRequests);
    };

    loadBookings();

    window.addEventListener('focus', loadBookings);

    return () => {
      window.removeEventListener('focus', loadBookings);
    };
  }, []);

  const pendingCount = bookings.filter(
    booking => booking.status === 'Pending'
  ).length;

  const totalBookings = bookings.length;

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

          <Link to="/messages">
            Messages
          </Link>
        </nav>

        <div className="sidebar-bottom">
          <Link to="/my-profile">My Profile</Link>

          <button
            type="button"
            onClick={handleLogout}
            className="logout-button"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}

      <main className="client-main">

        <header className="client-topbar">
          <div>
            <p>Welcome back,</p>
            <h2>{user ? user.name : '...'}!</h2>
          </div>

          <div className="client-avatar">
            {user ? user.name.charAt(0).toUpperCase() : 'A'}
          </div>
        </header>

        {/* Welcome Section */}

        <section className="client-welcome">
          <div>
            <p>YOUR CELEBRATION STARTS HERE</p>
            <h1>Let's make your special day beautiful.</h1>
            <span>
              Find the right people to bring your dream event to life.
            </span>

            <Link to="/explore-teams">
              Explore Event Teams
            </Link>
          </div>
        </section>

        {/* Statistics */}

        <section className="client-stats">

          <div className="client-stat-card">
            <p>Total Bookings</p>
            <h2>{totalBookings.toString().padStart(2, '0')}</h2>
          </div>

          <div className="client-stat-card">
            <p>Pending Enquiries</p>
            <h2>{pendingCount.toString().padStart(2, '0')}</h2>
          </div>

          <div className="client-stat-card">
            <p>Favourite Teams</p>
            <h2>{favourites.length.toString().padStart(2, '0')}</h2>
          </div>

        </section>

        {/* Recent Bookings */}

        <section className="client-bookings">
          <div className="client-section-heading">
            <h2>Recent Bookings</h2>
            <Link to="/my-bookings">View All</Link>
          </div>

          <div className="booking-placeholder">

            {bookings.length > 0 ? (
              bookings.slice(-3).reverse().map(booking => (
                <div className="recent-booking-item" key={booking.id}>

                  <div>
                    <h3>{booking.teamName}</h3>
                    <p>{booking.eventType} · {booking.eventDate}</p>
                  </div>

                  <span className={`booking-status ${booking.status.toLowerCase()}`}>
                    {booking.status === 'Accepted' ? 'Confirmed' : booking.status}
                  </span>

                </div>
              ))
            ) : (
              <>
                <h3>Your event journey starts here.</h3>
                <p>Your recent booking requests will appear here.</p>
                <Link to="/explore-teams">Find an Event Team</Link>
              </>
            )}

          </div>
        </section>

      </main>
    </div>
  );
}

export default ClientDashboard;
