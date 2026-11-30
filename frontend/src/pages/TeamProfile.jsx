import './TeamProfile.css';
import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';

const teams = [
  {
    id: 1,
    name: 'Rose Events',
    category: 'Wedding Decoration',
    location: 'Kochi, Kerala',
    rating: '4.8',
    reviews: 42,
    price: '₹25,000',
    experience: '6 Years',
    description:
      'We create beautiful and memorable wedding decorations, combining traditional elegance with modern designs.',
    services: ['Wedding Decoration', 'Stage Decoration', 'Floral Decoration'],
  },
  {
    id: 2,
    name: 'Dream Weddings',
    category: 'Photography',
    location: 'Kozhikode, Kerala',
    rating: '4.9',
    reviews: 56,
    price: '₹18,000',
    experience: '5 Years',
    description:
      'Capturing your special moments through creative wedding photography and cinematic storytelling.',
    services: ['Wedding Photography', 'Candid Photography', 'Wedding Films'],
  },
  {
    id: 3,
    name: 'Golden Moments',
    category: 'Catering',
    location: 'Thrissur, Kerala',
    rating: '4.7',
    reviews: 38,
    price: '₹35,000',
    experience: '8 Years',
    description:
      'Serving delicious food and creating memorable dining experiences for weddings and special events.',
    services: ['Wedding Catering', 'Traditional Kerala Food', 'Buffet Service'],
  },
  {
    id: 4,
    name: 'Blissful Celebrations',
    category: 'Event Planning',
    location: 'Malappuram, Kerala',
    rating: '4.9',
    reviews: 29,
    price: '₹40,000',
    experience: '7 Years',
    description:
      'Planning and managing special occasions with attention to every detail, from beginning to end.',
    services: ['Wedding Planning', 'Event Coordination', 'Venue Management'],
  },
];

function TeamProfile() {
  const { id } = useParams();
  const [showEnquiry, setShowEnquiry] = useState(false);
  const team = teams.find((item) => item.id === Number(id));
  const handleEnquirySubmit = (event) => {
  event.preventDefault();

  const formData = new FormData(event.currentTarget);

  const newEnquiry = {
    id: Date.now(),
    teamId: team.id,
    teamName: team.name,
    eventType: formData.get('eventType'),
    eventDate: formData.get('eventDate'),
    eventLocation: formData.get('eventLocation'),
    guests: formData.get('guests'),
    budget: formData.get('budget'),
    requirements: formData.get('requirements'),
    status: 'Pending',
    createdAt: new Date().toISOString(),
  };

  const existingRequests = JSON.parse(
    localStorage.getItem('myWeddsBookingRequests') || '[]'
  );

  localStorage.setItem(
    'myWeddsBookingRequests',
    JSON.stringify([...existingRequests, newEnquiry])
  );

  setShowEnquiry(false);
  alert('Your booking enquiry has been submitted successfully!');
};

  if (!team) {
    return <h2>Team not found</h2>;
  }

  return (
    <div className="team-profile-page">
      <nav className="profile-navbar">
        <h2>MY WEDDS</h2>
        <div>
          <Link to="/">Home</Link>
          <Link to="/explore-teams">Explore Teams</Link>
          <Link to="/login">Login</Link>
        </div>
      </nav>

      <section className="profile-header">
        <p className="profile-category">{team.category}</p>
        <h1>{team.name}</h1>
        <p>{team.location}</p>
        <p>⭐ {team.rating} ({team.reviews} reviews)</p>
        <h2>Starting from {team.price}</h2>
      </section>

      <section className="profile-content">
        <div className="profile-about">
          <h2>About the Team</h2>
          <p>{team.description}</p>

          <h2>Services Offered</h2>
          <ul>
            {team.services.map((service, index) => (
              <li key={index}>{service}</li>
            ))}
          </ul>
        </div>

        <aside className="profile-details">
          <h3>Team Information</h3>
          <p><strong>Location:</strong> {team.location}</p>
          <p><strong>Experience:</strong> {team.experience}</p>
          <p><strong>Rating:</strong> ⭐ {team.rating}/5</p>
          <p><strong>Starting Price:</strong> {team.price}</p>
          <button onClick={() => setShowEnquiry(true)}>Send Enquiry</button>
        </aside>
            </section>

      {showEnquiry && (
        <div className="enquiry-overlay">
          <div className="enquiry-modal">
            <button
              className="enquiry-close"
              onClick={() => setShowEnquiry(false)}
            >
              ×
            </button>

            <h2>Send Booking Enquiry</h2>
            <p>Contact {team.name} about your special event.</p>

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
              <input type="date" name="eventDate" required />

              <label>Event Location</label>
              <input type="text" name="eventLocation" placeholder="Enter event location" required />

              <label>Expected Number of Guests</label>
              <input type="number" name="guests" min="1" placeholder="Number of guests" required />

              <label>Your Budget (₹)</label>
              <input
                type="number"
                name="budget"
                min="1"
                step="1"
                placeholder="Enter your budget"
                onWheel={(e) => e.currentTarget.blur()}
                required
              />

              <label>Additional Requirements</label>
              <textarea name="requirements" placeholder="Tell the team more about your event..." />

              <button type="submit">Submit Enquiry</button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default TeamProfile;
