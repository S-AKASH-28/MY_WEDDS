import { Link } from 'react-router-dom';
import './TeamReviews.css';

function TeamReviews() {
  const reviews = [
    {
      id: 1,
      client: 'Anjali Menon',
      rating: 5,
      date: '20 November 2026',
      event: 'Wedding Decoration',
      comment: 'Beautiful decorations and excellent arrangements. The team understood exactly what we wanted.'
    },
    {
      id: 2,
      client: 'Rahul Nair',
      rating: 4,
      date: '15 November 2026',
      event: 'Engagement Decoration',
      comment: 'Very good service and friendly staff. Everything was arranged on time.'
    },
    {
      id: 3,
      client: 'Sneha Thomas',
      rating: 5,
      date: '10 November 2026',
      event: 'Reception Planning',
      comment: 'Amazing experience! The stage decoration was beautiful and our guests loved it.'
    },
    {
      id: 4,
      client: 'Arjun Kumar',
      rating: 4,
      date: '5 November 2026',
      event: 'Birthday Decoration',
      comment: 'Good work and professional team. Would definitely recommend them.'
    }
  ];

  const averageRating = (
    reviews.reduce((total, review) => total + review.rating, 0) /
    reviews.length
  ).toFixed(1);

  const getRatingCount = (rating) =>
    reviews.filter(review => review.rating === rating).length;

  return (
    <div className="team-reviews-page">

      <nav className="team-reviews-navbar">
        <h2>MY <span>WEDDS</span></h2>

        <div>
          <Link to="/team-dashboard">Dashboard</Link>
          <Link to="/team-bookings">Bookings</Link>
          <Link to="/team-messages">Messages</Link>
        </div>
      </nav>

      <main className="team-reviews-main">

        <div className="team-reviews-heading">
          <p>CLIENT FEEDBACK</p>
          <h1>Reviews & Ratings</h1>
          <span>See what clients say about your team's work.</span>
        </div>

        <section className="reviews-summary">

          <div className="overall-rating">
            <h2>{averageRating}</h2>

            <div className="rating-stars">★★★★★</div>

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
                      width: `${(getRatingCount(rating) / reviews.length) * 100}%`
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

          <div className="team-reviews-list">

            {reviews.map(review => (
              <article className="team-review-card" key={review.id}>

                <div className="review-card-top">

                  <div className="review-client-avatar">
                    {review.client.charAt(0)}
                  </div>

                  <div className="review-client-info">
                    <h3>{review.client}</h3>
                    <span>{review.date}</span>
                  </div>

                  <div className="review-rating">
                    {'★'.repeat(review.rating)}
                    <span>{review.rating}.0</span>
                  </div>

                </div>

                <span className="review-event">
                  {review.event}
                </span>

                <p className="review-comment">
                  {review.comment}
                </p>

              </article>
            ))}

          </div>

        </section>

      </main>
    </div>
  );
}

export default TeamReviews;