
import { useParams, Link } from 'react-router-dom';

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
  const team = teams.find((item) => item.id === Number(id));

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
          <button>Send Enquiry</button>
        </aside>
      </section>
    </div>
  );
}

export default TeamProfile;
