
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../utils/api';

function TeamBusinessProfile() {
  const [profile, setProfile] = useState({
    teamName: '',
    ownerName: '',
    email: '',
    phone: '',
    location: '',
    category: 'Wedding Decoration',
    experience: '',
    startingPrice: '',
    description: '',
    verificationStatus: 'pending'
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await apiRequest('/users/business-profile');

        const user = data.user;

        setProfile({
          teamName: user.teamName || '',
          ownerName: user.name || '',
          email: user.email || '',
          phone: user.phone || '',
          location: user.businessLocation || '',
          category: user.category || 'Wedding Decoration',
          experience: user.experience ?? '',
          startingPrice: user.startingPrice ?? '',
          description: user.description || '',
          verificationStatus: user.verificationStatus || 'pending'
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setProfile(current => ({
      ...current,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setSaving(true);
    setMessage('');
    setError('');

    try {
      const data = await apiRequest('/users/business-profile', {
        method: 'PUT',
        body: JSON.stringify({
          teamName: profile.teamName,
          phone: profile.phone,
          businessLocation: profile.location,
          category: profile.category,
          experience: Number(profile.experience) || 0,
          startingPrice: Number(profile.startingPrice) || 0,
          description: profile.description
        })
      });

      const user = data.user;

      setProfile(current => ({
        ...current,
        teamName: user.teamName,
        phone: user.phone,
        location: user.businessLocation,
        category: user.category,
        experience: user.experience,
        startingPrice: user.startingPrice,
        description: user.description,
        verificationStatus: user.verificationStatus
      }));

      setMessage('Business profile updated successfully!');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="business-profile-page">Loading business profile...</div>;
  }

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
            <p>Your business verification status.</p>
          </div>
          <span>
            {profile.verificationStatus.replaceAll('-', ' ')}
          </span>
        </div>

        <form className="business-profile-card" onSubmit={handleSubmit}>

          <h2>Business Information</h2>
          <p className="business-section-description">
            Basic details about your event management team.
          </p>

          {message && <p className="success-message">{message}</p>}
          {error && <p className="error-message">{error}</p>}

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
                value={profile.ownerName}
                readOnly
              />
            </div>

            <div className="business-field">
              <label>Email Address</label>
              <input
                type="email"
                value={profile.email}
                readOnly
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
            <button type="submit" disabled={saving}>
              {saving ? 'Saving...' : 'Save Business Profile'}
            </button>
            <Link to="/team-dashboard">Back to Dashboard</Link>
          </div>

        </form>

      </main>
    </div>
  );
}

export default TeamBusinessProfile;
