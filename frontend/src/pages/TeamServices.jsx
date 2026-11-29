import { useState } from 'react';
import { Link } from 'react-router-dom';

function TeamServices() {
  const [services, setServices] = useState([
    {
      id: 1,
      name: 'Wedding Decoration',
      description: 'Beautiful stage, entrance and venue decorations.',
      price: '25000',
      available: true
    },
    {
      id: 2,
      name: 'Engagement Decoration',
      description: 'Elegant decoration for engagement ceremonies.',
      price: '15000',
      available: true
    }
  ]);

  const [showForm, setShowForm] = useState(false);

  const [newService, setNewService] = useState({
    name: '',
    description: '',
    price: ''
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setNewService(current => ({
      ...current,
      [name]: value
    }));
  };

  const addService = (event) => {
    event.preventDefault();

    setServices(current => [
      ...current,
      {
        id: Date.now(),
        ...newService,
        available: true
      }
    ]);

    setNewService({
      name: '',
      description: '',
      price: ''
    });

    setShowForm(false);
  };

  const toggleAvailability = (id) => {
    setServices(current =>
      current.map(service =>
        service.id === id
          ? { ...service, available: !service.available }
          : service
      )
    );
  };

  const deleteService = (id) => {
    setServices(current =>
      current.filter(service => service.id !== id)
    );
  };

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
              <button type="submit">Save Service</button>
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
              <div className="team-service-card" key={service.id}>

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
                    <button
                      onClick={() => toggleAvailability(service.id)}
                    >
                      {service.available ? 'Disable' : 'Enable'}
                    </button>

                    <button
                      className="service-delete-button"
                      onClick={() => deleteService(service.id)}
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