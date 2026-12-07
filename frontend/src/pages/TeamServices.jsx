
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../utils/api';

function TeamServices() {
  const [services, setServices] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [newService, setNewService] = useState({
    name: '',
    description: '',
    price: ''
  });

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      const data = await apiRequest('/users/services');
      setServices(data.services || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setNewService(current => ({
      ...current,
      [name]: value
    }));
  };

  const addService = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    setMessage('');

    try {
      const data = await apiRequest('/users/services', {
        method: 'POST',
        body: JSON.stringify({
          ...newService,
          price: Number(newService.price)
        })
      });

      setServices(data.services);
      setNewService({ name: '', description: '', price: '' });
      setShowForm(false);
      setMessage('Service added successfully!');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const toggleAvailability = async (service) => {
    setError('');
    setMessage('');

    try {
      const data = await apiRequest(`/users/services/${service._id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          available: !service.available
        })
      });

      setServices(data.services);
      setMessage('Service availability updated!');
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteService = async (id) => {
    if (!window.confirm('Are you sure you want to delete this service?')) {
      return;
    }

    setError('');
    setMessage('');

    try {
      const data = await apiRequest(`/users/services/${id}`, {
        method: 'DELETE'
      });

      setServices(data.services);
      setMessage('Service deleted successfully!');
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return <div className="team-services-page">Loading services...</div>;
  }

  return (
    <div className="team-services-page">

      <nav className="team-services-navbar">
        <h2>MY <span>WEDDS</span></h2>
        <div>
          <Link to="/team-dashboard">Dashboard</Link>
          <Link to="/team-profile">Business Profile</Link>
        </div>
      </nav>

      <main className="team-services-main">

        <div className="team-services-heading">
          <div>
            <p>YOUR BUSINESS OFFERINGS</p>
            <h1>Services & Packages</h1>
            <span>Manage the services and prices you offer to clients.</span>
          </div>

          <button onClick={() => setShowForm(!showForm)}>
            + Add New Service
          </button>
        </div>

        {message && <p className="success-message">{message}</p>}
        {error && <p className="error-message">{error}</p>}

        {showForm && (
          <form className="service-add-form" onSubmit={addService}>
            <h2>Add a New Service</h2>

            <div className="service-form-grid">
              <div>
                <label>Service Name</label>
                <input
                  name="name"
                  value={newService.name}
                  onChange={handleChange}
                  placeholder="e.g. Birthday Decoration"
                  required
                />
              </div>

              <div>
                <label>Starting Price (₹)</label>
                <input
                  type="number"
                  name="price"
                  min="0"
                  value={newService.price}
                  onChange={handleChange}
                  placeholder="e.g. 20000"
                  required
                />
              </div>

              <div className="service-form-full">
                <label>Description</label>
                <textarea
                  name="description"
                  value={newService.description}
                  onChange={handleChange}
                  placeholder="Describe what this service includes..."
                  rows="3"
                  required
                />
              </div>
            </div>

            <div className="service-form-actions">
              <button type="submit" disabled={saving}>
                {saving ? 'Saving...' : 'Save Service'}
              </button>

              <button
                type="button"
                className="service-cancel-button"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="services-summary">
          <div>
            <span>Total Services</span>
            <h2>{services.length.toString().padStart(2, '0')}</h2>
          </div>

          <div>
            <span>Available Services</span>
            <h2>{services.filter(service => service.available).length.toString().padStart(2, '0')}</h2>
          </div>
        </div>

        <div className="team-services-list">
          {services.length > 0 ? (
            services.map(service => (
              <div className="team-service-card" key={service._id}>

                <div className="service-card-top">
                  <div>
                    <span className="service-label">SERVICE</span>
                    <h2>{service.name}</h2>
                  </div>

                  <span className={`service-status ${service.available ? 'available' : 'unavailable'}`}>
                    {service.available ? 'Available' : 'Unavailable'}
                  </span>
                </div>

                <p>{service.description}</p>

                <div className="service-card-bottom">
                  <div>
                    <span>Starting from</span>
                    <strong>₹{Number(service.price).toLocaleString('en-IN')}</strong>
                  </div>

                  <div className="service-card-actions">
                    <button onClick={() => toggleAvailability(service)}>
                      {service.available ? 'Disable' : 'Enable'}
                    </button>

                    <button
                      className="service-delete-button"
                      onClick={() => deleteService(service._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>

              </div>
            ))
          ) : (
            <div className="empty-services">
              <h2>No services added yet</h2>
              <p>Add your first service to showcase your offerings.</p>
            </div>
          )}
        </div>

      </main>
    </div>
  );
}

export default TeamServices;
