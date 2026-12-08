
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../utils/api';
import './TeamReviews.css';

function TeamReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadReviews = async () => {
      try {
        const data = await apiRequest('/reviews/team-reviews');
        setReviews(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadReviews();
  }, []);

  const averageRating = reviews.length
    ? (
        reviews.reduce((total, review) => total + review.rating, 0) /
        reviews.length
      ).toFixed(1)
    : '0.0';

  const getRatingCount = rating =>
    reviews.filter(review => review.rating === rating).length;

  return (
    <div className="team-reviews-page">

      <nav className="team-reviews-navbar">
        <h2>MY <span>WEDDS</span></h2>

        <div>
          <Link to="/team-dashboard">Dashboard</Link>
          <Link to="/team-bookings">Bookings</Link>
        </div>
      </nav>

      <main className="team-reviews-main">

        <div className="team-reviews-heading">
          <p>CLIENT FEEDBACK</p>
          <h1>Reviews & Ratings</h1>
          <span>See what clients say about your team's work.</span>
        </div>

        {loading ? (
          <p>Loading reviews...</p>
        ) : error ? (
          <p>{error}</p>
        ) : (
          <>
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
                            ? `${(getRatingCount(rating) / reviews.length) * 100}%`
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
                <p>No reviews received yet. Completed bookings can receive client reviews here.</p>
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

                        <span className="review-event">
                          Client Review
                        </span>

                        <p className="review-comment">
                          {review.comment}
                        </p>

                      </article>
                    );
                  })}

                </div>
              )}

            </section>
          </>
        )}

      </main>
    </div>
  );
}

export default TeamReviews;
