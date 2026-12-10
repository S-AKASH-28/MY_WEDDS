
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { apiRequest } from '../utils/api';
import './MyBookings.css';

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [reviewedBookings, setReviewedBookings] = useState([]);
  const [reviews, setReviews] = useState({});
  const [ratings, setRatings] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reviewMessage, setReviewMessage] = useState('');

  useEffect(() => {
    const loadBookings = async () => {
      try {
        const [bookingData, reviewData] = await Promise.all([
          apiRequest('/bookings/my-bookings'),
          apiRequest('/reviews/my-reviews')
        ]);

        const formattedBookings = bookingData.map(request => ({
          id: request._id,
          team: request.teamName,
          teamUserId: request.teamUserId,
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
        setReviewedBookings(reviewData.map(review => review.bookingId));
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

  const submitReview = async (bookingId) => {
    const rating = ratings[bookingId];
    const comment = reviews[bookingId]?.trim();

    if (!rating) {
      alert('Please select a star rating.');
      return;
    }

    if (!comment) {
      alert('Please write your review.');
      return;
    }

    try {
      const data = await apiRequest('/reviews', {
        method: 'POST',
        body: JSON.stringify({
          bookingId,
          rating,
          comment
        })
      });

      setReviewedBookings(current => [...current, bookingId]);
      setReviewMessage(data.message || 'Review submitted successfully!');

      setReviews(current => ({
        ...current,
        [bookingId]: ''
      }));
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
                  type="button"
                  className="booking-cancel-action"
                  onClick={() => cancelBooking(booking.id)}
                >
                  Cancel Booking
                </button>
              )}

              {booking.status === 'Completed' && (
                <div className="booking-review-section">

                  {reviewedBookings.includes(booking.id) ? (
                    <p>✓ You have reviewed this booking.</p>
                  ) : (
                    <>
                      <h3>Share Your Experience</h3>

                      <p>Rate your experience with {booking.team}</p>

                      <div className="review-star-selector">
                        {[1, 2, 3, 4, 5].map(star => (
                          <button
                            key={star}
                            type="button"
                            onClick={() =>
                              setRatings(current => ({
                                ...current,
                                [booking.id]: star
                              }))
                            }
                            style={{
                              color: star <= (ratings[booking.id] || 0)
                                ? '#d69b35'
                                : '#aaa',
                              background: 'none',
                              border: 'none',
                              fontSize: '28px',
                              cursor: 'pointer'
                            }}
                          >
                            ★
                          </button>
                        ))}
                      </div>

                      <textarea
                        placeholder="Write about your experience..."
                        value={reviews[booking.id] || ''}
                        maxLength={1000}
                        onChange={e =>
                          setReviews(current => ({
                            ...current,
                            [booking.id]: e.target.value
                          }))
                        }
                      />

                      <button
                        type="button"
                        className="submit-review-btn"
                        onClick={() => submitReview(booking.id)}
                      >
                        Submit Review
                      </button>
                    </>
                  )}

                </div>
              )}

            </div>
          ))}
        </section>

        {reviewMessage && <p>{reviewMessage}</p>}

        <Link to="/explore-teams" className="find-more-teams">
          Find More Event Teams
        </Link>

      </main>
    </div>
  );
}

export default MyBookings;
