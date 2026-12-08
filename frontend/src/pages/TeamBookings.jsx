
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../utils/api';
import './TeamBookings.css';

function TeamBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadBookings = async () => {
      try {
        const data = await apiRequest('/bookings/team-requests');

        const formattedBookings = data.map(request => ({
          id: request._id,
          client: request.clientId?.name || 'Unknown Client',
          clientEmail: request.clientId?.email || '',
          event: request.eventType,
          date: new Date(request.eventDate).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
          }),
          location: request.eventLocation,
          guests: request.guests,
          budget: `₹${Number(request.budget).toLocaleString('en-IN')}`,
          service: request.eventType,
          message: request.requirements || 'No additional requirements provided.',
          status: request.status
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

  const updateStatus = async (id, newStatus) => {
    try {
      await apiRequest(`/bookings/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status: newStatus })
      });

      setBookings(current =>
        current.map(booking =>
          booking.id === id
            ? { ...booking, status: newStatus }
            : booking
        )
      );
    } catch (err) {
      setError(err.message);
      alert(err.message);
    }
  };

  const pendingCount = bookings.filter(
    booking => booking.status === 'Pending'
  ).length;

  const acceptedCount = bookings.filter(
    booking => booking.status === 'Accepted'
  ).length;

  const rejectedCount = bookings.filter(
    booking => booking.status === 'Rejected'
  ).length;

  const completedCount = bookings.filter(
    booking => booking.status === 'Completed'
  ).length;

  return (
    <div className="team-bookings-page">

      <nav className="team-bookings-navbar">
        <h2>MY <span>WEDDS</span></h2>

        <div>
          <Link to="/team-dashboard">Dashboard</Link>
          <Link to="/team-services">Services</Link>
          <Link to="/team-gallery">Gallery</Link>
        </div>
      </nav>

      <main className="team-bookings-main">

        <div className="team-bookings-heading">
          <p>MANAGE YOUR CLIENT ENQUIRIES</p>
          <h1>Booking Requests</h1>
          <span>Review event details and manage incoming booking requests.</span>
        </div>

        <div className="booking-summary">

          <div className="booking-summary-card">
            <span>Total Requests</span>
            <h2>{bookings.length}</h2>
          </div>

          <div className="booking-summary-card">
            <span>Pending</span>
            <h2>{pendingCount}</h2>
          </div>

          <div className="booking-summary-card">
            <span>Accepted</span>
            <h2>{acceptedCount}</h2>
          </div>

          <div className="booking-summary-card">
            <span>Completed</span>
            <h2>{completedCount}</h2>
          </div>

          <div className="booking-summary-card">
            <span>Rejected</span>
            <h2>{rejectedCount}</h2>
          </div>

        </div>

        <section className="booking-requests-section">

          <h2>Incoming Requests</h2>

          {loading ? (
            <p>Loading booking requests...</p>
          ) : error ? (
            <p>{error}</p>
          ) : bookings.length > 0 ? (
            <div className="booking-requests-list">

              {bookings.map(booking => (
                <div className="booking-request-card" key={booking.id}>

                  <div className="booking-request-top">

                    <div>
                      <span className="booking-event-label">
                        {booking.event}
                      </span>

                      <h3>{booking.client}</h3>

                      {booking.clientEmail && (
                        <p>{booking.clientEmail}</p>
                      )}

                      <p>{booking.service}</p>
                    </div>

                    <span className={`booking-status ${booking.status.toLowerCase()}`}>
                      {booking.status}
                    </span>

                  </div>

                  <div className="booking-details-grid">

                    <div>
                      <span>Event Date</span>
                      <strong>{booking.date}</strong>
                    </div>

                    <div>
                      <span>Location</span>
                      <strong>{booking.location}</strong>
                    </div>

                    <div>
                      <span>Expected Guests</span>
                      <strong>{booking.guests}</strong>
                    </div>

                    <div>
                      <span>Client Budget</span>
                      <strong>{booking.budget}</strong>
                    </div>

                  </div>

                  <div className="booking-client-message">
                    <span>Client Message</span>
                    <p>{booking.message}</p>
                  </div>

                  {booking.status === 'Pending' && (
                    <div className="booking-actions">

                      <button
                        className="booking-accept-button"
                        onClick={() => updateStatus(booking.id, 'Accepted')}
                      >
                        Accept Request
                      </button>

                      <button
                        className="booking-reject-button"
                        onClick={() => updateStatus(booking.id, 'Rejected')}
                      >
                        Reject Request
                      </button>

                    </div>
                  )}

                  {booking.status === 'Accepted' && (
                    <div className="booking-actions">
                      <button
                        className="booking-accept-button"
                        onClick={() => updateStatus(booking.id, 'Completed')}
                      >
                        Mark as Completed
                      </button>
                    </div>
                  )}

                  {booking.status === 'Completed' && (
                    <p className="booking-completed-message">
                      Event completed successfully.
                    </p>
                  )}

                </div>
              ))}

            </div>
          ) : (
            <div className="empty-booking-requests">
              <h3>No booking requests yet</h3>
              <p>New client enquiries will appear here.</p>
            </div>
          )}

        </section>

      </main>
    </div>
  );
}

export default TeamBookings;
