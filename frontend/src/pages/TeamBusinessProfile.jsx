import { useState } from 'react';
import { Link } from 'react-router-dom';

function TeamBusinessProfile() {
  const [profile, setProfile] = useState({
    teamName: 'Rose Events',
    ownerName: '',
    email: '',
    phone: '',
    location: '',
    category: 'Wedding Decoration',
    experience: '',
    startingPrice: '',
    description: ''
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
    alert('Business profile updated successfully!');
  };

  return (
    <div className="business-profile-page">

      <nav className="business-profile-navbar">
        <h2>MY <span>WEDDS</span></h2>
        <div>
          <Link to="/team-dashboard">Dashboard</Link>
          <Link to="/explore-teams">View Marketplace</Link>
        </div>
      </nav>

      <main className="business-profile-main">

        <div className="business-profile-heading">
          <p>YOUR BUSINESS PRESENCE</p>
          <h1>My Business Profile</h1>
          <span>Show clients what makes your event team special.</span>
        </div>

        <div className="business-profile-status">
          <div>
            <strong>Verification Status</strong>
            <p>Your business verification is currently pending.</p>
          </div>
          <span>Pending Verification</span>
        </div>

        <form className="business-profile-card" onSubmit={handleSubmit}>

          <h2>Business Information</h2>
          <p className="business-section-description">
            Basic details about your event management team.
          </p>

          <div className="business-form-grid">

            <div className="business-field">
              <label>Team / Business Name</label>
              <input
                name="teamName"
                value={profile.teamName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="business-field">
              <label>Owner Name</label>
              <input
                name="ownerName"
                value={profile.ownerName}
                onChange={handleChange}
                placeholder="Enter owner name"
                required
              />
            </div>

            <div className="business-field">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleChange}
                placeholder="Enter business email"
                required
              />
            </div>

            <div className="business-field">
              <label>Phone Number</label>
              <input
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                placeholder="Enter contact number"
                required
              />
            </div>

            <div className="business-field">
              <label>Business Location</label>
              <input
                name="location"
                value={profile.location}
                onChange={handleChange}
                placeholder="City / District"
                required
              />
            </div>

            <div className="business-field">
              <label>Service Category</label>
              <select
                name="category"
                value={profile.category}
                onChange={handleChange}
              >
                <option>Wedding Decoration</option>
                <option>Photography</option>
                <option>Catering</option>
                <option>Event Planning</option>
                <option>Music & Entertainment</option>
                <option>Other</option>
              </select>
            </div>

            <div className="business-field">
              <label>Years of Experience</label>
              <input
                type="number"
                min="0"
                name="experience"
                value={profile.experience}
                onChange={handleChange}
                placeholder="e.g. 5"
              />
            </div>

            <div className="business-field">
              <label>Starting Price (₹)</label>
              <input
                type="number"
                min="0"
                name="startingPrice"
                value={profile.startingPrice}
                onChange={handleChange}
                placeholder="e.g. 25000"
              />
            </div>

            <div className="business-field business-full-width">
              <label>About Your Business</label>
              <textarea
                name="description"
                value={profile.description}
                onChange={handleChange}
                placeholder="Describe your services, experience and what makes your team special..."
                rows="5"
              />
            </div>

          </div>

          <div className="business-profile-actions">
            <button type="submit">Save Business Profile</button>
            <Link to="/team-dashboard">Back to Dashboard</Link>
          </div>

        </form>

      </main>
    </div>
  );
}

export default TeamBusinessProfile;