import { useState } from 'react';
import { Link } from 'react-router-dom';

function MyProfile() {
  const [profile, setProfile] = useState({
    name: 'Akash',
    email: 'akash@example.com',
    phone: '',
    location: '',
    about: ''
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setProfile(current => ({
      ...current,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    alert('Profile updated successfully!');
  };

  return (
    <div className="profile-page">

      <nav className="profile-navbar">
        <h2>MY <span>WEDDS</span></h2>
        <div>
          <Link to="/client-dashboard">Dashboard</Link>
          <Link to="/explore-teams">Explore Teams</Link>
        </div>
      </nav>

      <main className="profile-main">

        <div className="profile-heading">
          <p>YOUR PERSONAL SPACE</p>
          <h1>My Profile</h1>
          <span>Manage your personal information and account details.</span>
        </div>

        <div className="profile-card">

          <div className="profile-avatar">
            {profile.name.charAt(0).toUpperCase()}
          </div>

          <h2>{profile.name || 'Your Name'}</h2>
          <p>MY WEDDS Client</p>

          <form onSubmit={handleSubmit}>

            <div className="profile-form-grid">

              <div className="profile-field">
                <label>Full Name</label>
                <input
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                />
              </div>

              <div className="profile-field">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                />
              </div>

              <div className="profile-field">
                <label>Phone Number</label>
                <input
                  name="phone"
                  value={profile.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                />
              </div>

              <div className="profile-field">
                <label>Location</label>
                <input
                  name="location"
                  value={profile.location}
                  onChange={handleChange}
                  placeholder="Enter your location"
                />
              </div>

              <div className="profile-field full-width">
                <label>About Me</label>
                <textarea
                  name="about"
                  value={profile.about}
                  onChange={handleChange}
                  placeholder="Tell us a little about yourself..."
                  rows="4"
                />
              </div>

            </div>

            <button type="submit" className="profile-save-button">
              Save Changes
            </button>

          </form>

        </div>

      </main>
    </div>
  );
}

export default MyProfile;