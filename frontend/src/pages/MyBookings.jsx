
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { apiRequest } from '../utils/api';

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadBookings = async () => {
      try {
        const data = await apiRequest('/bookings/my-bookings');

        const formattedBookings = data.map(request => ({
          id: request._id,
          team: request.teamName,
          service: request.eventType,
          date: new Date(request.eventDate).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
          }),
          price: Number(request.budget),
          status: request.status === 'Accepted'
            ? 'Confirmed'
            : request.status
        }));

        setBookings(formattedBookings);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadBookings();
  }, []);
    const cancelBooking = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to cancel this booking?'
    );

    if (!confirmed) return;

    try {
      await apiRequest(`/bookings/${id}/cancel`, {
        method: 'PATCH'
      });

      setBookings(current =>
        current.map(booking =>
          booking.id === id
            ? { ...booking, status: 'Cancelled' }
            : booking
        )
      );
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="my-bookings-page">

      <nav className="bookings-navbar">
        <h2>MY <span>WEDDS</span></h2>

        <div>
          <Link to="/client-dashboard">Dashboard</Link>
          <Link to="/explore-teams">Explore Teams</Link>
        </div>
      </nav>

      <main className="bookings-main">

        <div className="bookings-heading">
          <p>YOUR EVENT JOURNEY</p>
          <h1>My Bookings</h1>
          <span>Keep track of your event team requests and bookings.</span>
        </div>

        <div className="booking-summary">
          <div>
  <span>Cancelled</span>
  <h2>{bookings.filter(b => b.status === 'Cancelled').length}</h2>
</div>

          <div>
            <span>Total Bookings</span>
            <h2>{bookings.length}</h2>
          </div>

          <div>
            <span>Confirmed</span>
            <h2>{bookings.filter(b => b.status === 'Confirmed').length}</h2>
          </div>

          <div>
            <span>Pending</span>
            <h2>{bookings.filter(b => b.status === 'Pending').length}</h2>
          </div>

        </div>

        <section className="bookings-list">

          <h2>All Bookings</h2>

          {loading && <p>Loading your bookings...</p>}

          {!loading && error && <p>{error}</p>}

          {!loading && !error && bookings.length === 0 && (
            <p>You haven't submitted any booking enquiries yet.</p>
          )}

          {!loading && !error && bookings.map(booking => (

            <div className="booking-card" key={booking.id}>

              <div className="booking-info">
                <h3>{booking.team}</h3>
                <p>{booking.service}</p>
                <span>Event Date: {booking.date}</span>
              </div>

              <div className="booking-price">
                <span>Estimated Price</span>
                <strong>₹{booking.price.toLocaleString('en-IN')}</strong>
              </div>

              <div className={`booking-status ${booking.status.toLowerCase()}`}>
                {booking.status}
              </div>
              {['Pending', 'Confirmed'].includes(booking.status) && (
  <button
    className="cancel-booking-btn"
    onClick={() => cancelBooking(booking.id)}
  >
    Cancel Booking
  </button>
)}

            </div>

          ))}

        </section>

        <Link to="/explore-teams" className="find-more-teams">
          Find More Event Teams
        </Link>

      </main>
    </div>
  );
}

export default MyBookings;
