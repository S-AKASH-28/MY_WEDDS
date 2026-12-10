
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { apiRequest } from '../utils/api';
import './TeamProfile.css';
import './TeamReviews.css';

function TeamProfile() {
  const { id } = useParams();

  const [team, setTeam] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showEnquiry, setShowEnquiry] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Fetch actual team details from MongoDB
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await apiRequest('/users/public-teams');

        const selectedTeam = data.teams?.find(
          item => item._id === id
        );

        if (!selectedTeam) {
          setError('Team not found or unavailable.');
          return;
        }

        setTeam(selectedTeam);

        // Fetch public reviews for this team
        try {
          const reviewData = await apiRequest(`/reviews/public/${id}`);
          setReviews(Array.isArray(reviewData) ? reviewData : []);
        } catch (reviewError) {
          console.error('Failed to load reviews:', reviewError.message);
        }

      } catch (err) {
        setError(err.message || 'Failed to load team profile.');
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [id]);

  const averageRating = reviews.length
    ? (
        reviews.reduce((total, review) => total + review.rating, 0) /
        reviews.length
      ).toFixed(1)
    : '0.0';

  const getRatingCount = rating =>
    reviews.filter(review => review.rating === rating).length;

  // Submit booking enquiry
  const handleEnquirySubmit = async event => {
    event.preventDefault();
    setSubmitting(true);

    const formData = new FormData(event.currentTarget);

    const bookingData = {
      teamUserId: team._id,
      eventType: formData.get('eventType'),
      eventDate: formData.get('eventDate'),
      eventLocation: formData.get('eventLocation'),
      guests: Number(formData.get('guests')),
      budget: Number(formData.get('budget')),
      requirements: formData.get('requirements')
    };

    try {
      await apiRequest('/bookings', {
        method: 'POST',
        body: JSON.stringify(bookingData)
      });

      setShowEnquiry(false);
      alert('Your booking enquiry has been submitted successfully!');
    } catch (err) {
      alert(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="team-profile-page">Loading team profile...</div>;
  }

  if (error || !team) {
    return (
      <div className="team-profile-page">
        <h2>{error || 'Team not found'}</h2>
        <Link to="/explore-teams">Back to Explore Teams</Link>
      </div>
    );
  }

  const teamName = team.teamName || team.name;
  const teamPrice = Number(team.startingPrice || 0);

  return (
    <div className="team-profile-page">

      <nav className="profile-navbar">
        <h2>MY WEDDS</h2>
        <div>
          <Link to="/">Home</Link>
          <Link to="/explore-teams">Explore Teams</Link>
          <Link to="/favourite-teams">Favourites</Link>
        </div>
      </nav>

      {/* Team Header */}
      <section className="profile-header">
        <p className="profile-category">{team.category}</p>
        <h1>{teamName}</h1>
        <p>{team.businessLocation || 'Location not provided'}</p>

        <p>
          ★ {averageRating}
          {' '}({reviews.length} reviews)
        </p>

        <h2>
          Starting from ₹{teamPrice.toLocaleString('en-IN')}
        </h2>
      </section>

      {/* Team Details */}
      <section className="profile-content">

        <div className="profile-about">
          <h2>About the Team</h2>
          <p>
            {team.description || 'No description provided yet.'}
          </p>

          <h2>Services Offered</h2>

          {team.services?.length > 0 ? (
            <ul>
              {team.services
                .filter(service => service.available !== false)
                .map(service => (
                  <li key={service._id}>
                    <strong>{service.name}</strong>

                    {service.description && (
                      <p>{service.description}</p>
                    )}

                    {service.price !== undefined && (
                      <span>
                        ₹{Number(service.price).toLocaleString('en-IN')}
                      </span>
                    )}
                  </li>
                ))}
            </ul>
          ) : (
            <p>No services added yet.</p>
          )}
        </div>

        <aside className="profile-details">
          <h3>Team Information</h3>

          <p>
            <strong>Location:</strong> {team.businessLocation || 'Not provided'}
          </p>

          <p>
            <strong>Experience:</strong> {team.experience || 'Not provided'}
          </p>

          <p>
            <strong>Category:</strong> {team.category || 'Event Services'}
          </p>

          <p>
            <strong>Starting Price:</strong> ₹{teamPrice.toLocaleString('en-IN')}
          </p>

          {team.phone && (
            <a
              href={`tel:${team.phone}`}
              className="call-team-btn"
            >
              Call Team
            </a>
          )}

          <button onClick={() => setShowEnquiry(true)}>
            Send Enquiry
          </button>
        </aside>

      </section>

      {/* Team Gallery */}
      <section className="profile-gallery">
        <h2>Our Gallery</h2>

        {team.gallery?.length > 0 ? (
          <div className="profile-gallery-grid">
            {team.gallery.map(item => (
              <div className="profile-gallery-item" key={item._id}>
                {item.type === 'video' ? (
                  <video controls>
                    <source
                      src={`http://localhost:5000${item.url}`}
                    />
                  </video>
                ) : (
                  <img
                    src={`http://localhost:5000${item.url}`}
                    alt={item.title || teamName}
                  />
                )}

                <p>{item.title}</p>
              </div>
            ))}
          </div>
        ) : (
          <p>No gallery items uploaded yet.</p>
        )}
      </section>

      {/* Client Reviews */}
      <section className="profile-reviews">

        <div className="team-reviews-heading">
          <p>CLIENT FEEDBACK</p>
          <h2>Reviews & Ratings</h2>
          <span>See what clients say about this team's work.</span>
        </div>

        <section className="reviews-summary">

          <div className="overall-rating">
            <h2>{averageRating}</h2>
            <div className="rating-stars">
              {reviews.length ? '★★★★★' : '☆☆☆☆☆'}
            </div>
            <p>Based on {reviews.length} reviews</p>
          </div>

          <div className="rating-breakdown">
            {[5, 4, 3, 2, 1].map(rating => (
              <div className="rating-row" key={rating}>
                <span>{rating} star</span>

                <div className="rating-bar">
                  <div
                    className="rating-bar-fill"
                    style={{
                      width: reviews.length
                        ? `${getRatingCount(rating) / reviews.length * 100}%`
                        : '0%'
                    }}
                  />
                </div>

                <span>{getRatingCount(rating)}</span>
              </div>
            ))}
          </div>

        </section>

        <section className="reviews-list-section">
          <h2>Client Reviews</h2>

          {reviews.length === 0 ? (
            <p>No reviews received yet.</p>
          ) : (
            <div className="team-reviews-list">
              {reviews.map(review => {
                const clientName = review.clientId?.name || 'Client';

                return (
                  <article className="team-review-card" key={review._id}>

                    <div className="review-card-top">

                      <div className="review-client-avatar">
                        {clientName.charAt(0).toUpperCase()}
                      </div>

                      <div className="review-client-info">
                        <h3>{clientName}</h3>
                        <span>
                          {new Date(review.createdAt).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric'
                          })}
                        </span>
                      </div>

                      <div className="review-rating">
                        {'★'.repeat(review.rating)}
                        {'☆'.repeat(5 - review.rating)}
                        <span>{review.rating}.0</span>
                      </div>

                    </div>

                    <p className="review-comment">{review.comment}</p>

                  </article>
                );
              })}
            </div>
          )}
        </section>

      </section>

      {/* Booking Enquiry Modal */}
      {showEnquiry && (
        <div className="enquiry-overlay">
          <div className="enquiry-modal">

            <button
              className="enquiry-close"
              onClick={() => setShowEnquiry(false)}
              type="button"
            >
              ×
            </button>

            <h2>Send Booking Enquiry</h2>
            <p>Contact {teamName} about your special event.</p>

            <form onSubmit={handleEnquirySubmit}>

              <label>Event Type</label>
              <select name="eventType" required>
                <option value="">Select Event</option>
                <option>Wedding</option>
                <option>Engagement</option>
                <option>Reception</option>
                <option>Birthday</option>
                <option>Other</option>
              </select>

              <label>Event Date</label>
              <input
                type="date"
                name="eventDate"
                min={new Date().toISOString().split('T')[0]}
                required
              />

              <label>Event Location</label>
              <input
                type="text"
                name="eventLocation"
                placeholder="Enter event location"
                required
              />

              <label>Expected Number of Guests</label>
              <input
                type="number"
                name="guests"
                min="1"
                placeholder="Number of guests"
                required
              />

              <label>Your Budget (₹)</label>
              <input
                type="number"
                name="budget"
                min="1"
                placeholder="Enter your budget"
                onWheel={event => event.currentTarget.blur()}
                required
              />

              <label>Additional Requirements</label>
              <textarea
                name="requirements"
                placeholder="Tell the team more about your event..."
              />

              <button type="submit" disabled={submitting}>
                {submitting ? 'Submitting...' : 'Submit Enquiry'}
              </button>

            </form>
          </div>
        </div>
      )}

      <div className="profile-back">
        <Link to="/explore-teams">← Back to Explore Teams</Link>
      </div>

    </div>
  );
}

export default TeamProfile;
