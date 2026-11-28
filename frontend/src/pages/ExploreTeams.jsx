
import { useState } from 'react'
import { Link } from 'react-router-dom';
import { useFavourites } from '../context/FavouriteContext';

function ExploreTeams() {
  
  const { toggleFavourite, isFavourite } = useFavourites();
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [budget, setBudget] = useState('All')

  const teams = [
    {
      id: 1,
      name: 'Rose Events',
      category: 'Decoration',
      location: 'Kochi',
      price: 25000,
      rating: 4.8,
      image: '/images/team-decoration.jpg',
      description: 'Beautiful wedding decorations and event styling.'
    },
    {
      id: 2,
      name: 'Dream Weddings',
      category: 'Photography',
      location: 'Kozhikode',
      price: 18000,
      rating: 4.9,
      image: '/images/team-photography.jpg',
      description: 'Capturing your special moments with creativity.'
    },
    {
      id: 3,
      name: 'Golden Moments',
      category: 'Catering',
      location: 'Thrissur',
      price: 35000,
      rating: 4.7,
      image: '/images/team-catering.jpg',
      description: 'Delicious food and memorable catering services.'
    },
    {
      id: 4,
      name: 'Blissful Celebrations',
      category: 'Event Planning',
      location: 'Malappuram',
      price: 40000,
      rating: 4.9,
      image: '/images/team-planning.jpg',
      description: 'Complete event planning for your celebrations.'
    }
  ]

  const filteredTeams = teams.filter(team => {
    const matchesSearch =
      team.name.toLowerCase().includes(search.toLowerCase()) ||
      team.category.toLowerCase().includes(search.toLowerCase()) ||
      team.location.toLowerCase().includes(search.toLowerCase())

    const matchesCategory =
      category === 'All' || team.category === category

    const matchesBudget =
      budget === 'All' ||
      (budget === 'Under 25000' && team.price < 25000) ||
      (budget === '25000-40000' && team.price >= 25000 && team.price <= 40000) ||
      (budget === 'Above 40000' && team.price > 40000)

    return matchesSearch && matchesCategory && matchesBudget
  })

  return (
    <div className="explore-page">

      {/* Navigation */}

      <nav className="explore-navbar">
        <a href="/" className="explore-logo">
          MY <span>WEDDS</span>
        </a>

        <div className="explore-nav-links">
          <Link to="/">Home</Link>
          <Link to="/explore-teams">Explore Teams</Link>
          <Link to="/favourite-teams">♥ Favourites</Link>
          <Link to="/login">Login</Link>
        </div>
      </nav>

      {/* Heading */}

      <section className="explore-heading">
        <p className="section-tag">FIND YOUR PERFECT TEAM</p>
        <h1>Meet the people behind <span>your special day.</span></h1>
        <p>
          Discover talented event professionals who can bring
          your celebration to life.
        </p>
      </section>

      {/* Search */}

      <section className="explore-search">
        <input
          type="text"
          placeholder="Search by team, service or location..."
          value={search}
          onChange={event => setSearch(event.target.value)}
        />
      </section>

      {/* Filters */}

      <section className="explore-filters">

        <div>
          <label>Category</label>
          <select
            value={category}
            onChange={event => setCategory(event.target.value)}
          >
            <option value="All">All Services</option>
            <option value="Photography">Photography</option>
            <option value="Decoration">Decoration</option>
            <option value="Catering">Catering</option>
            <option value="Event Planning">Event Planning</option>
          </select>
        </div>

        <div>
          <label>Budget</label>
          <select
            value={budget}
            onChange={event => setBudget(event.target.value)}
          >
            <option value="All">Any Budget</option>
            <option value="Under 25000">Under ₹25,000</option>
            <option value="25000-40000">₹25,000 – ₹40,000</option>
            <option value="Above 40000">Above ₹40,000</option>
          </select>
        </div>

      </section>

      {/* Team Cards */}

      <section className="explore-results">

        <div className="explore-results-heading">
          <h2>Explore Event Teams</h2>
          <p>{filteredTeams.length} teams found</p>
        </div>

        <div className="team-grid">

          {filteredTeams.map(team => (

            <div className="explore-team-card" key={team.id}>

              <div className="team-card-image">
                <img src={team.image} alt={team.name} />

                <button
                className={`favourite-toggle ${isFavourite(team.id) ? 'active' : ''}`}
                onClick={() => toggleFavourite(team)}
                type="button"
                title="Add or remove favourite"
              >
                {isFavourite(team.id) ? '♥' : '♡'}
              </button>
              </div>

              <div className="team-card-content">

                <div className="team-card-category">
                  {team.category}
                </div>

                <h3>{team.name}</h3>

                <p className="team-location">
                  {team.location}
                </p>

                <p className="team-description">
                  {team.description}
                </p>

                <div className="team-card-bottom">
                  <div>
                    <span>Starting from</span>
                    <strong>₹{team.price.toLocaleString('en-IN')}</strong>
                  </div>

                  <span className="team-rating">★ {team.rating}</span>
                </div>

                <Link to={`/team/${team.id}`} className="view-profile-btn">
                 View Profile
                </Link>

              </div>

            </div>

          ))}

          {filteredTeams.length === 0 && (
            <p className="no-teams">
              No teams found. Try changing your search or filters.
            </p>
          )}

        </div>

      </section>

    </div>
  )
}

export default ExploreTeams
