
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiRequest } from '../utils/api';
import './AdminBookings.css';

function AdminBookings() {
  const navigate = useNavigate();

const handleLogout = () => {
  localStorage.removeItem('myWeddsToken');
  localStorage.removeItem('myWeddsUser');
  navigate('/admin/login');
};
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedBooking, setSelectedBooking] = useState(null);

  useEffect(() => {
    const loadBookings = async () => {
      try {
        const data = await apiRequest('/admin/bookings');
        setBookings(data);
      } catch (error) {
        setMessage(error.message || 'Failed to load bookings.');
      } finally {
        setLoading(false);
      }
    };

    loadBookings();
  }, []);

  const filteredBookings = bookings.filter(booking => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      (booking.teamName || '').toLowerCase().includes(search) ||
      (booking.clientId?.name || '').toLowerCase().includes(search) ||
      (booking.eventType || '').toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === 'all' ||
      booking.status?.toLowerCase() === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const formatDate = date => {
    if (!date) return 'Not specified';

    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const formatStatus = status =>
    status ? status.charAt(0).toUpperCase() + status.slice(1) : 'Pending';

  const formatValue = value =>
    value !== undefined && value !== null && value !== ''
      ? value
      : 'Not provided';

  return (
    <div className="admin-dashboard">
      <aside className="admin-sidebar">
        <Link to="/" className="dashboard-logo">
          MY <span>WEDDS</span>
        </Link>

        <p className="sidebar-label">MAIN MENU</p>

        <nav className="sidebar-nav">
          <Link to="/admin/dashboard" className="sidebar-link">
            <span>▦</span> Overview
          </Link>

          <Link to="/admin/verifications" className="sidebar-link">
            <span>✓</span> Team Verification
          </Link>

          <Link to="/admin/users" className="sidebar-link">
            <span>♙</span> User Management
          </Link>

          <Link to="/admin/bookings" className="sidebar-link active">
            <span>▤</span> Bookings
          </Link>
        </nav>

        <div className="sidebar-bottom">
          <p>ADMINISTRATOR</p>
          <strong>MY WEDDS Admin</strong>
          <button
  type="button"
  className="admin-logout-btn"
  onClick={handleLogout}
>
  Sign out
</button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <p className="admin-breadcrumb">MY WEDDS / BOOKINGS</p>
            <h1>Booking Management</h1>
          </div>
        </header>

        <section className="admin-welcome">
          <div>
            <p className="admin-tag">PLATFORM BOOKINGS</p>
            <h2>Every event, in one place.</h2>
            <p>Monitor booking requests made between clients and event teams.</p>
          </div>
        </section>

        <section className="admin-content-section">
          <div className="user-search">
            <input
              type="text"
              placeholder="Search client, team or event..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="booking-filters">
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
            >
              <option value="all">All Bookings</option>
              <option value="pending">Pending</option>
              <option value="accepted">Accepted</option>
              <option value="rejected">Rejected</option>
              <option value="cancelled">Cancelled</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          {message && <p className="form-note">{message}</p>}

          <div className="user-table">
            <div className="booking-table-header">
              <span>CLIENT</span>
              <span>EVENT</span>
              <span>EVENT TEAM</span>
              <span>EVENT DATE</span>
              <span>STATUS</span>
              <span>ACTION</span>
            </div>

            {loading ? (
              <p className="no-users-found">Loading bookings...</p>
            ) : filteredBookings.map(booking => (
              <div className="booking-table-row" key={booking._id}>
                <div>
                  <strong>{booking.clientId?.name || 'Unknown client'}</strong>
                  <small>{booking.clientId?.email || 'No email'}</small>
                </div>

                <span>{booking.eventType || 'Not specified'}</span>

                <span>{booking.teamName || 'Unknown team'}</span>

                <span>{formatDate(booking.eventDate)}</span>

                <span className={`user-status ${booking.status?.toLowerCase()}`}>
                  {formatStatus(booking.status)}
                </span>

                <button
                  className="user-action-btn"
                  onClick={() => setSelectedBooking(booking)}
                >
                  View Details
                </button>
              </div>
            ))}

            {!loading && filteredBookings.length === 0 && (
              <p className="no-users-found">No bookings found.</p>
            )}
          </div>
        </section>
      </main>

      {selectedBooking && (
        <div
          className="booking-modal-overlay"
          onClick={() => setSelectedBooking(null)}
        >
          <div
            className="booking-details-modal"
            onClick={e => e.stopPropagation()}
          >
            <div className="booking-modal-header">
              <div>
                <p className="admin-tag">BOOKING INFORMATION</p>
                <h2>Booking Details</h2>
              </div>

              <button
                className="booking-modal-close"
                onClick={() => setSelectedBooking(null)}
              >
                ×
              </button>
            </div>

            <div className="booking-details-content">
              <h3>Client Information</h3>

              <div className="booking-detail-item">
                <span>Client Name</span>
                <strong>{formatValue(selectedBooking.clientId?.name)}</strong>
              </div>

              <div className="booking-detail-item">
                <span>Email</span>
                <strong>{formatValue(selectedBooking.clientId?.email)}</strong>
              </div>

              <div className="booking-detail-item">
                <span>Phone</span>
                <strong>{formatValue(selectedBooking.clientId?.phone)}</strong>
              </div>

              <h3>Event Information</h3>

              <div className="booking-detail-item">
                <span>Event Type</span>
                <strong>{formatValue(selectedBooking.eventType)}</strong>
              </div>

              <div className="booking-detail-item">
                <span>Event Date</span>
                <strong>{formatDate(selectedBooking.eventDate)}</strong>
              </div>

              <div className="booking-detail-item">
                <span>Event Location</span>
                <strong>{formatValue(selectedBooking.eventLocation)}</strong>
              </div>

              <div className="booking-detail-item">
                <span>Number of Guests</span>
                <strong>{formatValue(selectedBooking.guests)}</strong>
              </div>

              <div className="booking-detail-item">
                <span>Budget</span>
                <strong>{selectedBooking.budget != null
                  ? `₹${selectedBooking.budget}`
                  : 'Not provided'}</strong>
              </div>

              <h3>Event Team</h3>

              <div className="booking-detail-item">
                <span>Assigned Team</span>
                <strong>{formatValue(selectedBooking.teamName)}</strong>
              </div>

              <h3>Additional Requirements</h3>

              <p className="booking-requirements">
                {formatValue(selectedBooking.requirements)}
              </p>

              <div className="booking-detail-item">
                <span>Booking Status</span>
                <strong>{formatStatus(selectedBooking.status)}</strong>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminBookings;
