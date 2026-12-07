
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useFavourites } from '../context/FavouriteContext';
import { apiRequest } from '../utils/api';

function ExploreTeams() {
  const { toggleFavourite, isFavourite } = useFavourites();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [budget, setBudget] = useState('All');
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch registered teams from MongoDB
  useEffect(() => {
    apiRequest('/users/public-teams')
      .then(data => {
        setTeams(data.teams || []);
      })
      .catch(error => {
        console.error('Failed to load teams:', error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // Search and filter teams
  const filteredTeams = teams.filter(team => {
    const name = team.teamName || team.name || '';
    const categoryName = team.category || '';
    const location = team.businessLocation || '';

    const matchesSearch =
      name.toLowerCase().includes(search.toLowerCase()) ||
      categoryName.toLowerCase().includes(search.toLowerCase()) ||
      location.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === 'All' || categoryName === category;

    const price = Number(team.startingPrice || 0);

    const matchesBudget =
      budget === 'All' ||
      (budget === 'Under 25000' && price < 25000) ||
      (budget === '25000-40000' && price >= 25000 && price <= 40000) ||
      (budget === 'Above 40000' && price > 40000);

    return matchesSearch && matchesCategory && matchesBudget;
  });

  return (
    <div className="explore-page">

      {/* Navigation */}
      <nav className="explore-navbar">
        <Link to="/" className="explore-logo">
          MY <span>WEDDS</span>
        </Link>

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
        <h1>
          Meet the people behind <span>your special day.</span>
        </h1>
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
            <option value="Wedding Decoration">Wedding Decoration</option>
            <option value="Photography">Photography</option>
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
          <p>{loading ? 'Loading...' : `${filteredTeams.length} teams found`}</p>
        </div>

        {loading && <p>Loading event teams...</p>}

        {!loading && (
          <div className="team-grid">

            {filteredTeams.map(team => {
              const teamName = team.teamName || team.name;
              const teamPrice = Number(team.startingPrice || 0);

              const teamImage = team.gallery?.find(
                item => item.type === 'image'
              )?.url;

              return (
                <div className="explore-team-card" key={team._id}>

                  <div className="team-card-image">
                    {teamImage ? (
                      <img
                        src={`http://localhost:5000${teamImage}`}
                        alt={teamName}
                      />
                    ) : (
                      <div className="team-image-placeholder">
                        MY WEDDS
                      </div>
                    )}

                    <button
                      className={`favourite-toggle ${
                        isFavourite(team._id) ? 'active' : ''
                      }`}
                      onClick={() => toggleFavourite({
                        ...team,
                        id: team._id,
                        name: teamName
                      })}
                      type="button"
                      title="Add or remove favourite"
                    >
                      {isFavourite(team._id) ? '♥' : '♡'}
                    </button>
                  </div>

                  <div className="team-card-content">

                    <div className="team-card-category">
                      {team.category || 'Event Services'}
                    </div>

                    <h3>{teamName}</h3>

                    <p className="team-location">
                      {team.businessLocation || 'Location not provided'}
                    </p>

                    <p className="team-description">
                      {team.description || 'Contact this team to learn more about their services.'}
                    </p>

                    <div className="team-card-bottom">
                      <div>
                        <span>Starting from</span>
                        <strong>
                          ₹{teamPrice.toLocaleString('en-IN')}
                        </strong>
                      </div>
                    </div>

                    <Link
                      to={`/team/${team._id}`}
                      className="view-profile-btn"
                    >
                      View Profile
                    </Link>

                  </div>
                </div>
              );
            })}

            {filteredTeams.length === 0 && (
              <p className="no-teams">
                No verified teams found. Please try again later or change your filters.
              </p>
            )}

          </div>
        )}

      </section>

    </div>
  );
}

export default ExploreTeams;
