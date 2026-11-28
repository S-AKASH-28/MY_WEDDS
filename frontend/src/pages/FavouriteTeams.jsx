import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useFavourites } from '../context/FavouriteContext';

function FavouriteTeams() {
  const { favourites, toggleFavourite } = useFavourites();
  const [removingIds, setRemovingIds] = useState([]);

  const removeFavourite = (team) => {
    setRemovingIds(current => [...current, team.id]);

    setTimeout(() => {
      toggleFavourite(team);
      setRemovingIds(current =>
        current.filter(id => id !== team.id)
      );
    }, 300);
  };

  return (
    <div className="favourites-page">

      <nav className="favourites-navbar">
        <h2>MY <span>WEDDS</span></h2>
        <div>
          <Link to="/client-dashboard">Dashboard</Link>
          <Link to="/explore-teams">Explore Teams</Link>
        </div>
      </nav>

      <main className="favourites-main">

        <div className="favourites-heading">
          <p>YOUR SAVED COLLECTION</p>
          <h1>Favourite Teams</h1>
          <span>Keep your favourite event teams together in one place.</span>
        </div>

        <div className="favourites-count">
          <span>Saved Teams</span>
          <h2>{favourites.length.toString().padStart(2, '0')}</h2>
        </div>

        {favourites.length > 0 ? (
          <div className="favourites-grid">

            {favourites.map(team => (
              <div
                className={`favourite-card ${
                  removingIds.includes(team.id) ? 'removing' : ''
                }`}
                key={team.id}
              >

                <div className="favourite-image">
                  <img src={team.image} alt={team.name} />

                  <button
                    className="favourite-remove-button"
                    onClick={() => removeFavourite(team)}
                    type="button"
                    title="Remove from favourites"
                  >
                    ♥
                  </button>
                </div>

                <div className="favourite-card-content">

                  <span className="favourite-category">
                    {team.category}
                  </span>

                  <h3>{team.name}</h3>

                  <p className="favourite-location">
                    {team.location} · ★ {team.rating}
                  </p>

                  <div className="favourite-card-bottom">
                    <div>
                      <span>Starting from</span>
                      <strong>
                        ₹{team.price.toLocaleString('en-IN')}
                      </strong>
                    </div>

                    <Link to={`/team/${team.id}`}>
                      View Profile
                    </Link>
                  </div>

                </div>
              </div>
            ))}

          </div>
        ) : (
          <div className="empty-favourites">
            <h2>No favourite teams yet</h2>
            <p>Explore event teams and save the ones you love.</p>
            <Link to="/explore-teams">Explore Teams</Link>
          </div>
        )}

      </main>
    </div>
  );
}

export default FavouriteTeams;